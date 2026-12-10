// Extracts the block where every account became a Kusama Society member.
//
//   node scripts/poi/society_joins.mjs [out.json]      (default scripts/poi/society-joins.json)
//
// Eras / chains (all via archive RPC):
//   v1  relay      blocks 600k .. 20_465_806  (Society pallet v1: Founded / Inducted / judgeSuspendedCandidate)
//   v2  relay      blocks 20_465_807 .. 30_424_633 (claim/bestow membership). 20_465_807 is the v1->v2 storage migration.
//   v2  assethub   blocks 11_151_049 .. head  (Asset Hub Migration; 11_151_049 is the state import, not a join)
//
// Method: bisection finds the blocks where the Members storage (v1 vec / v2 map keys) changed. At each such block the
// member set is diffed against the previous block; accounts that appear, and were not merely reinstated from
// SuspendedMembers, are joins. The join is attributed to the society event that names the account
// (Founded / Inducted) or, when the pallet emits none (judgeSuspendedCandidate Approve, claim/bestow in v2),
// to the extrinsic that did it. Reinstatements (SuspendedMemberJudgement) and migrations are not joins.
import { ApiPromise, WsProvider } from '@polkadot/api'
import { xxhashAsHex, encodeAddress } from '@polkadot/util-crypto'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const here = path.dirname(fileURLToPath(import.meta.url))
const OUT = process.argv[2] || path.join(here, 'society-joins.json')
const RELAY = 'wss://kusama-rpc.polkadot.io'
const AH = 'wss://kusama-asset-hub-rpc.polkadot.io'
const V1_FROM = 600000
const V1_LAST = 20465806 // last relay block with Society v1 storage
const V2_RELAY_LAST = 30424633 // last relay block before Asset Hub took over Society
const AH_FIRST = 11151049 // first Asset Hub block with Society state (migration import)
const CONC = 4

const connect = (ep) =>
  ApiPromise.create({ provider: new WsProvider(ep, 2000, {}, 120000), noInitWarn: true })
const storageKey = (item) =>
  '0x' + xxhashAsHex('Society', 128).slice(2) + xxhashAsHex(item, 128).slice(2)
const ss58 = (x) => encodeAddress(x.toU8a ? x.toU8a() : x, 2)

// Blocks in (from, to] where sig(blockHash) differs from the previous block. `state_queryStorage` is "unsafe"
// (disabled) on the public RPC, so changes are located by bisection over a coarse grid. A change that is exactly
// undone inside one grid cell is invisible; for membership that would need a join and a removal of the same
// account within `grid` blocks.
async function changedBlocks(api, sig, from, to, grid) {
  const found = []
  const sem = { n: 0, q: [] }
  const limited = async (fn) => {
    while (sem.n >= 32) await new Promise((r) => sem.q.push(r))
    sem.n++
    try { return await fn() } finally { sem.n--; sem.q.shift()?.() }
  }
  let calls = 0
  const sigAt = (n) => limited(async () => {
    const v = await sig(await api.rpc.chain.getBlockHash(n))
    if (++calls % 500 === 0) console.error(`  ${calls} probes, ${found.length} changes`)
    return v
  })
  const pts = []
  for (let n = from; n < to; n += grid) pts.push(n)
  pts.push(to)
  const sigs = await Promise.all(pts.map(sigAt))
  const rec = async (lo, slo, hi, shi) => {
    if (slo === shi) return
    if (hi - lo === 1) { found.push(hi); return }
    const mid = (lo + hi) >> 1
    const smid = await sigAt(mid)
    await Promise.all([rec(lo, slo, mid, smid), rec(mid, smid, hi, shi)])
  }
  await Promise.all(pts.slice(1).map((hi, i) => rec(pts[i], sigs[i], hi, sigs[i + 1])))
  return found.sort((x, y) => x - y)
}

const membersValueSig = (api) => async (hash) => (await api.rpc.state.getStorage(storageKey('Members'), hash))?.toHex() ?? ''
const membersKeysSig = (api) => async (hash) => {
  const prefix = storageKey('Members')
  const keys = []
  for (let start = ''; ; ) {
    const page = await api.rpc.state.getKeysPaged(prefix, 1000, start, hash)
    keys.push(...page.map((k) => k.toHex()))
    if (page.length < 1000) break
    start = keys.at(-1)
  }
  return keys.join(',')
}

async function pool(items, fn) {
  const out = []
  for (let i = 0; i < items.length; i += CONC) out.push(...(await Promise.all(items.slice(i, i + CONC).map(fn))))
  return out
}

// Resolve calls (including those nested in proxy/batch/etc.) matching a predicate.
function walkCalls(call, visit) {
  visit(call)
  for (const arg of call.args) {
    if (arg && arg.section) walkCalls(arg, visit)
    else if (Array.isArray(arg)) for (const z of arg) if (z && z.section) walkCalls(z, visit)
  }
}

async function eventsAndCalls(api, hash, addr) {
  const at = await api.at(hash)
  const events = await at.query.system.events()
  let found = null
  events.forEach((rec, i) => {
    const e = rec.event
    if (e.section !== 'society' || found) return
    const d = e.data.toJSON()
    const names = (x) => JSON.stringify(x)
    if (e.method === 'Founded' && names(d).includes(addr)) found = { event: 'society.Founded', eventIndex: i }
    if (e.method === 'Inducted' && names(d).includes(addr)) found = { event: 'society.Inducted', eventIndex: i }
  })
  if (found) return found
  const block = await api.rpc.chain.getBlock(hash)
  let call = null
  let loose = null // claim/bestow whose beneficiary is hidden behind a proxy/batch signer
  block.block.extrinsics.forEach((x, i) =>
    walkCalls(x.method, (c) => {
      const id = c.section + '.' + c.method
      if (call) return
      if (id === 'society.judgeSuspendedCandidate' && c.args[0].toString() === addr && c.args[1].toString() === 'Approve')
        call = { event: id, eventIndex: null, extrinsicIndex: i }
      if ((id === 'society.claimMembership' || id === 'society.bestowMembership')) {
        const who = id === 'society.bestowMembership' ? c.args[0].toString() : x.signer.toString()
        if (who === addr) call = { event: id, eventIndex: null, extrinsicIndex: i }
        else if (id === 'society.claimMembership') loose ||= { event: id, eventIndex: null, extrinsicIndex: i }
      }
    }),
  )
  if (!call && loose) console.error(`  note: ${addr} attributed to proxied claimMembership in ${hash}`)
  return call || loose
}

async function membersV1(api, hash) {
  const at = await api.at(hash)
  if (!at.query.society) return { at, set: new Set() } // pallet not deployed yet
  return { at, set: new Set((await at.query.society.members()).map(ss58)) }
}

async function membersV2(api, hash) {
  const at = await api.at(hash)
  const keys = await at.query.society.members.keys()
  return { at, set: new Set(keys.map((k) => ss58(k.args[0]))) }
}

async function scan(api, era, chain, blocks, members, isSuspended) {
  const joins = []
  const rows = await pool(blocks, async (n) => {
    const [hash, prevHash] = await Promise.all([api.rpc.chain.getBlockHash(n), api.rpc.chain.getBlockHash(n - 1)])
    const [cur, prev] = await Promise.all([members(api, hash), members(api, prevHash)])
    const ts = (await cur.at.query.timestamp.now()).toNumber()
    const added = [...cur.set].filter((a) => !prev.set.has(a))
    const out = []
    for (const addr of added) {
      if (await isSuspended(prev.at, addr)) continue // reinstated, not a new join
      const how = await eventsAndCalls(api, hash, addr)
      if (!how) throw new Error(`${chain} ${era} block ${n}: ${addr} added to Members by an unrecognised path`)
      out.push({ addr, block: n, at: new Date(ts).toISOString(), era, event: how.event, chain, hash: hash.toString(), eventIndex: how.eventIndex, extrinsicIndex: how.extrinsicIndex ?? null })
    }
    return out
  })
  for (const r of rows) joins.push(...r)
  return joins
}

const all = []

const relay = await connect(RELAY)
console.error('v1 relay: finding Members changes')
const v1Blocks = await changedBlocks(relay, membersValueSig(relay), V1_FROM, V1_LAST, 24000)
console.error(`  ${v1Blocks.length} change blocks`)
// v1 storage: SuspendedMembers is a map AccountId -> bool
all.push(...(await scan(relay, 'v1', 'relay', v1Blocks, membersV1, async (at, a) => (await at.query.society.suspendedMembers(a)).isTrue)))

console.error('v2 relay: finding Members changes')
const v2Blocks = await changedBlocks(relay, membersKeysSig(relay), V1_LAST + 1, V2_RELAY_LAST, 7200)
console.error(`  ${v2Blocks.length} change blocks`)
const isSuspV2 = async (at, a) => (await at.query.society.suspendedMembers(a)).isSome
all.push(...(await scan(relay, 'v2', 'relay', v2Blocks, membersV2, isSuspV2)))
await relay.disconnect()

const ah = await connect(AH)
const head = (await ah.rpc.chain.getHeader()).number.toNumber()
console.error('v2 assethub: finding Members changes')
const ahBlocks = await changedBlocks(ah, membersKeysSig(ah), AH_FIRST, head, 7200)
console.error(`  ${ahBlocks.length} change blocks`)
all.push(...(await scan(ah, 'v2', 'assethub', ahBlocks, membersV2, isSuspV2)))
await ah.disconnect()

const result = {}
for (const j of all.sort((a, b) => (a.era === b.era ? 0 : a.era === 'v1' ? -1 : 1) || a.block - b.block)) {
  const { addr, ...rest } = j
  ;(result[addr] ||= []).push(rest)
}
fs.writeFileSync(OUT, JSON.stringify(result, null, 1) + '\n')
console.error(`wrote ${Object.keys(result).length} members, ${all.length} joins -> ${OUT}`)
process.exit(0)

// Proof-of-Ink images on the Polkadot Bulletin Chain. Usage and prerequisites: README, "Bulletin Chain copy".
import { existsSync, readFileSync, readdirSync, renameSync, statSync, writeFileSync } from 'node:fs'
import { basename, dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { blake2b } from '@noble/hashes/blake2.js'
import { sr25519CreateDerive } from '@polkadot-labs/hdkd'
import {
  DEV_PHRASE,
  entropyToMiniSecret,
  mnemonicToEntropy,
  parseSuri,
  ss58Address,
  ss58Decode
} from '@polkadot-labs/hdkd-helpers'
import { base32nopad, hex } from '@scure/base'
import { createClient } from 'polkadot-api'
import { getTxCreator } from 'polkadot-api/tx-creator'
import { getWsProvider } from 'polkadot-api/ws'

const NETWORKS = {
  // Testnet: the public //Eve key authorizes anyone. Nothing stored here is durable.
  paseo: {
    rpc: 'wss://paseo-bulletin-next-rpc.polkadot.io',
    gateway: 'https://paseo-bulletin-next-ipfs.polkadot.io',
    faucet: '//Eve'
  },
  // Mainnet: only Polkadot governance or a People Chain personhood claim authorizes. No public gateway.
  polkadot: { rpc: 'wss://bulletin-rpc.polkadot.io' }
}

const USAGE = `node scripts/poi/bulletin.mjs <command> [--network paseo|polkadot]

  authorize              Testnet only: keep the uploader's allowance alive and large enough to renew the manifest.
  upload <file|dir>...   Store <member_address>.jpg images, enable auto-renewal, update the manifest.
  status                 Check the allowance and that every manifest image is on chain with auto-renewal.
  verify                 Download every manifest image from the gateway and check its hash.`

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url))
const MANIFEST = join(SCRIPT_DIR, '../../public/poi-bulletin.json')
const SECONDS_PER_BLOCK = 6
// Transactions signed ahead with consecutive nonces. A batch is far below the ~9 MiB block body.
const BATCH = 16
const DOWNLOADS = 4
const DOWNLOAD_ATTEMPTS = 4
// Allowance kept free for new images, on top of what renewing the manifest costs.
const UPLOAD_ROOM = 32n * 1024n * 1024n
// The transaction count only lowers priority once exceeded; the byte allowance is the hard limit.
const TRANSACTIONS = 1000
// CIDv1, raw codec, blake2b-256 multihash: the chain's default CID for `store`.
const CID_PREFIX = [0x01, 0x55, 0xa0, 0xe4, 0x02, 0x20]

const toCid = (hash) => `b${base32nopad.encode(Uint8Array.of(...CID_PREFIX, ...hash)).toLowerCase()}`
const toHash = (cid) => `0x${hex.encode(base32nopad.decode(cid.slice(1).toUpperCase()).slice(CID_PREFIX.length))}`
const days = (blocks) => `${((blocks * SECONDS_PER_BLOCK) / 86400).toFixed(1)} days`
const mib = (bytes) => `${(Number(bytes) / 1024 / 1024).toFixed(2)} MiB`
const sum = (files) => files.reduce((total, file) => total + file.bytes.length, 0)

function fail(message) {
  console.error(message)
  process.exit(1)
}

function chunks(items, size) {
  const out = []
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size))
  return out
}

// Gateways answer bursts with 429.
async function download(url) {
  for (let attempt = 1; ; attempt++) {
    const response = await fetch(url)
    if (response.ok) return new Uint8Array(await response.arrayBuffer())
    if (response.status !== 429 || attempt === DOWNLOAD_ATTEMPTS) throw new Error(`HTTP ${response.status} from ${url}`)
    await new Promise((resolve) => setTimeout(resolve, attempt * 5000))
  }
}

function readImages(paths) {
  const files = paths.flatMap((path) =>
    statSync(path).isDirectory()
      ? readdirSync(path)
          .filter((name) => name.endsWith('.jpg'))
          .map((name) => join(path, name))
      : [path]
  )
  if (files.length === 0) fail('No .jpg images given.')
  return files.map((path) => {
    const member = basename(path, '.jpg')
    try {
      ss58Decode(member)
    } catch {
      fail(`${path}: the file name must be <member_address>.jpg`)
    }
    const bytes = readFileSync(path)
    const hash = blake2b(bytes, { dkLen: 32 })
    return { member, path, bytes, hash: `0x${hex.encode(hash)}`, cid: toCid(hash) }
  })
}

function readManifest(network) {
  if (!existsSync(MANIFEST)) return { network, gateway: NETWORKS[network].gateway, images: {} }
  const manifest = JSON.parse(readFileSync(MANIFEST, 'utf8'))
  if (manifest.network !== network)
    fail(`The manifest holds ${manifest.network} images: pass --network ${manifest.network}.`)
  return manifest
}

function writeManifest({ images, ...rest }) {
  const sorted = Object.fromEntries(Object.entries(images).sort(([a], [b]) => (a < b ? -1 : 1)))
  writeFileSync(`${MANIFEST}.tmp`, `${JSON.stringify({ ...rest, images: sorted }, null, 2)}\n`)
  renameSync(`${MANIFEST}.tmp`, MANIFEST)
}

function signer(suri) {
  const { phrase, paths, password } = parseSuri(suri)
  if (!phrase) fail('BULLETIN_SURI must be "<mnemonic>[//derivation]".')
  const pair = sr25519CreateDerive(entropyToMiniSecret(mnemonicToEntropy(phrase), password))(paths ?? '')
  return { address: ss58Address(pair.publicKey, 0), creator: getTxCreator(pair.publicKey, 'Sr25519', pair.sign) }
}

function uploader() {
  if (!process.env.BULLETIN_SURI) fail('Set BULLETIN_SURI in scripts/poi/.env.')
  return signer(process.env.BULLETIN_SURI)
}

async function submit(tx, creator, nonce) {
  const result = await tx.createAndSubmit(creator, { nonce })
  if (!result.ok) throw new Error(`Dispatch failed: ${JSON.stringify(result.dispatchError)}`)
  return result
}

async function chainState(api, hashes) {
  const keys = hashes.map((hash) => [hash])
  const [stored, renewals] = await Promise.all([
    api.query.TransactionStorage.TransactionByContentHash.getValues(keys),
    api.query.DataRenewal.Renewals.getValues(keys)
  ])
  return { stored, renewals }
}

// What auto-renewal charges the uploader's allowance each retention period.
async function renewalBytes(api, stored) {
  const positions = stored.filter(Boolean)
  const blocks = [...new Set(positions.map(([block]) => block))]
  const entries = await api.query.TransactionStorage.Transactions.getValues(blocks.map((block) => [block]))
  const byBlock = new Map(blocks.map((block, i) => [block, entries[i]]))
  return positions.reduce((total, [block, index]) => total + BigInt(byBlock.get(block)[index].size), 0n)
}

async function authorize({ api, network }) {
  const { faucet } = NETWORKS[network]
  if (!faucet) fail(`${network} has no faucet. Governance or a People Chain personhood claim grants the allowance.`)
  const manifest = readManifest(network)
  const who = manifest.uploader ?? uploader().address
  const pair = sr25519CreateDerive(entropyToMiniSecret(mnemonicToEntropy(DEV_PHRASE)))(faucet)
  const creator = getTxCreator(pair.publicKey, 'Sr25519', pair.sign)
  const { stored } = await chainState(api, Object.values(manifest.images).map(toHash))
  const [auth, perPeriod] = await Promise.all([
    api.apis.BulletinTransactionStorageApi.account_authorization(who),
    renewalBytes(api, stored)
  ])

  // A refresh moves the expiry and keeps what renewals were charged, so the allowance has to keep growing.
  if (auth) await submit(api.tx.TransactionStorage.refresh_account_authorization({ who }), creator)
  const wanted = 2n * perPeriod + UPLOAD_ROOM
  const free = auth ? auth.bytes_allowance - auth.bytes_permanent_used : 0n
  if (free < wanted) {
    const tx = api.tx.TransactionStorage.authorize_account({ who, transactions: TRANSACTIONS, bytes: wanted - free })
    await submit(tx, creator)
  }
  console.log(
    `${who}: ${auth ? 'expiry extended' : 'authorized'}, ` +
      `${mib(free < wanted ? wanted : free)} free for renewals of ${mib(perPeriod)} per period`
  )
}

async function status({ api, client, network }) {
  const manifest = readManifest(network)
  const who = manifest.uploader ?? uploader().address
  const members = Object.keys(manifest.images)
  const { stored, renewals } = await chainState(api, Object.values(manifest.images).map(toHash))
  const [finalized, version, retention, auth, perPeriod] = await Promise.all([
    client.getFinalizedBlock(),
    api.constants.System.Version(),
    api.query.TransactionStorage.RetentionPeriod.getValue(),
    api.apis.BulletinTransactionStorageApi.account_authorization(who),
    renewalBytes(api, stored)
  ])
  console.log(`${network}: ${version.spec_name} v${version.spec_version}, finalized #${finalized.number}`)

  const problems = []
  if (!auth) problems.push(`${who} has no live authorization: auto-renewal will fail`)
  else {
    const free = auth.bytes_allowance - auth.bytes_permanent_used
    console.log(
      `Uploader ${who}: ${mib(free)} free for renewals of ${mib(perPeriod)} per period, ` +
        `expires in ${days(auth.expires_at - finalized.number)}`
    )
    if (free < perPeriod) problems.push(`the allowance does not cover the next renewal`)
  }

  const onChain = stored.filter(Boolean)
  console.log(`Manifest: ${members.length} images, ${onChain.length} on chain`)
  if (onChain.length > 0) {
    const oldest = Math.min(...onChain.map(([block]) => block))
    console.log(`Next renewal in ${days(oldest + retention - finalized.number)}`)
  }
  members.forEach((member, i) => {
    if (!stored[i]) problems.push(`not on chain: ${member}`)
    else if (!renewals[i]) problems.push(`no auto-renewal: ${member}`)
  })
  for (const problem of problems) console.error(problem)
  if (problems.length > 0) process.exitCode = 1
}

async function upload({ api, network }, paths) {
  const files = readImages(paths)
  const maxSize = await api.constants.TransactionStorage.MaxTransactionSize()
  const oversized = files.filter((file) => file.bytes.length > maxSize)
  if (oversized.length > 0) fail(`Larger than ${mib(maxSize)}: ${oversized.map((file) => file.path).join(', ')}`)

  const { address, creator } = uploader()
  const manifest = readManifest(network)
  // The renewal job only keeps the manifest's uploader authorized.
  if (manifest.uploader && manifest.uploader !== address)
    fail(`BULLETIN_SURI is ${address}; the manifest's images are renewed by ${manifest.uploader}.`)
  manifest.uploader = address

  const { stored, renewals } = await chainState(
    api,
    files.map((file) => file.hash)
  )
  const toStore = files.filter((_, i) => !stored[i])
  const toRenew = files.filter((_, i) => !renewals[i])
  const record = (done) => {
    for (const file of done) manifest.images[file.member] = file.cid
    writeManifest(manifest)
  }
  const known = files.filter((_, i) => stored[i])
  if (known.length > 0) record(known)
  console.log(`${files.length} images: ${toStore.length} to store, ${toRenew.length} to auto-renew`)
  if (toStore.length + toRenew.length === 0) return

  // Renewals are rejected past the allowance; stores are only deprioritized.
  const auth = await api.apis.BulletinTransactionStorageApi.account_authorization(address)
  if (!auth) fail(`${address} has no live authorization on ${network}.`)
  const free = auth.bytes_allowance - auth.bytes_permanent_used
  if (BigInt(sum(toRenew)) > free)
    fail(`Auto-renewal needs ${mib(sum(toRenew))}; the authorization of ${address} has ${mib(free)} left.`)

  let nonce = await api.apis.AccountNonceApi.account_nonce(address, { at: 'best' })
  for (const batch of chunks(toStore, BATCH)) {
    await Promise.all(
      batch.map(async (file) => {
        const tx = api.tx.TransactionStorage.store({ data: file.bytes })
        const { events } = await submit(tx, creator, nonce++)
        const event = events.find((e) => e.type === 'TransactionStorage' && e.value.type === 'Stored')
        const onChain = `b${base32nopad.encode(event.value.value.cid).toLowerCase()}`
        if (onChain !== file.cid) throw new Error(`${file.path}: chain CID ${onChain}, expected ${file.cid}`)
      })
    )
    record(batch)
    console.log(`Stored ${batch.length} (${mib(sum(batch))})`)
  }
  for (const batch of chunks(toRenew, BATCH)) {
    await Promise.all(
      batch.map((file) => submit(api.tx.DataRenewal.enable_auto_renew({ content_hash: file.hash }), creator, nonce++))
    )
    console.log(`Auto-renewal enabled for ${batch.length}`)
  }
}

async function verify(network) {
  const { gateway, images } = readManifest(network)
  if (!gateway) fail(`${network} has no public gateway to read from.`)
  const queue = Object.entries(images)
  const failures = []
  const worker = async () => {
    for (let image = queue.shift(); image !== undefined; image = queue.shift()) {
      const [member, cid] = image
      try {
        const served = toCid(blake2b(await download(`${gateway}/ipfs/${cid}`), { dkLen: 32 }))
        if (served !== cid) failures.push(`${member}: content hash mismatch`)
      } catch (error) {
        failures.push(`${member}: ${error.message}`)
      }
    }
  }
  const total = queue.length
  await Promise.all(Array.from({ length: DOWNLOADS }, worker))
  for (const failure of failures) console.error(failure)
  console.log(`${total - failures.length}/${total} images served by ${gateway}`)
  if (failures.length > 0) process.exitCode = 1
}

async function withChain(network, run) {
  const client = createClient(getWsProvider(NETWORKS[network].rpc))
  try {
    await run({ api: client.getUnsafeApi(), client, network })
  } finally {
    client.destroy()
  }
}

const envFile = join(SCRIPT_DIR, '.env')
if (existsSync(envFile)) process.loadEnvFile(envFile)

const { positionals, values } = parseArgs({
  allowPositionals: true,
  options: { network: { type: 'string', default: 'paseo' } }
})
const [command, ...args] = positionals
const { network } = values
if (!NETWORKS[network]) fail(`Unknown network "${network}". Use: ${Object.keys(NETWORKS).join(', ')}`)

if (command === 'verify') await verify(network)
else if (command === 'authorize') await withChain(network, authorize)
else if (command === 'status') await withChain(network, status)
else if (command === 'upload') await withChain(network, (chain) => upload(chain, args))
else fail(USAGE)

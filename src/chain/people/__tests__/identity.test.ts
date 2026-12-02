import type { PeopleApi } from '@/chain/client'
import { getIdentity } from '@/chain/people/identity'

const registration = (display: string) => ({ info: { display }, judgements: [] })

function createApi() {
  const identityOf = jest.fn(async (keys: string[][]) =>
    keys.map(([address]) => (address === 'missing' ? undefined : registration(address)))
  )
  const superOf = jest.fn(async (keys: string[][]) => keys.map(() => undefined))
  const api = {
    query: { Identity: { IdentityOf: { getValues: identityOf }, SuperOf: { getValues: superOf } } }
  } as unknown as PeopleApi
  return { api, identityOf, superOf }
}

describe('identity reads', () => {
  it('batches concurrent accounts once per storage item and preserves each result', async () => {
    const { api, identityOf, superOf } = createApi()
    const identities = await Promise.all(
      ['Alice', 'Bob', 'missing', 'Alice'].map((address) => getIdentity(api, address))
    )

    expect(identityOf).toHaveBeenCalledTimes(1)
    expect(superOf).toHaveBeenCalledTimes(1)
    expect(identityOf).toHaveBeenCalledWith([['Alice'], ['Bob'], ['missing']])
    expect(superOf).toHaveBeenCalledWith([['Alice'], ['Bob'], ['missing']])
    expect(identities.map((identity) => identity?.info.display ?? null)).toEqual(['Alice', 'Bob', null, 'Alice'])
  })

  it('rejects the batch on RPC failure and allows a fresh read afterward', async () => {
    const { api, identityOf } = createApi()
    const error = new Error('RPC unavailable')
    identityOf.mockRejectedValueOnce(error)

    const results = await Promise.allSettled([getIdentity(api, 'Alice'), getIdentity(api, 'Bob')])
    expect(results).toEqual([
      { status: 'rejected', reason: error },
      { status: 'rejected', reason: error }
    ])
    expect((await getIdentity(api, 'Alice'))?.info.display).toBe('Alice')
    expect(identityOf).toHaveBeenCalledTimes(2)
  })

  it('keeps simultaneous reads from different People APIs separate', async () => {
    const first = createApi()
    const second = createApi()
    second.identityOf.mockResolvedValueOnce([registration('Other Alice')])

    const identities = await Promise.all([getIdentity(first.api, 'Alice'), getIdentity(second.api, 'Alice')])

    expect(identities.map((identity) => identity?.info.display)).toEqual(['Alice', 'Other Alice'])
    expect(first.identityOf).toHaveBeenCalledWith([['Alice']])
    expect(second.identityOf).toHaveBeenCalledWith([['Alice']])
  })
})

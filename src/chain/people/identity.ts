import { createIdentitySdk, type Identity } from '@polkadot-api/sdk-accounts'
import type { PeopleApi } from '@/chain/client'
import type { AccountId } from '@/chain/types'

let sdkApi: PeopleApi | null = null
let sdk: ReturnType<typeof createIdentitySdk> | null = null

function getSdk(api: PeopleApi) {
  if (sdkApi !== api || !sdk) {
    sdkApi = api
    sdk = createIdentitySdk(api)
  }
  return sdk
}

type IdentityBatch = {
  accountIds: Set<AccountId>
  result: Promise<Record<string, Identity | null>>
}

const pendingBatches = new WeakMap<PeopleApi, IdentityBatch>()

export function getIdentity(api: PeopleApi, accountId: AccountId): Promise<Identity | null> {
  let batch = pendingBatches.get(api)
  if (!batch) {
    const accountIds = new Set<AccountId>()
    const result = Promise.resolve().then(() => {
      pendingBatches.delete(api)
      return getIdentities(api, [...accountIds])
    })
    batch = { accountIds, result }
    pendingBatches.set(api, batch)
  }
  batch.accountIds.add(accountId)
  return batch.result.then((identities) => identities[accountId])
}

export const getIdentities = (api: PeopleApi, accountIds: AccountId[]): Promise<Record<string, Identity | null>> =>
  getSdk(api).getIdentities(accountIds)

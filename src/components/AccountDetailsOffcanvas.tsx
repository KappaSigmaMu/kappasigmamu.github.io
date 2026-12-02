import type { ReactNode } from 'react'
import { Badge, Container } from 'react-bootstrap'
import styled from 'styled-components'
import { ChainState, useAssetHub, usePeople } from '@/chain/ChainProvider'
import { useChainQuery } from '@/chain/hooks'
import { clearIndicesCache, getAccountIndex } from '@/chain/indices'
import { getIdentity } from '@/chain/people/identity'
import { useSociety } from '@/chain/society/SocietyContext'
import { isSameAddress } from '@/chain/ss58'
import type { AccountId } from '@/chain/types'
import { AccountProofOfInk } from '@/components/AccountProofOfInk'
import { AccountHeader } from '@/pages/explore/components/AccountHeader'
import { ChainError } from '@/pages/explore/components/ChainError'
import { LoadingSpinner } from '@/pages/explore/components/LoadingSpinner'
import { Offcanvas } from '@/pages/explore/components/Offcanvas'

type Props = {
  accountId: AccountId
  show: boolean
  onClose: () => void
  placement?: 'start' | 'end'
  title?: string
  children?: ReactNode
}

export function AccountDetailsOffcanvas({
  accountId,
  show,
  onClose,
  placement = 'end',
  title = 'Account details',
  children
}: Props) {
  return (
    <Offcanvas show={show} placement={placement} onClose={onClose} header={<h3>{title}</h3>}>
      <>
        {show && <AccountDetails key={accountId} accountId={accountId} />}
        {children}
      </>
    </Offcanvas>
  )
}

function AccountDetails({ accountId }: { accountId: AccountId }) {
  const people = usePeople()
  const assetHub = useAssetHub()
  const { memberEntries } = useSociety()
  const member = memberEntries.data?.find((entry) => isSameAddress(entry.accountId, accountId))?.member
  const identity = useChainQuery(
    () => (people.api && people.state === ChainState.ready ? getIdentity(people.api, accountId) : undefined),
    [people.api, people.state, accountId]
  )
  const index = useChainQuery(
    () => (assetHub.api ? getAccountIndex(assetHub.api, accountId) : undefined),
    [assetHub.api, accountId]
  )
  const retryIndex = () => {
    if (assetHub.api) clearIndicesCache(assetHub.api)
    index.refetch()
  }
  const info = identity.data?.info
  const identityUnavailable = people.state === ChainState.error || people.state === ChainState.disconnected
  const fields = [
    ['Name', info?.display],
    ['Legal name', info?.legal],
    ['Email', info?.email],
    ['Web', info?.web],
    ['Matrix', info?.matrix],
    ['Twitter', info?.twitter]
  ].filter(([, value]) => value)

  return (
    <Container>
      <AccountHeader accountId={accountId} />
      {member && (
        <div className="mt-3 d-flex justify-content-center gap-2">
          <Badge pill>CYBORG</Badge>
          <Badge pill>Rank: {member.rank}</Badge>
          <Badge pill>Strikes: {member.strikes}</Badge>
        </div>
      )}
      <div className="mt-3 text-center">
        <a href={`https://kusama.subscan.io/account/${accountId}`} target="_blank" rel="noopener noreferrer">
          View on Subscan
        </a>
      </div>
      {index.error ? (
        <section className="mt-4" aria-label="Account index">
          <h4>Index</h4>
          <ChainError error={index.error} onRetry={retryIndex} />
        </section>
      ) : (
        index.data !== undefined && <p className="mt-4">Index: {index.data}</p>
      )}
      <section className="mt-4" aria-label="On-chain identity">
        <h4>Identity</h4>
        {identity.error ? (
          <ChainError error={identity.error} onRetry={identity.refetch} />
        ) : identityUnavailable ? (
          <p>Identity unavailable while People chain is disconnected.</p>
        ) : identity.isLoading || people.state !== ChainState.ready ? (
          <LoadingSpinner />
        ) : fields.length ? (
          <IdentityFields>
            {fields.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </IdentityFields>
        ) : (
          <p>No on-chain identity set.</p>
        )}
      </section>
      <section className="mt-4" aria-label="Proof-of-Ink">
        <h4>Proof-of-Ink</h4>
        <AccountProofOfInk accountId={accountId} />
      </section>
    </Container>
  )
}

const IdentityFields = styled.dl`
  div {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 3fr);
    gap: 12px;
    margin-bottom: 8px;
  }
  dt,
  dd {
    overflow-wrap: anywhere;
    margin: 0;
  }
`

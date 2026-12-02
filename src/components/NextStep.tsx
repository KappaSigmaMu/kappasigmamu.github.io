import { useState } from 'react'
import { Button } from 'react-bootstrap'
import { Link, useLocation } from 'react-router'
import styled from 'styled-components'
import { LinkWithQuery } from './LinkWithQuery'
import { useAccount } from '@/account/AccountContext'
import {
  canUseProfileAction, PROFILE_STAGES,
  type ProfileAction, type ProfileActionState, type ProfileLevel
} from '@/account/profile'
import { useAssetHub } from '@/chain/ChainProvider'
import { submitTx, type StatusChangeHandler } from '@/chain/society/tx'
import { toastByStatus } from '@/pages/explore/helpers'

const ACTIONS: Record<ProfileAction, { label: string; to?: string }> = {
  bid: { label: 'Submit a Bid', to: '/explore/bidders' },
  unbid: { label: 'Remove Bid' },
  proof: { label: 'Submit Proof of Ink', to: '/explore/poi/submit' },
  claim: { label: 'Claim Membership' },
  vote: { label: 'Vote on Candidates', to: '/explore/candidates' },
  defenderVote: { label: 'Vote on the Defender', to: '/explore/members' },
  vouch: { label: 'Vouch for someone', to: '/explore/bidders' },
  payouts: { label: 'View Payouts', to: '/explore/payouts' }
}

const NextStep = ({ level, state, onConnect }: {
  level: ProfileLevel
  state: ProfileActionState
  onConnect: () => void
}) => {
  const { api } = useAssetHub()
  const { txCreator } = useAccount()
  const { search } = useLocation()
  const claimSearch = new URLSearchParams(search)
  claimSearch.set('claim', 'true')
  const [loading, setLoading] = useState(false)
  const onStatusChange: StatusChangeHandler = ({ loading: nextLoading, message, status }) => {
    setLoading(Boolean(nextLoading))
    toastByStatus[status](message, { id: message })
  }
  const handleTransaction = async (action: ProfileAction) => {
    if (!api || loading || !canUseProfileAction(action, level, state)) return
    setLoading(true)
    await submitTx(action === 'claim' ? api.tx.Society.claim_membership() : api.tx.Society.unbid(), txCreator, {
      finalizedText: action === 'claim' ? 'Claim request sent.' : 'Bid removed successfully. You became Human again.',
      onStatusChange
    })
  }

  return (
    <Actions aria-labelledby="profile-actions-title">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
        <h2 id="profile-actions-title" className="h4 mb-0">Actions</h2>
        <LinkWithQuery to="/guide" className="btn btn-sm btn-outline-light">Learn More</LinkWithQuery>
      </div>
      <p>{PROFILE_STAGES[level].description}</p>
      {!state.connected && <Button onClick={onConnect} className="mb-3">Connect Wallet</Button>}
      {state.connected && level !== state.level && (
        <p className="small">Previewing this stage. Actions are available only at your current level.</p>
      )}
      <ActionList>
        {PROFILE_STAGES[level].actions.map((action) => {
          const { label, to } = ACTIONS[action]
          const enabled = !loading && canUseProfileAction(action, level, state)
          return (
            <li key={action}>
              {to && enabled ? (
                <LinkWithQuery to={to} className="btn btn-outline-secondary">{label}</LinkWithQuery>
              ) : (
                <Button
                  variant="outline-secondary"
                  disabled={!enabled}
                  aria-busy={loading}
                  data-test={action === 'claim' ? 'claim-membership-button' : undefined}
                  onClick={() => void handleTransaction(action)}
                >
                  {label}
                </Button>
              )}
            </li>
          )
        })}
      </ActionList>
      {level === 'candidate' && (
        <>
          {state.isClaimPeriod && <h5 className="mt-3">It&apos;s claim time!</h5>}
          <p className="small mt-3 mb-1">
            {state.isClaimPeriod
              ? 'If you were approved, you can claim your membership.'
              : 'Claim membership becomes available after the voting period.'}
          </p>
          <LinkWithQuery to="/explore/poi/rules">Proof of Ink rules</LinkWithQuery>
          {' and '}
          <LinkWithQuery to="/explore/poi/gallery">Proof of Ink gallery</LinkWithQuery>
          {!state.isClaimPeriod && (
            <Link to={{ pathname: '/profile', search: claimSearch.toString() }} className="d-block mt-2">
              I&apos;ve already submitted Proof of Ink
            </Link>
          )}
        </>
      )}
      {level === 'bidder' && (
        <LinkWithQuery to="/explore/bidders" className="d-inline-block mt-3">Check Bids</LinkWithQuery>
      )}
      {level === 'bidder' && state.connected && level === state.level && !state.hasDepositBid && (
        <p className="small mt-3 mb-0">Your voucher manages this bid. Only the voucher can withdraw it.</p>
      )}
      {level === 'defender' && (
        <p className="small mt-3 mb-0">
          Defenders are selected automatically. Members decide whether your membership continues.
        </p>
      )}
    </Actions>
  )
}

const Actions = styled.section`
  border: 1px solid ${(props) => props.theme.colors.lightGrey};
  border-radius: 12px;
  padding: 24px;
`

const ActionList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  padding: 0;
  margin: 0;
  list-style: none;
`

export { NextStep }

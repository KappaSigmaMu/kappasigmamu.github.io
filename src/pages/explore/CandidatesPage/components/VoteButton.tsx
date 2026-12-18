import { MultiAddress } from '@polkadot-api/descriptors'
import type { WalletAccount } from '@talismn/connect-wallets'
import { useState } from 'react'
import { type Button } from 'react-bootstrap'
import { useAccount } from '@/account/AccountContext'
import { useAssetHub } from '@/chain/ChainProvider'
import { submitTx, type StatusChangeHandler } from '@/chain/society/tx'
import type { AccountId } from '@/chain/types'
import { IconButton } from '@/components/IconButton'

type VoteButtonProps = {
  vote: Vote
  onStatusChange: StatusChangeHandler
  icon: string
  handleUpdate?: () => void
} & React.ComponentProps<typeof Button>

export interface Vote {
  approve: boolean
  accountId: AccountId
  voterAccount: WalletAccount
  type: string
}

export function VoteButton({
  vote,
  disabled,
  onStatusChange,
  icon,
  handleUpdate,
  ...buttonProps
}: VoteButtonProps) {
  const { api } = useAssetHub()
  const { txCreator, isSignerLoading } = useAccount()
  const [loading, setLoading] = useState(false)
  const handleStatusChange: StatusChangeHandler = (result) => {
    setLoading(result.status === 'loading')
    onStatusChange(result)
    if (result.status === 'success') handleUpdate?.()
  }

  const handleVote = async () => {
    if (!api) return
    const tx =
      vote.type === 'candidate'
        ? api.tx.Society.vote({ candidate: MultiAddress.Id(vote.accountId), approve: vote.approve })
        : api.tx.Society.defender_vote({ approve: vote.approve })
    await submitTx(tx, txCreator, {
      label: `${vote.approve ? 'Approve' : 'Reject'} ${vote.type}`,
      successText: `${vote.approve ? 'Approval' : 'Rejection'} vote sent`,
      onStatusChange: handleStatusChange
    })
  }

  return (
    <IconButton
      disabled={disabled || isSignerLoading || !txCreator}
      loading={loading || isSignerLoading}
      icon={icon}
      onClick={handleVote}
      {...buttonProps}
    />
  )
}

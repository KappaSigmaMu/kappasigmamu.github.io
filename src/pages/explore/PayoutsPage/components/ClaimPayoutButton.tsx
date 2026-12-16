import type { WalletAccount } from '@talismn/connect-wallets'
import { useState } from 'react'
import { Button, OverlayTrigger, Tooltip } from 'react-bootstrap'
import { FaMoneyBillTransfer } from 'react-icons/fa6'
import { styled } from 'styled-components'
import { useAccount } from '@/account/AccountContext'
import { useAssetHub } from '@/chain/ChainProvider'
import { submitTx, type StatusChangeHandler } from '@/chain/society/tx'
import { LoadingSpinner } from '@/pages/explore/components/LoadingSpinner'

type Props = {
  activeAccount: WalletAccount | undefined
  handleUpdate: () => void
} & React.ComponentProps<typeof Button>

export function ClaimPayoutButton({ activeAccount: _activeAccount, handleUpdate, ...buttonProps }: Props) {
  const { api } = useAssetHub()
  const { txCreator } = useAccount()
  const [loading, setLoading] = useState(false)
  const onStatusChange: StatusChangeHandler = ({ status }) => {
    setLoading(status === 'loading')
    if (status === 'success') handleUpdate()
  }
  const handleClaimPayout = async () => {
    if (!api) return
    await submitTx(api.tx.Society.payout(), txCreator, {
      label: 'Claim payout',
      successText: 'Payout claimed',
      onStatusChange
    })
  }
  if (loading)
    return (
      <span className="mx-2">
        <LoadingSpinner center={false} small />
      </span>
    )
  return (
    <OverlayTrigger
      placement="top"
      overlay={<Tooltip id="claim-payout-tooltip">Claim your matured payout from the society.</Tooltip>}
    >
      <Button variant="link" onClick={handleClaimPayout} size="sm" className="p-2" {...buttonProps}>
        <StyledClaimIcon size={16} />
      </Button>
    </OverlayTrigger>
  )
}

const StyledClaimIcon = styled(FaMoneyBillTransfer)`
  flex-shrink: 0;
  & path {
    fill: ${(props) => props.theme.colors.white};
  }
`

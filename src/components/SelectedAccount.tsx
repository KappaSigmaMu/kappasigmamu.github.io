import type { WalletAccount } from '@talismn/connect-wallets'
import { Spinner } from 'react-bootstrap'
import { FaChevronDown } from 'react-icons/fa6'
import styled from 'styled-components'
import { useAccount } from '@/account/AccountContext'
import { ChainState, useAssetHub } from '@/chain/ChainProvider'
import { truncateMiddle } from '@/helpers/truncate'
import { Identicon } from '@/pages/explore/components/Identicon'

const Title = ({ activeAccount }: { activeAccount: WalletAccount }) => {
  const { level, isLevelLoading } = useAccount()
  const { state } = useAssetHub()
  const levelPending = state !== ChainState.ready || isLevelLoading
  return (
    <div className="d-flex align-items-center" role="button">
      <div className="align-top d-inline-block me-2">
        <Identicon value={activeAccount.address} size={26} theme="polkadot" />
      </div>
      <label style={{ fontSize: '10px', cursor: 'pointer', lineHeight: '15px' }}>
        <SelectedAccountDiv className="text-start">{truncateMiddle(activeAccount.name || '', 20)}</SelectedAccountDiv>
        <LevelStatusDiv data-test="account-balance">
          {levelPending ? (
            <Spinner animation="border" variant="primary" size="sm" style={{ width: 12, height: 12, borderWidth: 2 }} />
          ) : (
            <label data-test="account-level">{level.toUpperCase()}</label>
          )}
        </LevelStatusDiv>
      </label>
      <FaChevronDown className="ms-2" />
    </div>
  )
}

const SelectedAccount = () => {
  const { activeAccount, isSignerLoading } = useAccount()
  return !activeAccount || isSignerLoading ? (
    <Spinner animation="border" variant="primary" />
  ) : (
    <Title activeAccount={activeAccount} />
  )
}

const LevelStatusDiv = styled.div`
  display: flex;
  justify-content: space-between;
  cursor: pointer;
  label {
    color: ${(props) => props.theme.colors.white};
    font-weight: 600;
    cursor: pointer;
  }
`

const SelectedAccountDiv = styled.div`
  color: ${(props) => props.theme.colors.white};
  font-weight: 600;
  font-size: 14px;
  letter-spacing: -0.5px;
`

export { SelectedAccount }

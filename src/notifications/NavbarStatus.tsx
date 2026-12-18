import { toConnectionView, useConnectionNotice } from './connection'
import { useDevOverrides } from './devOverrides'
import { NetworkMenu } from './NetworkMenu'
import { NotificationCenter } from './NotificationCenter'
import { useIndexTask } from './useIndexTask'
import { useAssetHub } from '@/chain/ChainProvider'

/** Network status + RPC provider menu; raises connection notices. */
const NavbarNetwork = () => {
  const assetHub = useAssetHub()
  const dev = useDevOverrides()
  const view = dev.connection ?? toConnectionView(assetHub)

  useConnectionNotice(view)

  return <NetworkMenu view={view} />
}

/** Notification bell with the pinned account-index task. */
const NavbarNotifications = ({ onIndexAction }: { onIndexAction: () => void }) => {
  const indexTask = useIndexTask()
  const dev = useDevOverrides()

  return (
    <NotificationCenter
      indexTask={dev.indexTask === undefined ? indexTask : (dev.indexTask ?? undefined)}
      indexBusy={dev.indexBusy}
      onIndexAction={dev.onIndexAction ?? onIndexAction}
    />
  )
}

export { NavbarNetwork, NavbarNotifications }

import IIdenticon from '@polkadot/react-identicon'
import { type IconTheme } from '@polkadot/react-identicon/types'
import { useEffect, useId, useRef, useState } from 'react'
import { Overlay, Tooltip } from 'react-bootstrap'

const COPIED_FEEDBACK_MS = 1500

type IdenticonProps = {
  value: string | Uint8Array | null | undefined
  size: number
  theme: IconTheme | undefined
  className?: string
}

const Identicon = ({ value, size, theme, className = '' }: IdenticonProps) => {
  const tooltipId = useId()
  const wrapper = useRef<HTMLSpanElement>(null)
  const [copiedAt, setCopiedAt] = useState(0)

  useEffect(() => {
    if (!copiedAt) return
    const timer = setTimeout(() => setCopiedAt(0), COPIED_FEEDBACK_MS)
    return () => clearTimeout(timer)
  }, [copiedAt])

  return (
    // `display: contents` keeps the icon's own layout; the tooltip anchors to the icon element itself.
    <span ref={wrapper} style={{ display: 'contents' }}>
      <IIdenticon
        value={value}
        size={size}
        theme={theme}
        className={className}
        onCopy={() => setCopiedAt(Date.now())}
      />
      <Overlay target={() => wrapper.current?.firstElementChild as HTMLElement} show={copiedAt > 0} placement="top">
        <Tooltip id={tooltipId}>Copied</Tooltip>
      </Overlay>
    </span>
  )
}

export { Identicon }

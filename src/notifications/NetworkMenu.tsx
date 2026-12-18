import { useState } from 'react'
import { Dropdown } from 'react-bootstrap'
import { FaCircle, FaCircleCheck } from 'react-icons/fa6'
import styled from 'styled-components'
import type { ConnectionPhase, ConnectionView } from './connection'
import { StyledDropdownMenu } from '@/components/StyledDropdownMenu'
import { providers, type Provider } from '@/helpers/providers'

const COLOR: Record<ConnectionPhase, string> = { connecting: '#ffc107', ready: '#28a745', offline: '#dc3545' }
const LABEL: Record<ConnectionPhase, string> = {
  connecting: 'Connecting…',
  ready: 'Kusama',
  offline: 'Offline · retrying'
}
const STATUS: Record<ConnectionPhase, string> = {
  connecting: 'Connecting',
  ready: 'Connected',
  offline: 'Not responding. Pick another provider below.'
}

const PRODUCTION = providers.filter((provider) => !provider.dev)
const DEVELOPMENT = providers.filter((provider) => provider.dev)

const ProviderItems = ({ items, active }: { items: Provider[]; active: string | null }) => {
  const [hovered, setHovered] = useState('')
  const url = new URL(window.location.href)

  return items.map(({ name, url: rpc }) => {
    if (rpc === active) {
      return (
        <Dropdown.ItemText key={rpc} aria-current="true">
          <FaCircleCheck size={14} />
          {name}
        </Dropdown.ItemText>
      )
    }
    url.searchParams.set('rpc', rpc)
    return (
      <Dropdown.Item
        key={rpc}
        href={url.toString()}
        onMouseEnter={() => setHovered(rpc)}
        onMouseLeave={() => setHovered('')}
      >
        {hovered === rpc ? <FaCircleCheck size={14} /> : <FaCircle size={14} />}
        {name}
      </Dropdown.Item>
    )
  })
}

/** Network status and RPC provider choice in one navbar control. */
const NetworkMenu = ({ view }: { view: ConnectionView }) => {
  const provider = providers.find(({ url }) => url === view.provider)?.name ?? view.provider ?? '—'

  return (
    <Dropdown align="end">
      <Toggle
        variant="link"
        $phase={view.phase}
        data-test="network-menu"
        aria-label={`Network: ${LABEL[view.phase]}. Change RPC provider`}
      >
        <i className="dot" aria-hidden="true" />
        <span className="label">{LABEL[view.phase]}</span>
      </Toggle>

      <Menu>
        <Dropdown.Header>Kusama Asset Hub</Dropdown.Header>
        <Status data-test="network-status">
          <dt>Status</dt>
          <dd style={{ color: view.phase === 'ready' ? undefined : COLOR[view.phase] }}>{STATUS[view.phase]}</dd>
          <dt>Provider</dt>
          <dd>{provider}</dd>
          {view.block && (
            <>
              <dt>Finalized block</dt>
              <dd>#{view.block.toLocaleString('en-US')}</dd>
            </>
          )}
        </Status>
        <Dropdown.Divider />
        <Dropdown.Header>RPC providers</Dropdown.Header>
        <ProviderItems items={PRODUCTION} active={view.provider} />
        {DEVELOPMENT.length > 0 && (
          <>
            <Dropdown.Divider />
            <ProviderItems items={DEVELOPMENT} active={view.provider} />
          </>
        )}
      </Menu>
    </Dropdown>
  )
}

const Toggle = styled(Dropdown.Toggle)<{ $phase: ConnectionPhase }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 38px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid ${({ $phase }) => ($phase === 'ready' ? '#495057' : COLOR[$phase])};
  background: #23272b;
  color: #fff;
  font-size: 0.9rem;
  white-space: nowrap;
  text-decoration: none;

  &::after {
    display: none;
  }

  &:hover,
  &:focus-visible,
  &:active,
  &.show {
    border-color: ${({ $phase }) => ($phase === 'ready' ? '#adb5bd' : COLOR[$phase])} !important;
    background: #2f343a !important;
    color: #fff !important;
    box-shadow: none !important;
  }

  .dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: ${({ $phase }) => COLOR[$phase]};
    animation: ${({ $phase }) => ($phase === 'connecting' ? 'network-pulse 1.2s infinite' : 'none')};
  }

  @keyframes network-pulse {
    50% {
      opacity: 0.3;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .dot {
      animation: none;
    }
  }

  @media (max-width: 575.98px) {
    width: 38px;
    padding: 0;
    justify-content: center;

    .label {
      display: none;
    }
  }
`

const Menu = styled(StyledDropdownMenu)`
  min-width: 260px;

  .dropdown-header {
    color: #adb5bd;
    font-size: 0.72rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
`

const Status = styled.dl`
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 4px 12px;
  margin: 0;
  padding: 2px 16px 6px;
  font-size: 0.82rem;

  dt {
    color: #adb5bd;
    font-weight: 400;
  }

  dd {
    margin: 0;
    color: #fff;
    font-weight: 600;
    text-align: right;
  }
`

export { NetworkMenu }

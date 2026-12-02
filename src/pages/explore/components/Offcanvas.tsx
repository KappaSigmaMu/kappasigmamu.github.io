import { Offcanvas as RBOffcanvas } from 'react-bootstrap'
import styled from 'styled-components'

type Props = {
  show: boolean
  placement: 'start' | 'end'
  onClose: () => void
  header?: JSX.Element
  children: JSX.Element | JSX.Element[]
}

export function Offcanvas({
  show,
  placement,
  onClose,
  header = <div />, // aligns close button to the right
  children
}: Props) {
  return (
    <StyledOffcanvas show={show} onHide={onClose} placement={placement} backdrop={true}>
      <RBOffcanvas.Header closeButton closeVariant="white">{header}</RBOffcanvas.Header>
      <RBOffcanvas.Body>{children}</RBOffcanvas.Body>
    </StyledOffcanvas>
  )
}

const StyledOffcanvas = styled(RBOffcanvas)`
  --bs-offcanvas-width: min(440px, 100vw);
  height: 100dvh;
  overflow-wrap: anywhere;
  background: #33393f;
  box-shadow: rgba(0, 0, 0, 0.3) -6px 0px 20px 0px;
  @media (max-width: 575.98px) {
    --bs-offcanvas-width: 100vw;
  }

  .offcanvas-header {
    align-items: flex-start;
    gap: 12px;
  }

  .offcanvas-header .btn-close {
    margin: 0 0 0 auto;
    padding: 10px;
    flex-shrink: 0;
    min-width: 24px;
    min-height: 24px;
  }
  .offcanvas-body {
    min-width: 0;
    padding-bottom: max(16px, env(safe-area-inset-bottom));
  }

  img {
    max-width: 100%;
    height: auto;
    object-fit: contain;
  }
`

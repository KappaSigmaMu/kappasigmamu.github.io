import { useEffect, useId, useState } from 'react'
import { Col, Modal, Row, Spinner } from 'react-bootstrap'
import styled from 'styled-components'
import { AccountIdentity } from '@/components/AccountIdentity'
import { Identicon } from '@/pages/explore/components/Identicon'

const ProofOfInkImage = ({
  urls,
  member,
  onUnavailable
}: {
  urls: string[]
  member: string
  onUnavailable: () => void
}): JSX.Element => {
  const [index, setIndex] = useState(0)
  const [error, setError] = useState(urls.length === 0)
  const [loading, setLoading] = useState(true)
  const [imageFailed, setImageFailed] = useState(false)
  const titleId = useId()
  const [modalShow, setModalShow] = useState(false)
  const image = urls[index]
  const hasFallback = index < urls.length - 1
  useEffect(() => {
    if (!loading || error) return
    const controller = new AbortController()
    const timer = setTimeout(hasFallback ? () => setIndex((current) => current + 1) : onUnavailable, 10_000)
    if (imageFailed) {
      // Image errors hide HTTP status; only a confirmed 404 means the photo is missing.
      fetch(image, { method: 'HEAD', cache: 'no-store', signal: controller.signal })
        .then((response) => {
          if (controller.signal.aborted) return
          if (response.status === 404) {
            setError(true)
            setLoading(false)
          } else {
            onUnavailable()
          }
        })
        .catch(() => {
          if (!controller.signal.aborted) onUnavailable()
        })
    }
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [loading, error, imageFailed, image, hasFallback, onUnavailable])
  return (
    <>
      <Col xs={12} sm={6} md={6} lg={3} className="mb-3">
        <Border>
          <ImageContainer
            type="button"
            aria-label={`View proof of ink for ${member}`}
            disabled={loading || error}
            onClick={() => setModalShow(true)}
          >
            {loading && !error && (
              <Spinner className="m-0" animation="border" role="status" variant="secondary" />
            )}
            {error && <span>Missing Proof-of-Ink</span>}
            <StyledImage
              src={image}
              alt={`Proof of ink for ${member}`}
              onLoad={() => {
                setError(false)
                setLoading(false)
              }}
              onError={() => (hasFallback ? setIndex(index + 1) : setImageFailed(true))}
              style={loading || error ? { display: 'none' } : undefined}
            />
          </ImageContainer>
          <MemberInformation>
            <Row className="d-flex align-items-center">
              <Col xs={2} className="text-center">
                <Identicon value={member} size={32} theme="polkadot" />
              </Col>
              <Col xs={9} md={9} lg={10} className="text-center text-truncate">
                <AccountIdentity accountId={member} />
              </Col>
            </Row>
          </MemberInformation>
        </Border>
      </Col>
      <StyledModalContent
        size="lg"
        show={modalShow}
        onHide={() => setModalShow(false)}
        aria-labelledby={titleId}
        centered
      >
        <Modal.Header closeButton closeVariant="white">
          <Modal.Title id={titleId}>Proof of ink</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <StyledModalImage src={image} alt={`Proof of ink for ${member}`} />
        </Modal.Body>
      </StyledModalContent>
    </>
  )
}
const StyledModalContent = styled(Modal)`
  .modal-content {
    background-color: ${(props) => props.theme.colors.lightGrey};
  }
  .modal-body {
    display: flex;
    justify-content: center;
    padding: 12px;
  }
`
const Border = styled.div`
  border: 3px solid ${(props) => props.theme.colors.lightGrey};
  border-radius: 10px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
`
const MemberInformation = styled.div`
  padding: 13px 10px 10px;
  background-color: ${(props) => props.theme.colors.lightGrey};
`
const ImageContainer = styled.button`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 280px;
  width: 100%;
  padding: 12px;
  border: 0;
  border-radius: 7px 7px 0 0;
  background: transparent;
  color: inherit;
  overflow: hidden;
  cursor: pointer;

  &:disabled {
    cursor: default;
  }

  &:focus-visible {
    outline: 3px solid ${(props) => props.theme.colors.secondary};
    outline-offset: -3px;
  }

  @media (hover: hover) and (pointer: fine) {
    &:enabled:hover {
      background: ${(props) => props.theme.colors.darkGrey};
    }
  }
`
const StyledImage = styled.img`
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
`
const StyledModalImage = styled.img`
  max-width: 100%;
  max-height: calc(100dvh - 160px);
  object-fit: contain;
`
export { ProofOfInkImage }

import { useCallback, useEffect, useState } from 'react'
import { Alert, Button, Container, Row, Col, Modal, Spinner } from 'react-bootstrap'
import styled from 'styled-components'
import { useSociety } from '@/chain/society/SocietyContext'
import { AccountIdentity } from '@/components/AccountIdentity'
import { LinkWithQuery } from '@/components/LinkWithQuery'
import { getLatestPinnedHash, fastestGateway, imageUrl } from '@/helpers/ipfs'
import { ChainError } from '@/pages/explore/components/ChainError'
import { Identicon } from '@/pages/explore/components/Identicon'

const GalleryPage = (): JSX.Element => {
  const { memberEntries, info } = useSociety()
  const members = memberEntries.data
    ?.map(({ accountId }) => accountId)
    .filter((accountId) => accountId !== info.data?.founder)
  const [folderHash, setFolderHash] = useState('')
  const [gateway, setGateway] = useState('')
  const [imageError, setImageError] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const reportImageUnavailable = useCallback(() => setImageError(true), [])
  useEffect(() => {
    let cancelled = false
    setImageError(false)
    setFolderHash('')
    setGateway('')
    ;(async () => {
      try {
        const nextFolderHash = await getLatestPinnedHash()
        if (!nextFolderHash) throw new Error('PoI folder unavailable')
        const nextGateway = await fastestGateway(nextFolderHash)
        if (!nextGateway) throw new Error('PoI gateways unavailable')
        if (!cancelled) {
          setFolderHash(nextFolderHash)
          setGateway(nextGateway)
        }
      } catch {
        if (!cancelled) setImageError(true)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [attempt])
  const error = memberEntries.error ?? info.error
  return (
    <Container>
      <h1>Proof-of-Ink Gallery</h1>
      <p>
        Member photos are hosted on IPFS. <LinkWithQuery to="/explore/poi/submit">How to submit your PoI</LinkWithQuery>
      </p>
      {imageError ? (
        <Alert variant="warning">
          <p>The Proof-of-Ink gallery is temporarily unavailable. Your membership is not affected.</p>
          <Button variant="outline-light" onClick={() => setAttempt((value) => value + 1)}>
            Retry gallery
          </Button>
        </Alert>
      ) : error ? (
        <ChainError
          error={error}
          onRetry={() => {
            memberEntries.refetch()
            info.refetch()
          }}
        />
      ) : !folderHash || !gateway || !members || !info.data ? (
        <Spinner className="mx-auto d-block" animation="border" role="status" variant="primary">
          <span className="visually-hidden">Loading Proof-of-Ink gallery</span>
        </Spinner>
      ) : members.length === 0 ? (
        <p>No member photos to display yet.</p>
      ) : (
        <Row>
          {members.map((member) => (
            <ProofOfInkImage
              key={`${attempt}:${folderHash}:${gateway}:${member}`}
              gateway={gateway}
              folderHash={folderHash}
              member={member}
              onUnavailable={reportImageUnavailable}
            />
          ))}
        </Row>
      )}
    </Container>
  )
}

const ProofOfInkImage = ({
  gateway,
  folderHash,
  member,
  onUnavailable
}: {
  gateway: string
  folderHash: string
  member: string
  onUnavailable: () => void
}): JSX.Element => {
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(true)
  const [imageFailed, setImageFailed] = useState(false)
  const [selectedImage, setSelectedImage] = useState('')
  const [modalShow, setModalShow] = useState(false)
  const image = imageUrl({ gateway, folderHash, member })
  useEffect(() => {
    if (!loading || error) return
    const controller = new AbortController()
    const timer = setTimeout(onUnavailable, 10_000)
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
  }, [loading, error, imageFailed, image, onUnavailable])
  return (
    <>
      <Col xs={12} sm={6} md={6} lg={3} className="mb-3">
        <Border>
          <ImageContainer
            onClick={() => {
              if (!loading && !error) {
                setSelectedImage(image)
                setModalShow(true)
              }
            }}
            $clickable={!error && !loading}
          >
            <Row>
              <Col xs={12} className="p-0">
                {loading && !error && (
                  <Spinner className="m-0 mt-3" animation="border" role="status" variant="secondary" />
                )}
                {!loading && error && <p className="m-0 mt-3">Missing Proof-of-Ink</p>}
                <StyledImage
                  src={image}
                  onLoad={() => {
                    setError(false)
                    setLoading(false)
                  }}
                  onError={() => setImageFailed(true)}
                  style={loading || error ? { display: 'none' } : {}}
                />
              </Col>
            </Row>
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
      <StyledModalContent size="lg" show={modalShow} onHide={() => setModalShow(false)} centered>
        <Modal.Body style={{ display: 'flex', justifyContent: 'center' }}>
          {selectedImage && <StyledModalImage src={selectedImage} />}
        </Modal.Body>
      </StyledModalContent>
    </>
  )
}
const StyledModalContent = styled(Modal)`
  .modal-content {
    background-color: ${(props) => props.theme.colors.lightGrey};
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
const ImageContainer = styled.div<{ $clickable: boolean }>`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 280px;
  width: 100%;
  overflow: hidden;
  cursor: ${(props) => (props.$clickable ? 'pointer' : 'default')};
  position: relative;
`
const StyledImage = styled.img`
  max-width: 100%;
  max-height: 100%;
`
const StyledModalImage = styled.img`
  max-width: 100%;
  max-height: 80vh;
`
export { GalleryPage }

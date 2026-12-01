import { useCallback, useEffect, useState } from 'react'
import { Alert, Button, Container, Row, Spinner } from 'react-bootstrap'
import { ProofOfInkImage } from './components/ProofOfInkImage'
import { useSociety } from '@/chain/society/SocietyContext'
import { LinkWithQuery } from '@/components/LinkWithQuery'
import { getLatestPinnedHash, fastestGateway } from '@/helpers/ipfs'
import { ChainError } from '@/pages/explore/components/ChainError'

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

export { GalleryPage }

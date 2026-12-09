import { useCallback, useEffect, useState } from 'react'
import { Alert, Button, Container, Row, Spinner } from 'react-bootstrap'
import { ProofOfInkImage } from './components/ProofOfInkImage'
import { useSociety } from '@/chain/society/SocietyContext'
import { LinkWithQuery } from '@/components/LinkWithQuery'
import {
  fastestGateway,
  getBulletinImages,
  getLatestPinnedHash,
  imageUrls,
  type ProofOfInkSource
} from '@/helpers/ipfs'
import { ChainError } from '@/pages/explore/components/ChainError'

const GalleryPage = (): JSX.Element => {
  const { memberEntries, suspendedMembers, info } = useSociety()
  const members = memberEntries.data
    ?.map(({ accountId }) => accountId)
    .filter((accountId) => accountId !== info.data?.founder)
  const suspended = suspendedMembers.data
  const [source, setSource] = useState<ProofOfInkSource | null>(null)
  const [imageError, setImageError] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const reportImageUnavailable = useCallback(() => setImageError(true), [])
  useEffect(() => {
    let cancelled = false
    setImageError(false)
    setSource(null)
    ;(async () => {
      const [pinata, bulletin] = await Promise.all([
        getLatestPinnedHash().then(async (folderHash) => ({ folderHash, gateway: await fastestGateway(folderHash) })),
        getBulletinImages()
      ])
      if (cancelled) return
      if (pinata.gateway || bulletin) setSource({ ...pinata, bulletin })
      else setImageError(true)
    })()
    return () => {
      cancelled = true
    }
  }, [attempt])
  const error = memberEntries.error ?? suspendedMembers.error ?? info.error
  const currentAccounts = new Set([...(members ?? []), ...(suspended ?? []), info.data?.founder])
  const former = Object.keys(source?.bulletin?.images ?? {}).filter((address) => !currentAccounts.has(address))
  const photos = (accounts: string[], images: ProofOfInkSource) => (
    <Row>
      {accounts.map((member) => (
        <ProofOfInkImage
          key={`${attempt}:${member}`}
          urls={imageUrls({ ...images, member })}
          member={member}
          onUnavailable={reportImageUnavailable}
        />
      ))}
    </Row>
  )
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
            suspendedMembers.refetch()
            info.refetch()
          }}
        />
      ) : !source || !members || !suspended || !info.data ? (
        <Spinner className="mx-auto d-block" animation="border" role="status" variant="primary">
          <span className="visually-hidden">Loading Proof-of-Ink gallery</span>
        </Spinner>
      ) : members.length + suspended.length + former.length === 0 ? (
        <p>No member photos to display yet.</p>
      ) : (
        <>
          {photos(members, source)}
          {suspended.length > 0 && (
            <>
              <h2 className="h4 mt-4">Suspended members</h2>
              {photos(suspended, source)}
            </>
          )}
          {former.length > 0 && (
            <>
              <h2 className="h4 mt-4">Former members</h2>
              {photos(former, source)}
            </>
          )}
        </>
      )}
    </Container>
  )
}

export { GalleryPage }

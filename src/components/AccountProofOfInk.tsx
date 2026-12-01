import { useState } from 'react'
import { Spinner } from 'react-bootstrap'
import styled from 'styled-components'
import type { AccountId } from '@/chain/types'
import { imageUrl } from '@/helpers/ipfs'
import { useProofOfInkSource } from '@/hooks/useProofOfInkSource'
import { Identicon } from '@/pages/explore/components/Identicon'

type Props = { accountId: AccountId; thumbnail?: boolean }

export function AccountProofOfInk({ accountId, thumbnail = false }: Props) {
  const source = useProofOfInkSource()
  if (source.isLoading) return <ImageLoading thumbnail={thumbnail} />
  if (!source.data) return <MissingImage accountId={accountId} thumbnail={thumbnail} />
  const src = imageUrl({ ...source.data, member: accountId })
  return <ProofImage key={src} src={src} accountId={accountId} thumbnail={thumbnail} />
}

function MissingImage({ accountId, thumbnail }: Props) {
  return thumbnail ? (
    <span title="Proof-of-Ink unavailable">
      <Identicon value={accountId} size={40} theme="polkadot" />
    </span>
  ) : (
    <p>Proof-of-Ink unavailable for this account.</p>
  )
}

function ImageLoading({ thumbnail }: { thumbnail: boolean }) {
  return (
    <Spinner animation="border" size={thumbnail ? 'sm' : undefined} role="status" variant="secondary">
      <span className="visually-hidden">Loading Proof-of-Ink</span>
    </Spinner>
  )
}

function ProofImage({ src, accountId, thumbnail = false }: Props & { src: string }) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading')
  if (status === 'error') return <MissingImage accountId={accountId} thumbnail={thumbnail} />
  const image = (
    <StyledImage
      src={src}
      alt={`Proof-of-Ink for ${accountId}`}
      $thumbnail={thumbnail}
      loading={thumbnail ? 'lazy' : 'eager'}
      hidden={status === 'loading' && !thumbnail}
      onLoad={() => setStatus('loaded')}
      onError={() => setStatus('error')}
    />
  )
  return (
    <>
      {status === 'loading' && !thumbnail && <ImageLoading thumbnail={false} />}
      {thumbnail ? image : (
        <a href={src} target="_blank" rel="noopener noreferrer" aria-label="Open Proof-of-Ink image">
          {image}
        </a>
      )}
    </>
  )
}

const StyledImage = styled.img<{ $thumbnail: boolean }>`
  width: ${({ $thumbnail }) => ($thumbnail ? '40px' : '100%')};
  height: ${({ $thumbnail }) => ($thumbnail ? '40px' : 'auto')};
  max-width: 100%;
  max-height: 50vh;
  object-fit: ${({ $thumbnail }) => ($thumbnail ? 'cover' : 'contain')};
  border-radius: 4px;
`

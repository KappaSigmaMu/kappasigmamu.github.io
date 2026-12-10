import { useEffect, useState } from 'react'
import { FaArrowLeft, FaArrowRight, FaUser, FaXmark } from 'react-icons/fa6'
import styled from 'styled-components'
import { focusCrop, loadPhotoFocus, photoFocusFor, type PhotoFocusMap } from './photoFocus'
import { formatJoined, nodeImageUrl, STATE_META, type PoiChainNode } from './types'

type BlockInspectorProps = {
  node: PoiChainNode
  parentNode: PoiChainNode | null
  childNodes: PoiChainNode[]
  gateway: string
  onClose: () => void
  onSelectNode: (id: string) => void
  onOpenProfile: (id: string) => void
}

const LINK_LABEL: Record<PoiChainNode['linkSource'], string> = {
  genesis: 'genesis',
  ink: 'on ink',
  chain: 'on chain',
  round: 'round'
}

const STYLE_LABEL: Record<PoiChainNode['style'], string> = {
  index_text: 'Index text',
  radial_barcode: 'Radial barcode',
  dot_binary: 'Dot binary',
  hex_hash: 'Hex hash',
  qr_code: 'QR code',
  canary_only: 'Canary',
  unknown: 'Unrecorded'
}

export function BlockInspector({
  node,
  parentNode,
  childNodes,
  gateway,
  onClose,
  onSelectNode,
  onOpenProfile
}: BlockInspectorProps) {
  const imgUrl = nodeImageUrl(node, gateway)
  const [imgState, setImgState] = useState<'loading' | 'loaded' | 'error'>(imgUrl ? 'loading' : 'error')

  useEffect(() => {
    setImgState(imgUrl ? 'loading' : 'error')
  }, [imgUrl, node.id])

  const [focusMap, setFocusMap] = useState<PhotoFocusMap | null>(null)
  const [photoDims, setPhotoDims] = useState<{ iw: number; ih: number; bw: number; bh: number } | null>(null)

  useEffect(() => {
    let alive = true
    loadPhotoFocus()
      .then((map) => {
        if (alive) setFocusMap(map)
      })
      .catch(() => undefined)
    return () => {
      alive = false
    }
  }, [])

  const photoCrop = photoDims
    ? focusCrop(photoDims.iw, photoDims.ih, photoDims.bw, photoDims.bh, photoFocusFor(focusMap, node.id))
    : null
  const photoStyle =
    photoDims && photoCrop
      ? {
          left: `${(-photoCrop.sx / photoCrop.sw) * 100}%`,
          top: `${(-photoCrop.sy / photoCrop.sh) * 100}%`,
          width: `${(photoDims.iw / photoCrop.sw) * 100}%`,
          height: `${(photoDims.ih / photoCrop.sh) * 100}%`
        }
      : undefined

  const stateMeta = STATE_META[node.state]
  const title = node.name
    ? `${node.name}${node.index ? ` (${node.index})` : ''}`
    : node.index
    ? node.index
    : node.short

  return (
    <Card role="dialog" aria-label={`Member ${title}`}>
      <Header>
        <TitleWrap>
          <StateLine>
            <StateDot $color={stateMeta.color} />
            <span>{stateMeta.label}</span>
            {node.wasHead && !node.isFounder && !node.isCurrentHead && <Muted>· Past Head</Muted>}
          </StateLine>
          <Title>{title}</Title>
          <Address>{node.id}</Address>
        </TitleWrap>
        <CloseBtn type="button" onClick={onClose} aria-label="Close inspector">
          <FaXmark size={13} />
        </CloseBtn>
      </Header>

      <PhotoBox>
        {imgUrl && imgState !== 'error' ? (
          <>
            {imgState === 'loading' && <Placeholder>Loading Proof-of-Ink…</Placeholder>}
            <Photo
              src={imgUrl}
              alt={`Proof-of-Ink tattoo for ${title}`}
              $loaded={imgState === 'loaded'}
              style={photoStyle}
              onLoad={(event) => {
                const img = event.currentTarget
                const box = img.parentElement
                setPhotoDims({
                  iw: img.naturalWidth || 1,
                  ih: img.naturalHeight || 1,
                  bw: box?.clientWidth || 1,
                  bh: box?.clientHeight || 1
                })
                setImgState('loaded')
              }}
              onError={() => setImgState('error')}
            />
          </>
        ) : (
          <Placeholder>
            {node.isFounder
              ? 'Genesis Founder · no gallery photo'
              : !node.hasPhoto
              ? 'No Proof-of-Ink photo archived for this Head'
              : 'Photo unavailable'}
          </Placeholder>
        )}
      </PhotoBox>

      <MetaRow>
        <MetaCell $wide>
          <MetaKey>Joined</MetaKey>
          <MetaVal title={`Society membership began at block ${node.joinedBlock}`}>{formatJoined(node)}</MetaVal>
        </MetaCell>
        <MetaCell>
          <MetaKey>Ink</MetaKey>
          <MetaVal>{STYLE_LABEL[node.style]}</MetaVal>
        </MetaCell>
        <MetaCell>
          <MetaKey>{node.bodyRegion ? 'Placement' : 'Strikes'}</MetaKey>
          <MetaVal>{node.bodyRegion ?? `${node.strikes}`}</MetaVal>
        </MetaCell>
      </MetaRow>

      {node.note && <Note>{node.note}</Note>}

      <Lineage>
        <LineageRow>
          <LineageKey>Previous Head</LineageKey>
          {parentNode ? (
            <NodeBtn type="button" onClick={() => onSelectNode(parentNode.id)}>
              <FaArrowLeft size={10} />
              <span>{parentNode.index ?? parentNode.name ?? parentNode.short}</span>
              <LinkTag>{LINK_LABEL[node.linkSource]}</LinkTag>
            </NodeBtn>
          ) : (
            <Muted>{node.isFounder ? 'Genesis' : 'Unrecorded'}</Muted>
          )}
        </LineageRow>

        <LineageRow>
          <LineageKey>Next ({childNodes.length})</LineageKey>
          {childNodes.length > 0 ? (
            <ChipList>
              {childNodes.slice(0, 8).map((child) => (
                <NodeBtn key={child.id} type="button" onClick={() => onSelectNode(child.id)}>
                  <span>{child.index ?? child.name ?? child.short}</span>
                  <FaArrowRight size={9} />
                </NodeBtn>
              ))}
              {childNodes.length > 8 && <Muted>+{childNodes.length - 8} more</Muted>}
            </ChipList>
          ) : (
            <Muted>{node.isCurrentHead ? 'Current tip of the chain' : 'Leaf in this round'}</Muted>
          )}
        </LineageRow>
      </Lineage>

      <ProfileBtn type="button" onClick={() => onOpenProfile(node.id)}>
        <FaUser size={11} />
        <span>View member profile</span>
      </ProfileBtn>
    </Card>
  )
}

const Card = styled.aside`
  position: absolute;
  z-index: 6;
  top: 72px;
  right: 16px;
  bottom: 68px;
  width: min(336px, calc(100vw - 32px));
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px;
  overflow-y: auto;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 8px;
  background: rgba(11, 13, 19, 0.94);
  backdrop-filter: blur(12px);
  color: #ffffff;
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.55);

  @media (max-width: 768px) {
    top: auto;
    left: 12px;
    right: 12px;
    bottom: 62px;
    width: auto;
    max-height: 58vh;
  }
`

const Header = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
`

const TitleWrap = styled.div`
  min-width: 0;
`

const StateLine = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.78);
`

const StateDot = styled.span<{ $color: string }>`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: ${({ $color }) => $color};
`

const Title = styled.h2`
  margin: 2px 0 0;
  font-size: 16px;
  font-weight: 700;
  color: #ffffff;
`

const Address = styled.div`
  margin-top: 2px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 10px;
  color: rgba(255, 255, 255, 0.42);
  word-break: break-all;
`

const CloseBtn = styled.button`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 5px;
  background: transparent;
  color: rgba(255, 255, 255, 0.7);
  cursor: pointer;

  &:hover {
    color: #ffffff;
    border-color: rgba(255, 255, 255, 0.35);
  }
`

const PhotoBox = styled.div`
  position: relative;
  width: 100%;
  height: 185px;
  flex-shrink: 0;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: #0d1017;
  display: flex;
  align-items: center;
  justify-content: center;
`

const Photo = styled.img<{ $loaded: boolean }>`
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  max-width: none;
  object-fit: cover;
  opacity: ${({ $loaded }) => ($loaded ? 1 : 0)};
  transition: opacity 180ms ease;
`

const Placeholder = styled.span`
  padding: 16px;
  text-align: center;
  font-size: 11.5px;
  color: rgba(255, 255, 255, 0.46);
`

const MetaRow = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
`

const MetaCell = styled.div<{ $wide?: boolean }>`
  ${({ $wide }) => $wide && 'grid-column: 1 / -1;'}
  padding: 6px 7px;
  border-radius: 5px;
  background: rgba(255, 255, 255, 0.035);
`

const MetaKey = styled.div`
  font-size: 9px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: rgba(255, 255, 255, 0.42);
`

const MetaVal = styled.div`
  font-size: 11.5px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`

const Note = styled.p`
  margin: 0;
  font-size: 12px;
  line-height: 1.45;
  color: rgba(255, 255, 255, 0.72);
`

const Lineage = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
`

const LineageRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`

const LineageKey = styled.div`
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: rgba(255, 255, 255, 0.44);
`

const ChipList = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
`

const NodeBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  width: fit-content;
  padding: 4px 8px;
  border-radius: 4px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.04);
  color: #ffffff;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  cursor: pointer;

  &:hover {
    border-color: ${(props) => props.theme.colors.primary};
    background: rgba(230, 0, 122, 0.12);
  }
`

const LinkTag = styled.span`
  font-size: 9.5px;
  color: rgba(255, 255, 255, 0.45);
`

const Muted = styled.span`
  font-size: 11px;
  color: rgba(255, 255, 255, 0.45);
`

const ProfileBtn = styled.button`
  margin-top: auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 8px 10px;
  border-radius: 5px;
  border: 1px solid rgba(230, 0, 122, 0.65);
  background: rgba(230, 0, 122, 0.12);
  color: #ffffff;
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: ${(props) => props.theme.colors.primary};
  }
`

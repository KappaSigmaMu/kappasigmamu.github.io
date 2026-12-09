/** Where the tattoo sits in a Proof-of-Ink photo: normalized focal point plus extra zoom over cover-fit. */
export type PhotoFocus = { x: number; y: number; zoom: number }

export type PhotoFocusMap = Record<string, PhotoFocus>

export type CropRect = { sx: number; sy: number; sw: number; sh: number }

export const DEFAULT_PHOTO_FOCUS: PhotoFocus = { x: 0.5, y: 0.5, zoom: 1 }

let cachedFocus: Promise<PhotoFocusMap> | null = null

export function loadPhotoFocus(): Promise<PhotoFocusMap> {
  if (!cachedFocus) {
    cachedFocus = fetch(`${process.env.PUBLIC_URL || ''}/poi-photo-focus.json`).then((response) => {
      if (!response.ok) throw new Error(`Failed to load photo focus (${response.status})`)
      return response.json() as Promise<PhotoFocusMap>
    })
  }
  return cachedFocus
}

export function photoFocusFor(map: PhotoFocusMap | null, address: string): PhotoFocus {
  return map?.[address] ?? DEFAULT_PHOTO_FOCUS
}

/** Source rect of an iw×ih image that fills a bw×bh box, centered on the focal point and clamped to the image. */
export function focusCrop(iw: number, ih: number, bw: number, bh: number, focus: PhotoFocus): CropRect {
  const scale = Math.max(bw / iw, bh / ih) * focus.zoom
  const sw = bw / scale
  const sh = bh / scale
  const sx = Math.min(Math.max(focus.x * iw - sw / 2, 0), iw - sw)
  const sy = Math.min(Math.max(focus.y * ih - sh / 2, 0), ih - sh)
  return { sx, sy, sw, sh }
}

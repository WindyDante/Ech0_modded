// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2025-2026 lin-snow

type GalleryImageLike = Pick<App.Api.Ech0.GalleryImage, 'id' | 'width' | 'height'>

export interface GalleryTile<T extends GalleryImageLike = App.Api.Ech0.GalleryImage> {
  image: T
  /** Position in the original newest-first gallery list, used by the lightbox. */
  index: number
  /** Width / height clamped to keep the lightbox wall from growing a runaway column. */
  aspect: number
}

const DEFAULT_ASPECT = 1.28
const MIN_ASPECT = 0.58
const MAX_ASPECT = 2.35
// Relative height of the gap between two framed photos in the same column.
const TILE_GAP_COST = 0.14

export type GalleryLimitMode = 'limited' | 'all'
export const GALLERY_LIMIT_COUNT = 10

export const isGalleryLimitMode = (value: unknown): value is GalleryLimitMode =>
  value === 'limited' || value === 'all'

/**
 * The default wall stays light at the newest ten photos. "All" exposes the
 * complete already-fetched list, which the wall/reel can then scroll through.
 */
export function selectGalleryImages<T>(images: T[], mode: GalleryLimitMode): T[] {
  return mode === 'all' ? images : images.slice(0, GALLERY_LIMIT_COUNT)
}

/** Compact count, e.g. 8, 10, or 10/25 while only the first ten are selected. */
export function formatGalleryCount(visible: number, total: number, mode: GalleryLimitMode): string {
  if (mode === 'all' || total <= visible) return String(total)
  return `${visible}/${total}`
}

export function getGalleryAspect(image: Pick<GalleryImageLike, 'width' | 'height'>): number {
  const width = Number(image.width) || 0
  const height = Number(image.height) || 0
  if (width <= 0 || height <= 0) return DEFAULT_ASPECT
  return Math.min(MAX_ASPECT, Math.max(MIN_ASPECT, width / height))
}

/**
 * Distribute photos across a fixed number of vertical columns, always adding
 * the next (newest) photo to the currently shortest column. Known attachment
 * dimensions let us balance portrait and landscape shots before images load.
 */
export function buildGalleryColumns<T extends GalleryImageLike>(
  images: T[],
  columnCount = 2,
): GalleryTile<T>[][] {
  const count = Math.max(1, Math.floor(columnCount))
  const columns: GalleryTile<T>[][] = Array.from({ length: count }, () => [])
  const heights = Array.from({ length: count }, () => 0)

  images.forEach((image, index) => {
    let target = 0
    for (let column = 1; column < count; column += 1) {
      if (heights[column] < heights[target]) target = column
    }
    const aspect = getGalleryAspect(image)
    columns[target].push({ image, index, aspect })
    heights[target] += 1 / aspect + TILE_GAP_COST
  })
  return columns
}

/**
 * Turn the Markdown body of an Echo into readable plain caption text for the
 * lightbox placard. This is intentionally lightweight: it removes formatting
 * markers while keeping paragraphs, links' labels and code block contents.
 */
export function markdownToPlainCaption(markdown: string): string {
  if (!markdown) return ''
  return markdown
    .replace(/\r\n?/g, '\n')
    .replace(/```[^\n]*\n?([\s\S]*?)```/g, '$1')
    .replace(/~~~[^\n]*\n?([\s\S]*?)~~~/g, '$1')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^[ \t]{0,3}#{1,6}[ \t]+/gm, '')
    .replace(/^[ \t]{0,3}>[ \t]?/gm, '')
    .replace(/^[ \t]{0,3}(?:[-*+]|\d+\.)[ \t]+(?:\[[ xX]\][ \t]+)?/gm, '')
    .replace(/^[ \t]*(?:---+|\*\*\*+|___+)[ \t]*$/gm, '')
    .replace(/`([^`\n]+)`/g, '$1')
    .replace(/(\*\*|__)(.+?)\1/g, '$2')
    .replace(/~~(.+?)~~/g, '$1')
    .replace(/(^|[^\w*])\*([^*\n]+)\*(?!\*)/g, '$1$2')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

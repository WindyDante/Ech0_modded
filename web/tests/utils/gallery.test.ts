// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2025-2026 lin-snow

import { describe, expect, it } from 'vitest'
import {
  buildGalleryColumns,
  formatGalleryCount,
  GALLERY_LIMIT_COUNT,
  getGalleryAspect,
  isGalleryLimitMode,
  markdownToPlainCaption,
  selectGalleryImages,
} from '@/utils/gallery'

const photo = (id: string, width: number, height: number) => ({ id, width, height })

describe('home gallery helpers', () => {
  it('offers only the default first ten or the complete gallery', () => {
    const images = Array.from({ length: 25 }, (_, index) => photo(`photo-${index + 1}`, 1200, 900))
    expect(GALLERY_LIMIT_COUNT).toBe(10)
    expect(selectGalleryImages(images, 'limited')).toEqual(images.slice(0, 10))
    expect(selectGalleryImages(images, 'all')).toBe(images)
    expect(selectGalleryImages(images.slice(0, 7), 'limited')).toHaveLength(7)
    expect(formatGalleryCount(10, 25, 'limited')).toBe('10/25')
    expect(formatGalleryCount(25, 25, 'all')).toBe('25')
    expect(formatGalleryCount(8, 8, 'limited')).toBe('8')
    expect(isGalleryLimitMode('limited')).toBe(true)
    expect(isGalleryLimitMode('all')).toBe(true)
    expect(isGalleryLimitMode('20')).toBe(false)
    expect(isGalleryLimitMode(null)).toBe(false)
  })

  it('clamps extreme aspect ratios and falls back for unknown dimensions', () => {
    expect(getGalleryAspect(photo('wide', 4000, 1000))).toBe(2.35)
    expect(getGalleryAspect(photo('tall', 600, 2400))).toBe(0.58)
    expect(getGalleryAspect(photo('missing', 0, 0))).toBe(1.28)
    expect(getGalleryAspect(photo('landscape', 1600, 1000))).toBeCloseTo(1.6)
  })

  it('keeps every photo once and balances heights across columns', () => {
    const images = [
      photo('p-portrait-1', 900, 1400),
      photo('p-landscape-1', 1600, 900),
      photo('p-portrait-2', 800, 1300),
      photo('p-wide', 1800, 900),
      photo('p-square', 1000, 1000),
    ]
    const columns = buildGalleryColumns(images)
    expect(columns).toHaveLength(2)
    const flattened = columns.flat()
    expect(flattened.map((tile) => tile.image.id).sort()).toEqual(
      images.map((item) => item.id).sort(),
    )
    expect(flattened.map((tile) => tile.index).sort()).toEqual([0, 1, 2, 3, 4])
    // Greedy shortest-column placement balances the tall portraits with the wide shots.
    expect(columns[0].map((tile) => tile.image.id)).toEqual(['p-portrait-1', 'p-wide', 'p-square'])
    expect(columns[1].map((tile) => tile.image.id)).toEqual(['p-landscape-1', 'p-portrait-2'])
  })

  it('returns the requested number of columns even when empty', () => {
    expect(buildGalleryColumns([])).toEqual([[], []])
    expect(buildGalleryColumns([], 3)).toEqual([[], [], []])
  })

  it('turns Markdown Echo text into a clean lightbox caption', () => {
    const caption = markdownToPlainCaption(
      [
        '### 冬日散步',
        '',
        '今天的风很轻，**路灯是暖的**，还有 *松针* 的味道。',
        '',
        '- 路过 [一家小店](https://example.com)',
        '- [x] 拍到了喜欢的画面',
        '',
        '> 慢慢走，也是一种抵达。',
        '',
        '```ts',
        'const warm = true',
        '```',
        '',
        '行内 `code` 与 ~~删除线~~。',
      ].join('\n'),
    )
    expect(caption).toBe(
      [
        '冬日散步',
        '',
        '今天的风很轻，路灯是暖的，还有 松针 的味道。',
        '',
        '路过 一家小店',
        '拍到了喜欢的画面',
        '',
        '慢慢走，也是一种抵达。',
        '',
        'const warm = true',
        '',
        '行内 code 与 删除线。',
      ].join('\n'),
    )
    expect(markdownToPlainCaption('')).toBe('')
  })
})

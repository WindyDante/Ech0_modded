// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2025-2026 lin-snow

import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useThemeStore } from '@/stores/theme'
import {
  DEFAULT_THEME_STYLE,
  THEME_STYLES,
  getThemeStyle,
  isThemeStyleId,
} from '@/themes/themeStyles'

const readStored = (key: string) => JSON.parse(localStorage.getItem(key) ?? 'null')
const root = document.documentElement

describe('theme styles', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
    root.className = ''
    delete root.dataset.themeStyle
  })

  it('registers default, Christmas and First Snow with preview palettes for every mode', () => {
    expect(THEME_STYLES.map((item) => item.id)).toEqual(['default', 'christmas', 'frost'])
    expect(DEFAULT_THEME_STYLE).toBe('default')
    for (const style of THEME_STYLES) {
      expect(style.titleKey).toContain(style.id)
      expect(style.textKey).toContain(style.id)
      for (const mode of ['light', 'sunny', 'dark'] as const) {
        expect(style.preview[mode].canvas).toMatch(/^#[0-9a-f]{6}$/i)
        expect(style.preview[mode].accent).toMatch(/^#[0-9a-f]{6}$/i)
      }
    }
    expect(isThemeStyleId('christmas')).toBe(true)
    expect(isThemeStyleId('halloween')).toBe(false)
    expect(getThemeStyle('frost').id).toBe('frost')
  })

  it('applies and persists a style without changing the current light mode', async () => {
    const store = useThemeStore()
    store.init()
    expect(store.style).toBe('default')
    expect(root.dataset.themeStyle).toBe('default')
    expect(readStored('themeStyle')).toBe('default')

    await store.setThemeStyle('christmas')

    expect(store.style).toBe('christmas')
    expect(store.mode).toBe('light')
    expect(root.classList.contains('light')).toBe(true)
    expect(root.dataset.themeStyle).toBe('christmas')
    expect(readStored('themeStyle')).toBe('christmas')
    expect(readStored('themeMode')).toBe('light')
  })

  it('restores a saved style together with dark mode', () => {
    localStorage.setItem('themeMode', JSON.stringify('dark'))
    localStorage.setItem('themeStyle', JSON.stringify('frost'))

    const store = useThemeStore()
    store.init()

    expect(store.mode).toBe('dark')
    expect(store.style).toBe('frost')
    expect(root.classList.contains('dark')).toBe(true)
    expect(root.dataset.themeStyle).toBe('frost')
  })

  it('keeps the style while the quick header toggle cycles light / sunny / dark', async () => {
    const store = useThemeStore()
    store.init()
    await store.setThemeStyle('christmas')

    await store.toggleTheme()
    expect(store.mode).toBe('sunny')
    expect(store.style).toBe('christmas')
    expect(root.classList.contains('sunny')).toBe(true)
    expect(root.dataset.themeStyle).toBe('christmas')

    await store.toggleTheme()
    expect(store.mode).toBe('dark')
    expect(root.classList.contains('dark')).toBe(true)
    expect(root.dataset.themeStyle).toBe('christmas')

    await store.setMode('light')
    expect(store.mode).toBe('light')
    expect(readStored('themeMode')).toBe('light')
    expect(root.dataset.themeStyle).toBe('christmas')
  })

  it('ignores an unknown persisted style and falls back to default', () => {
    localStorage.setItem('themeStyle', JSON.stringify('not-a-theme'))
    const store = useThemeStore()
    store.init()
    expect(store.style).toBe('default')
    expect(root.dataset.themeStyle).toBe('default')
  })
})

// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2025-2026 lin-snow

import { defineStore } from 'pinia'
import { ref } from 'vue'
import { localStg } from '@/utils/storage'
import {
  DEFAULT_THEME_STYLE,
  isThemeStyleId,
  type ThemeMode,
  type ThemeStyleId,
} from '@/themes/themeStyles'

export type { ThemeMode, ThemeStyleId } from '@/themes/themeStyles'

const THEME_MODES: ThemeMode[] = ['light', 'sunny', 'dark']
const THEME_COLOR_META_NAME = 'theme-color'
const THEME_COLOR_FALLBACK: Record<ThemeMode, string> = {
  light: '#f4f1ec',
  dark: '#333333',
  sunny: '#eeece6',
}

const isThemeMode = (value: unknown): value is ThemeMode =>
  value === 'light' || value === 'sunny' || value === 'dark'

export const useThemeStore = defineStore('themeStore', () => {
  const savedThemeMode = localStg.getItem('themeMode')
  const savedTheme = localStg.getItem('theme')
  const savedThemeStyle = localStg.getItem('themeStyle')

  const mode = ref<ThemeMode>(isThemeMode(savedThemeMode) ? savedThemeMode : 'light')
  const theme = ref<ThemeMode>(isThemeMode(savedTheme) ? savedTheme : 'light')
  // Orthogonal to light/sunny/dark: a style paints its own palette and seasonal
  // atmosphere while the mode continues to control brightness.
  const style = ref<ThemeStyleId>(
    isThemeStyleId(savedThemeStyle) ? savedThemeStyle : DEFAULT_THEME_STYLE,
  )

  let isTransitioning = false

  type ViewTransitionLike = {
    ready: Promise<void>
    finished: Promise<void>
    updateCallbackDone?: Promise<void>
  }

  const runThemeTransition = async (applyChange: () => void) => {
    if (isTransitioning) return

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const startViewTransition =
      typeof document !== 'undefined'
        ? (
            document as Document & {
              startViewTransition?: (callback: () => void) => ViewTransitionLike
            }
          ).startViewTransition?.bind(document)
        : undefined

    if (prefersReducedMotion || !startViewTransition) {
      applyChange()
      return
    }

    isTransitioning = true
    try {
      const transition = startViewTransition(applyChange)
      await transition.finished
    } finally {
      isTransitioning = false
    }
  }

  const applyThemeToggle = () => {
    if (mode.value === 'light') {
      mode.value = 'sunny'
    } else if (mode.value === 'sunny') {
      mode.value = 'dark'
    } else {
      mode.value = 'light'
    }
    applyTheme()
  }

  const toggleTheme = () => runThemeTransition(applyThemeToggle)

  const setMode = (nextMode: ThemeMode) => {
    if (!isThemeMode(nextMode) || nextMode === mode.value) return Promise.resolve()
    return runThemeTransition(() => {
      mode.value = nextMode
      applyTheme()
    })
  }

  const setThemeStyle = (nextStyle: ThemeStyleId) => {
    if (!isThemeStyleId(nextStyle) || nextStyle === style.value) return Promise.resolve()
    return runThemeTransition(() => {
      style.value = nextStyle
      applyTheme()
    })
  }

  const syncThemeColorMeta = () => {
    const rootStyles = getComputedStyle(document.documentElement)
    const chromeColor = rootStyles.getPropertyValue('--color-chrome-theme').trim()
    const canvasColor = rootStyles.getPropertyValue('--color-bg-canvas').trim()
    const nextThemeColor = chromeColor || canvasColor || THEME_COLOR_FALLBACK[theme.value]

    const metas = document.querySelectorAll<HTMLMetaElement>(
      `meta[name="${THEME_COLOR_META_NAME}"]`,
    )
    if (metas.length === 0) {
      const meta = document.createElement('meta')
      meta.setAttribute('name', THEME_COLOR_META_NAME)
      meta.setAttribute('content', nextThemeColor)
      document.head.appendChild(meta)
      return
    }

    // Every tag must agree: a tag left at a stale value can win under its own media query.
    metas.forEach((meta) => {
      meta.removeAttribute('media')
      meta.setAttribute('content', nextThemeColor)
    })
  }

  const applyTheme = () => {
    theme.value = mode.value

    const rootEl = document.documentElement
    rootEl.classList.remove(...THEME_MODES)
    rootEl.classList.add(theme.value)
    rootEl.dataset.themeStyle = style.value
    // The chosen theme can differ from the OS preference; mirror it onto color-scheme so
    // native scrollbars, form controls and the UA canvas follow the app, not the device.
    rootEl.style.colorScheme = theme.value === 'dark' ? 'dark' : 'light'
    syncThemeColorMeta()
    localStg.setItem('theme', theme.value)
    localStg.setItem('themeMode', mode.value)
    localStg.setItem('themeStyle', style.value)
  }

  const init = () => {
    applyTheme()
  }

  return {
    theme,
    mode,
    style,
    toggleTheme,
    setMode,
    setThemeStyle,
    applyTheme,
    init,
  }
})

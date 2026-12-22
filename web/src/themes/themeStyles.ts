// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2025-2026 lin-snow

/**
 * Theme style registry (one paint-and-atmosphere layer on top of light/sunny/dark).
 *
 * To add your own style:
 *   1. Append its id and metadata + preview palette here.
 *   2. Create `src/themes/theme-styles/<id>.scss` targeting
 *      `:root[data-theme-style='<id>']` and import it in `theme-styles.scss`.
 *   3. Add `themeSetting.styles.<id>.name/description` to every locale.
 * No changes to the store, settings page, or app shell are needed.
 */

export type ThemeMode = 'light' | 'sunny' | 'dark'
export type ThemeStyleId = 'default' | 'christmas' | 'frost'

export type ThemeStylePreview = {
  canvas: string
  surface: string
  muted: string
  ink: string
  accent: string
  accentSoft: string
  secondary: string
  glow: string
}

export type ThemeStyleOption = {
  id: ThemeStyleId
  titleKey: string
  textKey: string
  preview: Record<ThemeMode, ThemeStylePreview>
}

export const DEFAULT_THEME_STYLE = 'default' as const

export const THEME_STYLES = [
  {
    id: 'default',
    titleKey: 'themeSetting.styles.default.name',
    textKey: 'themeSetting.styles.default.description',
    preview: {
      light: {
        canvas: '#f4f1ec',
        surface: '#fffdfa',
        muted: '#ece6de',
        ink: '#49372b',
        accent: '#b84200',
        accentSoft: '#f4e3cd',
        secondary: '#d6a16a',
        glow: '#f5c37d',
      },
      sunny: {
        canvas: '#eeece6',
        surface: '#fffdf9',
        muted: '#e2ded5',
        ink: '#4f4335',
        accent: '#8b7355',
        accentSoft: '#ebe5dd',
        secondary: '#c2aa86',
        glow: '#efd7a6',
      },
      dark: {
        canvas: '#2b2927',
        surface: '#201d1b',
        muted: '#342f2a',
        ink: '#f0e9e0',
        accent: '#e7b063',
        accentSoft: '#493e30',
        secondary: '#a98455',
        glow: '#f0b86b',
      },
    },
  },
  {
    id: 'christmas',
    titleKey: 'themeSetting.styles.christmas.name',
    textKey: 'themeSetting.styles.christmas.description',
    preview: {
      light: {
        canvas: '#eef5ec',
        surface: '#fffdf7',
        muted: '#dfeee2',
        ink: '#21483a',
        accent: '#b4232c',
        accentSoft: '#f7ded8',
        secondary: '#237a59',
        glow: '#f4c16d',
      },
      sunny: {
        canvas: '#eef5ec',
        surface: '#fffdf7',
        muted: '#dfeee2',
        ink: '#21483a',
        accent: '#b4232c',
        accentSoft: '#f7ded8',
        secondary: '#237a59',
        glow: '#f4c16d',
      },
      dark: {
        canvas: '#0e1a16',
        surface: '#15251f',
        muted: '#1d322a',
        ink: '#f7ecd8',
        accent: '#f0c36d',
        accentSoft: '#3d3322',
        secondary: '#d9545e',
        glow: '#ffd78b',
      },
    },
  },
  {
    id: 'frost',
    titleKey: 'themeSetting.styles.frost.name',
    textKey: 'themeSetting.styles.frost.description',
    preview: {
      light: {
        canvas: '#eef5fb',
        surface: '#fcfdff',
        muted: '#deecf7',
        ink: '#203f56',
        accent: '#236c94',
        accentSoft: '#d7eaf7',
        secondary: '#77b9d8',
        glow: '#c8e7f8',
      },
      sunny: {
        canvas: '#eef5fb',
        surface: '#fcfdff',
        muted: '#deecf7',
        ink: '#203f56',
        accent: '#236c94',
        accentSoft: '#d7eaf7',
        secondary: '#77b9d8',
        glow: '#c8e7f8',
      },
      dark: {
        canvas: '#0d1924',
        surface: '#132330',
        muted: '#1b3141',
        ink: '#eaf4fb',
        accent: '#7cc7ee',
        accentSoft: '#1e3c4d',
        secondary: '#5ea9ce',
        glow: '#a8dcf5',
      },
    },
  },
] as const satisfies readonly ThemeStyleOption[]

const THEME_STYLE_IDS = new Set<string>(THEME_STYLES.map((item) => item.id))

export const isThemeStyleId = (value: unknown): value is ThemeStyleId =>
  typeof value === 'string' && THEME_STYLE_IDS.has(value)

export const getThemeStyle = (id: ThemeStyleId): ThemeStyleOption =>
  THEME_STYLES.find((item) => item.id === id) ?? THEME_STYLES[0]

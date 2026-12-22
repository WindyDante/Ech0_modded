<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->
<!-- Copyright (C) 2025-2026 lin-snow -->
<template>
  <PanelCard border-style="solid">
    <div class="theme-setting">
      <header class="theme-setting__header">
        <div class="theme-setting__intro">
          <p class="theme-setting__eyebrow">
            <span class="theme-setting__eyebrow-mark" aria-hidden="true">✦</span>
            {{ t('themeSetting.eyebrow') }}
          </p>
          <h1 class="theme-setting__title">{{ t('themeSetting.title') }}</h1>
          <p class="theme-setting__description">{{ t('themeSetting.description') }}</p>
        </div>
        <span class="theme-setting__current" aria-live="polite">
          <span class="theme-setting__current-dot" aria-hidden="true" />
          {{ currentSummary }}
        </span>
      </header>

      <section class="theme-setting__section" aria-labelledby="theme-mode-heading">
        <div class="theme-setting__section-head">
          <h2 id="theme-mode-heading">{{ t('themeSetting.modeTitle') }}</h2>
          <p>{{ t('themeSetting.modeDescription') }}</p>
        </div>
        <div class="theme-modes" role="group" :aria-label="t('themeSetting.modeTitle')">
          <button
            v-for="item in modeOptions"
            :key="item.id"
            type="button"
            class="theme-mode"
            :class="{ 'theme-mode--active': mode === item.id }"
            :aria-pressed="mode === item.id"
            @click="selectMode(item.id)"
          >
            <span class="theme-mode__icon" aria-hidden="true">
              <component :is="item.icon" />
            </span>
            <span class="theme-mode__label">{{ item.label }}</span>
            <span v-if="mode === item.id" class="theme-mode__check" aria-hidden="true">
              <svg viewBox="0 0 16 16">
                <path
                  d="M3.2 8.4l3.05 3.05L12.9 4.8"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.9"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </span>
          </button>
        </div>
      </section>

      <section class="theme-setting__section" aria-labelledby="theme-style-heading">
        <div class="theme-setting__section-head">
          <h2 id="theme-style-heading">{{ t('themeSetting.styleTitle') }}</h2>
          <p>{{ t('themeSetting.styleDescription') }}</p>
        </div>

        <div class="theme-cards" role="radiogroup" :aria-label="t('themeSetting.galleryLabel')">
          <button
            v-for="item in THEME_STYLES"
            :key="item.id"
            type="button"
            role="radio"
            :aria-checked="themeStyle === item.id"
            class="theme-card"
            :class="[`theme-card--${item.id}`, { 'theme-card--active': themeStyle === item.id }]"
            @click="selectStyle(item)"
          >
            <div
              class="theme-card__art"
              :style="previewStyle(item)"
              :title="t('themeSetting.paletteLabel')"
              aria-hidden="true"
            >
              <div class="theme-card__mock">
                <div class="theme-card__mock-top">
                  <span class="theme-card__mock-dots"><i /><i /><i /></span>
                  <span class="theme-card__mock-pill" />
                </div>
                <div class="theme-card__mock-body">
                  <div class="theme-card__mock-side">
                    <span class="theme-card__mock-logo" />
                    <span class="theme-card__mock-nav theme-card__mock-nav--active" />
                    <span class="theme-card__mock-nav" />
                    <span class="theme-card__mock-nav theme-card__mock-nav--short" />
                    <span class="theme-card__mock-nav" />
                  </div>
                  <div class="theme-card__mock-feed">
                    <span class="theme-card__mock-hello" />
                    <span class="theme-card__mock-sub" />
                    <div class="theme-card__mock-post">
                      <div class="theme-card__mock-post-head">
                        <span class="theme-card__mock-avatar" />
                        <span class="theme-card__mock-lines"><i /><i /></span>
                      </div>
                      <div class="theme-card__mock-photo" />
                      <span class="theme-card__mock-copy" />
                      <span class="theme-card__mock-copy theme-card__mock-copy--short" />
                    </div>
                  </div>
                </div>
              </div>
              <span v-if="themeStyle === item.id" class="theme-card__active-badge">
                <svg viewBox="0 0 16 16">
                  <path
                    d="M3.2 8.4l3.05 3.05L12.9 4.8"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.9"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                {{ t('themeSetting.active') }}
              </span>
            </div>

            <div class="theme-card__meta">
              <div class="theme-card__copy">
                <h3>{{ t(item.titleKey) }}</h3>
                <p>{{ t(item.textKey) }}</p>
              </div>
              <span class="theme-card__radio" aria-hidden="true">
                <svg v-if="themeStyle === item.id" viewBox="0 0 16 16">
                  <path
                    d="M3.2 8.4l3.05 3.05L12.9 4.8"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </span>
            </div>
          </button>
        </div>
      </section>

      <footer class="theme-setting__hint">
        <span class="theme-setting__hint-mark" aria-hidden="true">
          <svg viewBox="0 0 16 16">
            <path
              d="M8 1.5l1.4 4.2L13.5 7 9.4 8.4 8 12.6 6.6 8.4 2.5 7l4.1-1.3z"
              fill="currentColor"
            />
          </svg>
        </span>
        <span>{{ t('themeSetting.choiceHint') }}</span>
      </footer>
    </div>
  </PanelCard>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import PanelCard from '@/layout/PanelCard.vue'
import DarkIcon from '@/components/icons/dark.vue'
import LightIcon from '@/components/icons/light.vue'
import TreeIcon from '@/components/icons/tree.vue'
import { useThemeStore } from '@/stores'
import { theToast } from '@/utils/toast'
import {
  THEME_STYLES,
  getThemeStyle,
  type ThemeMode,
  type ThemeStyleOption,
  type ThemeStylePreview,
} from '@/themes/themeStyles'

const { t } = useI18n()
const themeStore = useThemeStore()
const { mode, style: themeStyle } = storeToRefs(themeStore)
const isSwitching = ref(false)

const modeOptions: Array<{
  id: ThemeMode
  label: string
  icon: typeof LightIcon
}> = [
  { id: 'light', label: String(t('themeSetting.modeLight')), icon: LightIcon },
  { id: 'sunny', label: String(t('themeSetting.modeSunny')), icon: TreeIcon },
  { id: 'dark', label: String(t('themeSetting.modeDark')), icon: DarkIcon },
]

const currentModeLabel = computed(
  () => modeOptions.find((item) => item.id === mode.value)?.label ?? '',
)
const currentSummary = computed(() => {
  const current = getThemeStyle(themeStyle.value)
  return `${String(t(current.titleKey))} · ${currentModeLabel.value}`
})

const previewStyle = (
  item: ThemeStyleOption | (typeof THEME_STYLES)[number],
): Record<string, string> => {
  const preview: ThemeStylePreview = item.preview[mode.value]
  return {
    '--pv-canvas': preview.canvas,
    '--pv-surface': preview.surface,
    '--pv-muted': preview.muted,
    '--pv-ink': preview.ink,
    '--pv-accent': preview.accent,
    '--pv-accent-soft': preview.accentSoft,
    '--pv-secondary': preview.secondary,
    '--pv-glow': preview.glow,
  }
}

const selectMode = async (nextMode: ThemeMode) => {
  if (nextMode === mode.value || isSwitching.value) return
  isSwitching.value = true
  try {
    await themeStore.setMode(nextMode)
  } finally {
    isSwitching.value = false
  }
}

const selectStyle = async (item: (typeof THEME_STYLES)[number]) => {
  if (item.id === themeStyle.value || isSwitching.value) return
  isSwitching.value = true
  try {
    await themeStore.setThemeStyle(item.id)
    if (themeStyle.value === item.id) {
      theToast.success(t('themeSetting.appliedToast', { style: String(t(item.titleKey)) }))
    }
  } finally {
    isSwitching.value = false
  }
}
</script>

<style scoped>
.theme-setting {
  position: relative;
  color: var(--color-text-primary);
}

.theme-setting__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.9rem 1.25rem;
  padding: 0.15rem 0.1rem 1.05rem;
}

.theme-setting__intro {
  min-width: 0;
}

.theme-setting__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.38rem;
  margin: 0 0 0.38rem;
  font-size: 0.69rem;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: 0.14em;
  color: var(--color-accent);
  text-transform: uppercase;
}

.theme-setting__eyebrow-mark {
  font-size: 0.82rem;
  line-height: 1;
}

.theme-setting__title {
  margin: 0;
  font-family: var(--font-family-display);
  font-size: clamp(1.42rem, 2.4vw, 1.72rem);
  font-weight: 700;
  line-height: 1.22;
  letter-spacing: 0.015em;
  color: var(--color-text-primary);
}

.theme-setting__description {
  max-width: 35rem;
  margin: 0.4rem 0 0;
  font-size: 0.86rem;
  line-height: 1.68;
  color: var(--color-text-secondary);
}

.theme-setting__current {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 0.42rem;
  max-width: 100%;
  min-height: 1.95rem;
  padding: 0.25rem 0.72rem;
  margin-top: 0.15rem;
  overflow: hidden;
  font-size: 0.75rem;
  font-weight: 650;
  line-height: 1.35;
  color: var(--color-accent);
  text-overflow: ellipsis;
  white-space: nowrap;
  background: color-mix(in srgb, var(--color-accent-soft) 82%, var(--color-bg-surface));
  border: 1px solid color-mix(in srgb, var(--color-accent) 24%, var(--color-border-subtle));
  border-radius: 9999px;
  box-shadow: var(--shadow-soft);
}

.theme-setting__current-dot {
  flex: none;
  width: 0.42rem;
  height: 0.42rem;
  background: var(--color-accent);
  border-radius: 50%;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-accent) 14%, transparent);
}

.theme-setting__section {
  padding: 1rem 0.1rem 0.15rem;
  margin-top: 0.15rem;
  border-top: 1px solid var(--color-border-subtle);
}

.theme-setting__section + .theme-setting__section {
  margin-top: 0.95rem;
}

.theme-setting__section-head {
  margin-bottom: 0.72rem;
}

.theme-setting__section-head h2 {
  margin: 0;
  font-size: 0.96rem;
  font-weight: 700;
  line-height: 1.4;
  color: var(--color-text-primary);
}

.theme-setting__section-head p {
  margin: 0.2rem 0 0;
  font-size: 0.79rem;
  line-height: 1.6;
  color: var(--color-text-muted);
}

.theme-modes {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.58rem;
}

.theme-mode {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.58rem;
  min-width: 0;
  min-height: 2.95rem;
  padding: 0.45rem 0.65rem;
  color: var(--color-text-secondary);
  text-align: left;
  cursor: pointer;
  background: var(--color-bg-surface);
  border: 1px solid var(--color-border-subtle);
  border-radius: 0.8rem;
  box-shadow: var(--shadow-soft);
  transition:
    color 0.18s ease,
    background-color 0.18s ease,
    border-color 0.18s ease,
    transform 0.18s ease,
    box-shadow 0.18s ease;
}

.theme-mode:hover {
  color: var(--color-text-primary);
  border-color: var(--color-border-strong);
  box-shadow: var(--shadow-md);
  transform: translateY(-1px);
}

.theme-mode:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px var(--color-focus-ring);
}

.theme-mode--active {
  color: var(--color-text-primary);
  background: color-mix(in srgb, var(--color-accent-soft) 62%, var(--color-bg-surface));
  border-color: color-mix(in srgb, var(--color-accent) 42%, var(--color-border-subtle));
  box-shadow:
    0 0 0 1px color-mix(in srgb, var(--color-accent) 22%, transparent),
    var(--shadow-soft);
}

.theme-mode__icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 1.82rem;
  height: 1.82rem;
  color: var(--color-text-muted);
  background: var(--color-bg-muted);
  border-radius: 0.58rem;
  transition:
    color 0.18s ease,
    background-color 0.18s ease;
}

.theme-mode--active .theme-mode__icon {
  color: var(--color-accent);
  background: color-mix(in srgb, var(--color-accent-soft) 70%, var(--color-bg-surface));
}

.theme-mode__icon :deep(svg) {
  width: 1rem;
  height: 1rem;
}

.theme-mode__icon :deep(svg path),
.theme-mode__icon :deep(svg g) {
  fill: currentcolor;
}

.theme-mode__label {
  overflow: hidden;
  font-size: 0.84rem;
  font-weight: 600;
  line-height: 1.3;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.theme-mode__check {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 1.05rem;
  height: 1.05rem;
  margin-left: auto;
  color: var(--dialog-confirm-text-color);
  background: var(--color-accent);
  border-radius: 50%;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--color-accent) 16%, transparent);
}

.theme-mode__check svg {
  width: 0.68rem;
  height: 0.68rem;
}

.theme-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr));
  gap: 0.85rem;
}

.theme-card {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 0;
  overflow: hidden;
  color: var(--color-text-primary);
  text-align: left;
  cursor: pointer;
  background: var(--color-bg-surface);
  border: 1px solid var(--color-border-subtle);
  border-radius: 1.02rem;
  box-shadow: var(--shadow-soft);
  transition:
    transform 0.22s cubic-bezier(0.22, 0.8, 0.32, 1),
    border-color 0.22s ease,
    box-shadow 0.22s ease;
}

.theme-card:hover {
  border-color: var(--color-border-strong);
  box-shadow: var(--shadow-md);
  transform: translateY(-3px);
}

.theme-card:focus-visible {
  outline: none;
  box-shadow:
    0 0 0 3px var(--color-focus-ring),
    var(--shadow-md);
}

.theme-card--active {
  border-color: color-mix(in srgb, var(--color-accent) 62%, var(--color-border-subtle));
  box-shadow:
    0 0 0 1px color-mix(in srgb, var(--color-accent) 44%, transparent),
    0 12px 28px -16px color-mix(in srgb, var(--color-accent) 55%, transparent),
    var(--shadow-soft);
}

.theme-card__art {
  position: relative;
  height: 10rem;
  padding: 0.95rem 0.85rem 0;
  overflow: hidden;
  background: var(--pv-canvas);
  border-bottom: 1px solid color-mix(in srgb, var(--pv-ink) 12%, transparent);
  transition: background-color 0.28s ease;
}

.theme-card__art::before {
  position: absolute;
  inset: -30%;
  pointer-events: none;
  content: '';
  background:
    radial-gradient(circle at 82% 18%, var(--pv-glow) 0, transparent 34%),
    radial-gradient(circle at 8% 92%, var(--pv-accent-soft) 0, transparent 40%);
  opacity: 0.9;
}

.theme-card--christmas .theme-card__art::after,
.theme-card--frost .theme-card__art::after {
  position: absolute;
  inset: 0;
  pointer-events: none;
  content: '';
  background-image:
    radial-gradient(circle, var(--pv-glow) 0 1.35px, transparent 1.9px),
    radial-gradient(circle, var(--pv-accent) 0 1px, transparent 1.55px);
  background-size:
    38px 41px,
    57px 53px;
  background-position:
    9px 7px,
    21px 16px;
  opacity: 0.68;
}

.theme-card__mock {
  position: relative;
  z-index: 1;
  width: 88%;
  height: 9rem;
  margin: 0 auto;
  overflow: hidden;
  background: var(--pv-surface);
  border-radius: 0.8rem 0.8rem 0 0;
  box-shadow:
    0 14px 32px -15px color-mix(in srgb, var(--pv-ink) 58%, transparent),
    0 0 0 1px color-mix(in srgb, var(--pv-ink) 12%, transparent);
  transition: transform 0.28s cubic-bezier(0.22, 0.8, 0.32, 1);
}

.theme-card:hover .theme-card__mock {
  transform: translateY(-2px) scale(1.012);
}

.theme-card__mock-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 1.35rem;
  padding: 0 0.55rem;
  background: color-mix(in srgb, var(--pv-surface) 91%, var(--pv-ink));
  border-bottom: 1px solid color-mix(in srgb, var(--pv-ink) 10%, transparent);
}

.theme-card__mock-dots {
  display: inline-flex;
  gap: 0.2rem;
}

.theme-card__mock-dots i {
  width: 0.29rem;
  height: 0.29rem;
  border-radius: 50%;
}

.theme-card__mock-dots i:nth-child(1) {
  background: var(--pv-accent);
}

.theme-card__mock-dots i:nth-child(2) {
  background: var(--pv-glow);
}

.theme-card__mock-dots i:nth-child(3) {
  background: var(--pv-secondary);
}

.theme-card__mock-pill {
  width: 2.35rem;
  height: 0.34rem;
  background: color-mix(in srgb, var(--pv-ink) 14%, transparent);
  border-radius: 99px;
}

.theme-card__mock-body {
  display: flex;
  height: calc(100% - 1.35rem);
  background: color-mix(in srgb, var(--pv-canvas) 30%, var(--pv-surface));
}

.theme-card__mock-side {
  display: flex;
  flex: none;
  flex-direction: column;
  gap: 0.42rem;
  width: 29%;
  padding: 0.55rem 0.38rem;
  background: color-mix(in srgb, var(--pv-surface) 68%, var(--pv-muted));
  border-right: 1px solid color-mix(in srgb, var(--pv-ink) 9%, transparent);
}

.theme-card__mock-logo {
  width: 0.66rem;
  height: 0.66rem;
  margin: 0 0 0.18rem 0.14rem;
  background: var(--pv-accent);
  border-radius: 0.22rem;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--pv-accent) 14%, transparent);
}

.theme-card__mock-nav {
  width: 82%;
  height: 0.29rem;
  background: color-mix(in srgb, var(--pv-ink) 15%, transparent);
  border-radius: 99px;
}

.theme-card__mock-nav--active {
  width: 100%;
  height: 0.78rem;
  background: var(--pv-accent-soft);
  border-radius: 0.28rem;
  box-shadow: inset 2px 0 0 var(--pv-accent);
}

.theme-card__mock-nav--short {
  width: 58%;
}

.theme-card__mock-feed {
  flex: 1;
  min-width: 0;
  padding: 0.52rem 0.55rem 0;
}

.theme-card__mock-hello,
.theme-card__mock-sub {
  display: block;
  width: 38%;
  height: 0.34rem;
  background: color-mix(in srgb, var(--pv-ink) 78%, transparent);
  border-radius: 99px;
}

.theme-card__mock-sub {
  width: 25%;
  height: 0.23rem;
  margin-top: 0.22rem;
  background: color-mix(in srgb, var(--pv-ink) 30%, transparent);
}

.theme-card__mock-post {
  padding: 0.38rem;
  margin-top: 0.46rem;
  background: var(--pv-surface);
  border: 1px solid color-mix(in srgb, var(--pv-ink) 11%, transparent);
  border-radius: 0.5rem;
  box-shadow: 0 3px 9px -5px color-mix(in srgb, var(--pv-ink) 45%, transparent);
}

.theme-card__mock-post-head {
  display: flex;
  align-items: center;
  gap: 0.28rem;
}

.theme-card__mock-avatar {
  flex: none;
  width: 0.62rem;
  height: 0.62rem;
  background: var(--pv-accent);
  border-radius: 50%;
}

.theme-card__mock-lines {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.16rem;
}

.theme-card__mock-lines i {
  display: block;
  width: 44%;
  height: 0.21rem;
  background: color-mix(in srgb, var(--pv-ink) 55%, transparent);
  border-radius: 99px;
}

.theme-card__mock-lines i + i {
  width: 27%;
  background: color-mix(in srgb, var(--pv-ink) 24%, transparent);
}

.theme-card__mock-photo {
  height: 2.05rem;
  margin: 0.34rem 0;
  background:
    radial-gradient(
      circle at 76% 28%,
      color-mix(in srgb, var(--pv-glow) 82%, transparent) 0,
      transparent 28%
    ),
    linear-gradient(135deg, var(--pv-accent) 0%, var(--pv-secondary) 58%, var(--pv-glow) 125%);
  border-radius: 0.36rem;
}

.theme-card__mock-copy {
  display: block;
  width: 82%;
  height: 0.22rem;
  background: color-mix(in srgb, var(--pv-ink) 24%, transparent);
  border-radius: 99px;
}

.theme-card__mock-copy--short {
  width: 54%;
  margin-top: 0.2rem;
}

.theme-card__active-badge {
  position: absolute;
  top: 0.55rem;
  right: 0.55rem;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 0.24rem;
  height: 1.38rem;
  padding: 0 0.5rem 0 0.38rem;
  font-size: 0.66rem;
  font-weight: 700;
  line-height: 1;
  color: var(--pv-ink);
  background: color-mix(in srgb, var(--pv-surface) 88%, transparent);
  border: 1px solid color-mix(in srgb, var(--pv-accent) 38%, transparent);
  border-radius: 9999px;
  box-shadow: 0 4px 12px -5px color-mix(in srgb, var(--pv-ink) 48%, transparent);
  backdrop-filter: blur(8px);
}

.theme-card__active-badge svg {
  width: 0.68rem;
  height: 0.68rem;
  color: var(--pv-accent);
}

.theme-card__meta {
  display: flex;
  flex: 1;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.6rem;
  padding: 0.8rem 0.88rem 0.9rem;
  background: var(--color-bg-surface);
}

.theme-card__copy {
  min-width: 0;
}

.theme-card__copy h3 {
  margin: 0;
  font-family: var(--font-family-display);
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.35;
  color: var(--color-text-primary);
}

.theme-card__copy p {
  margin: 0.28rem 0 0;
  font-size: 0.76rem;
  line-height: 1.62;
  color: var(--color-text-muted);
}

.theme-card__radio {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 1.35rem;
  height: 1.35rem;
  margin-top: 0.06rem;
  color: var(--dialog-confirm-text-color);
  border: 1.5px solid var(--color-border-strong);
  border-radius: 50%;
  transition:
    background-color 0.18s ease,
    border-color 0.18s ease;
}

.theme-card--active .theme-card__radio {
  background: var(--color-accent);
  border-color: var(--color-accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-accent) 16%, transparent);
}

.theme-card__radio svg {
  width: 0.78rem;
  height: 0.78rem;
}

.theme-setting__hint {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.68rem 0.82rem;
  margin-top: 1.05rem;
  font-size: 0.77rem;
  line-height: 1.55;
  color: var(--color-text-secondary);
  background: color-mix(in srgb, var(--color-accent-soft) 46%, transparent);
  border: 1px solid color-mix(in srgb, var(--color-accent) 14%, var(--color-border-subtle));
  border-radius: 0.8rem;
}

.theme-setting__hint-mark {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 1.22rem;
  height: 1.22rem;
  color: var(--color-accent);
  background: color-mix(in srgb, var(--color-bg-surface) 68%, transparent);
  border-radius: 50%;
}

.theme-setting__hint-mark svg {
  width: 0.72rem;
  height: 0.72rem;
}

@media (width <= 560px) {
  .theme-setting__header {
    flex-direction: column;
    gap: 0.65rem;
  }

  .theme-setting__current {
    margin-top: 0;
  }

  .theme-modes {
    gap: 0.42rem;
  }

  .theme-mode {
    gap: 0.42rem;
    padding: 0.42rem 0.48rem;
  }

  .theme-mode__icon {
    width: 1.62rem;
    height: 1.62rem;
  }

  .theme-mode__label {
    font-size: 0.8rem;
  }

  .theme-mode__check {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .theme-mode,
  .theme-mode__icon,
  .theme-card,
  .theme-card__art,
  .theme-card__mock,
  .theme-card__radio {
    transition: none;
  }

  .theme-mode:hover,
  .theme-card:hover,
  .theme-card:hover .theme-card__mock {
    transform: none;
  }
}
</style>

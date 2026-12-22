<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->
<!-- Copyright (C) 2025-2026 lin-snow -->
<template>
  <section class="home-banner" aria-label="Intro">
    <div class="home-banner__top">
      <p class="home-banner__line">{{ t('homeBio.tagline') }}</p>
      <button
        v-if="isLogin"
        type="button"
        class="home-banner__compose"
        :aria-label="composeLabel"
        aria-haspopup="dialog"
        aria-controls="publish-drawer"
        :aria-expanded="publishOpen ? 'true' : 'false'"
        @click="emit('openPublish')"
      >
        <Publish class="home-banner__compose-icon" aria-hidden="true" />
        <span>{{ composeLabel }}</span>
      </button>
    </div>
    <div class="home-banner__meta">
      <RouterLink
        :to="{ name: 'about' }"
        class="home-banner__powered"
        :aria-label="t('about.linkAriaLabel')"
      >
        Powered by Ech0
      </RouterLink>
      <RouterLink
        :to="{ name: 'about' }"
        class="home-banner__about"
        :aria-label="t('about.linkAriaLabel')"
        :title="t('about.linkAriaLabel')"
      >
        <Exclamation class="home-banner__about-icon" />
      </RouterLink>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'
import { storeToRefs } from 'pinia'
import Exclamation from '@/components/icons/exclamation.vue'
import Publish from '@/components/icons/publish.vue'
import { useEditorStore, useUserStore } from '@/stores'

defineProps<{
  publishOpen?: boolean
}>()

const emit = defineEmits<{
  (event: 'openPublish'): void
}>()

const { t } = useI18n()
const userStore = useUserStore()
const editorStore = useEditorStore()
const { isLogin } = storeToRefs(userStore)
const { isUpdateMode } = storeToRefs(editorStore)
const composeLabel = computed(() =>
  isUpdateMode.value ? t('publishDrawer.continueEdit') : t('homeSidebar.publish'),
)
</script>

<style scoped>
.home-banner {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 0.75rem;
  margin-top: 0.5rem;
  margin-bottom: 0.75rem;
  min-height: 6rem;
  padding: 0.75rem;
  border-radius: var(--radius-xs);
  background: var(--color-bg-surface);
  box-shadow: var(--shadow-soft);
}

.home-banner__top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
}

.home-banner__compose {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 0.34rem;
  height: 2rem;
  padding: 0 0.78rem 0 0.62rem;
  margin-top: -0.12rem;
  font-family: var(--font-family-sans);
  font-size: 0.8125rem;
  font-weight: 600;
  line-height: 1;
  letter-spacing: 0.035em;
  color: var(--dialog-confirm-text-color);
  white-space: nowrap;
  cursor: pointer;
  background: var(--color-accent);
  border: 1px solid color-mix(in srgb, var(--color-accent) 82%, #fff);
  border-radius: 9999px;
  box-shadow: var(--shadow-soft);
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    filter 0.18s ease;
}

.home-banner__compose:hover {
  filter: brightness(1.06);
  box-shadow: var(--shadow-md);
  transform: translateY(-1px);
}

.home-banner__compose:active {
  transform: translateY(0) scale(0.97);
}

.home-banner__compose:focus-visible {
  outline: none;
  box-shadow:
    0 0 0 3px var(--color-focus-ring),
    var(--shadow-soft);
}

.home-banner__compose-icon {
  flex: none;
  width: 0.9rem;
  height: 0.9rem;
}

.home-banner__compose :deep(svg path) {
  fill: currentcolor;
}

.home-banner__meta {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 0.75rem;
}

@media (width <= 420px) {
  .home-banner {
    flex-wrap: wrap;
  }
}

.home-banner__line {
  margin: 0;
  font-family: 'Songti SC', STSong, var(--font-family-display);
  font-weight: 550;
  letter-spacing: 0.01em;
  font-size: 0.9375rem;
  line-height: 1.55;
  color: var(--color-text-secondary);
}

.home-banner__powered {
  margin: 0;
  font-family: var(--font-family-display);
  font-size: 0.75rem;
  font-weight: 600;
  line-height: 1.35;
  color: var(--color-text-secondary);
  text-decoration: none;
  cursor: pointer;
  transition: color 0.15s ease;
}

.home-banner__powered:hover {
  color: var(--color-text-primary);
}

.home-banner__about {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 50%;
  color: var(--color-text-muted);
  text-decoration: none;
  outline: none;
  transition:
    color 0.15s ease,
    transform 0.15s ease;
}

.home-banner__about:hover {
  color: var(--color-accent);
  transform: translateY(-1px);
}

.home-banner__about:focus-visible {
  color: var(--color-accent);
  box-shadow: 0 0 0 2px var(--color-accent-soft);
}

.home-banner__about-icon {
  width: 2.5rem;
  height: 2.5rem;
  font-size: 2.5rem;
}
</style>

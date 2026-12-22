<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->
<!-- Copyright (C) 2025-2026 lin-snow -->
<template>
  <div ref="rootRef" class="gallery-limit" :class="{ 'gallery-limit--open': open }">
    <button
      ref="triggerRef"
      type="button"
      class="gallery-limit__trigger"
      :aria-label="t('homeGallery.limitLabel')"
      :title="t('homeGallery.limitLabel')"
      aria-haspopup="menu"
      :aria-expanded="open"
      @click="open = !open"
      @keydown.escape="handleTriggerEscape"
    >
      <span class="gallery-limit__value">{{
        modelValue === 'all' ? t('homeGallery.limitAllShort') : t('homeGallery.limitTenShort')
      }}</span>
      <span class="gallery-limit__chevron" aria-hidden="true" />
    </button>

    <Transition name="gallery-limit-pop">
      <div
        v-if="open"
        class="gallery-limit__menu"
        role="menu"
        :aria-label="t('homeGallery.limitLabel')"
        @keydown.esc.stop.prevent="closeMenu(true)"
      >
        <button
          type="button"
          role="menuitemradio"
          :aria-checked="modelValue === 'limited'"
          class="gallery-limit__option"
          :class="{ 'gallery-limit__option--selected': modelValue === 'limited' }"
          @click="select('limited')"
        >
          <span class="gallery-limit__mark" aria-hidden="true">10</span>
          <span>{{ t('homeGallery.limitTen') }}</span>
          <svg
            v-if="modelValue === 'limited'"
            class="gallery-limit__check"
            viewBox="0 0 16 16"
            aria-hidden="true"
          >
            <path
              d="M3.2 8.4l3.05 3.05L12.9 4.8"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
        <button
          type="button"
          role="menuitemradio"
          :aria-checked="modelValue === 'all'"
          class="gallery-limit__option"
          :class="{ 'gallery-limit__option--selected': modelValue === 'all' }"
          @click="select('all')"
        >
          <span class="gallery-limit__mark" aria-hidden="true">∞</span>
          <span>{{ t('homeGallery.limitAll') }}</span>
          <svg
            v-if="modelValue === 'all'"
            class="gallery-limit__check"
            viewBox="0 0 16 16"
            aria-hidden="true"
          >
            <path
              d="M3.2 8.4l3.05 3.05L12.9 4.8"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import type { GalleryLimitMode } from '@/utils/gallery'

const props = defineProps<{
  modelValue: GalleryLimitMode
}>()

const emit = defineEmits<{
  (event: 'update:modelValue', value: GalleryLimitMode): void
}>()

const { t } = useI18n()
const rootRef = ref<HTMLElement | null>(null)
const triggerRef = ref<HTMLButtonElement | null>(null)
const open = ref(false)

const closeMenu = (returnFocus = false) => {
  open.value = false
  if (returnFocus) void nextTick(() => triggerRef.value?.focus({ preventScroll: true }))
}

const select = (mode: GalleryLimitMode) => {
  if (props.modelValue !== mode) emit('update:modelValue', mode)
  closeMenu(true)
}

const handleOutsidePointer = (event: PointerEvent) => {
  if (!open.value || !(event.target instanceof Node)) return
  if (!rootRef.value?.contains(event.target)) closeMenu()
}

const handleTriggerEscape = (event: KeyboardEvent) => {
  // Only consume Escape while the menu is open. Once an option has been
  // chosen, Escape on the focused trigger must still reach the gallery drawer.
  if (!open.value) return
  event.preventDefault()
  event.stopPropagation()
  closeMenu(true)
}

onMounted(() => document.addEventListener('pointerdown', handleOutsidePointer, true))
onBeforeUnmount(() => document.removeEventListener('pointerdown', handleOutsidePointer, true))
</script>

<style scoped>
.gallery-limit {
  position: relative;
  display: inline-flex;
  flex: none;
}

.gallery-limit__trigger {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.26rem;
  height: 1.45rem;
  padding: 0 0.44rem 0 0.52rem;
  font-family: var(--font-family-sans);
  font-size: 0.68rem;
  font-weight: 700;
  line-height: 1;
  color: var(--gallery-count-text);
  white-space: nowrap;
  cursor: pointer;
  background: var(--gallery-count-bg);
  border: 1px solid var(--gallery-count-border);
  border-radius: 9999px;
  transition:
    color 0.18s ease,
    background-color 0.18s ease,
    border-color 0.18s ease;
}

.gallery-limit__trigger:hover,
.gallery-limit--open .gallery-limit__trigger {
  color: var(--color-accent);
  background: var(--color-accent-soft);
  border-color: color-mix(in srgb, var(--color-accent) 30%, transparent);
}

.gallery-limit__trigger:focus-visible {
  outline: none;
  box-shadow: 0 0 0 2px var(--color-focus-ring);
}

.gallery-limit__chevron {
  width: 0.32rem;
  height: 0.32rem;
  margin-top: -0.16rem;
  border-right: 1.6px solid currentcolor;
  border-bottom: 1.6px solid currentcolor;
  border-radius: 0.5px;
  transform: rotate(45deg);
  transition:
    transform 0.2s ease,
    margin 0.2s ease;
}

.gallery-limit--open .gallery-limit__chevron {
  margin-top: 0.16rem;
  transform: rotate(225deg);
}

.gallery-limit__menu {
  position: absolute;
  top: calc(100% + 0.42rem);
  right: 0;
  z-index: 40;
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  width: 7.6rem;
  padding: 0.3rem;
  background: var(--color-bg-surface);
  border: 1px solid var(--color-border-subtle);
  border-radius: 0.75rem;
  box-shadow: var(--shadow-md);
  transform-origin: top right;
}

.gallery-limit__option {
  display: flex;
  align-items: center;
  gap: 0.42rem;
  width: 100%;
  padding: 0.38rem 0.42rem;
  font-size: 0.76rem;
  font-weight: 500;
  line-height: 1.25;
  color: var(--color-text-secondary);
  text-align: left;
  white-space: nowrap;
  cursor: pointer;
  background: transparent;
  border: 0;
  border-radius: 0.5rem;
  transition:
    color 0.16s ease,
    background-color 0.16s ease;
}

.gallery-limit__option:hover,
.gallery-limit__option:focus-visible {
  color: var(--color-text-primary);
  background: var(--color-bg-muted);
  outline: none;
}

.gallery-limit__option--selected {
  font-weight: 650;
  color: var(--color-accent);
  background: var(--color-accent-soft);
}

.gallery-limit__option--selected:hover,
.gallery-limit__option--selected:focus-visible {
  color: var(--color-accent);
  background: var(--color-accent-soft);
}

.gallery-limit__mark {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 1.42rem;
  height: 1.3rem;
  font-family: var(--font-family-display);
  font-size: 0.66rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  color: var(--gallery-count-text);
  background: var(--gallery-count-bg);
  border: 1px solid var(--gallery-count-border);
  border-radius: 0.4rem;
}

.gallery-limit__option--selected .gallery-limit__mark {
  color: var(--color-accent);
  background: color-mix(in srgb, var(--color-bg-surface) 46%, transparent);
  border-color: color-mix(in srgb, var(--color-accent) 24%, transparent);
}

.gallery-limit__check {
  flex: none;
  width: 0.78rem;
  height: 0.78rem;
  margin-left: auto;
}

.gallery-limit-pop-enter-active,
.gallery-limit-pop-leave-active {
  transition:
    opacity 0.15s ease,
    transform 0.17s cubic-bezier(0.22, 0.8, 0.32, 1);
}

.gallery-limit-pop-enter-from,
.gallery-limit-pop-leave-to {
  opacity: 0;
  transform: translateY(-4px) scale(0.96);
}

@media (prefers-reduced-motion: reduce) {
  .gallery-limit__trigger,
  .gallery-limit__chevron,
  .gallery-limit-pop-enter-active,
  .gallery-limit-pop-leave-active {
    transition: none;
  }
}
</style>

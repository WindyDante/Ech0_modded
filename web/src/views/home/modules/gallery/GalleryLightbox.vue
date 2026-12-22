<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->
<!-- Copyright (C) 2025-2026 lin-snow -->
<template>
  <Teleport to="body">
    <Transition name="gallery-lightbox">
      <div
        v-if="active"
        class="gallery-lightbox"
        role="dialog"
        aria-modal="true"
        :aria-label="t('homeGallery.dialogLabel')"
        @click.self="emit('close')"
      >
        <div class="gallery-lightbox__panel" @click.stop>
          <button
            ref="closeButton"
            type="button"
            class="gallery-lightbox__close"
            :aria-label="t('homeGallery.close')"
            v-tooltip="t('homeGallery.close')"
            @click="emit('close')"
          >
            <Close class="h-4 w-4" />
          </button>

          <div class="gallery-lightbox__stage">
            <span class="gallery-lightbox__backlight" aria-hidden="true"></span>
            <Transition name="gallery-lightbox-image" mode="out-in">
              <img
                :key="active.id"
                :src="active.url"
                alt=""
                class="gallery-lightbox__image"
                decoding="async"
                draggable="false"
              />
            </Transition>

            <template v-if="images.length > 1">
              <button
                type="button"
                class="gallery-lightbox__nav gallery-lightbox__nav--prev"
                :aria-label="t('homeGallery.previous')"
                v-tooltip="t('homeGallery.previous')"
                @click="step(-1)"
              >
                <Arrow class="h-4 w-4 rotate-180" />
              </button>
              <button
                type="button"
                class="gallery-lightbox__nav gallery-lightbox__nav--next"
                :aria-label="t('homeGallery.next')"
                v-tooltip="t('homeGallery.next')"
                @click="step(1)"
              >
                <Arrow class="h-4 w-4" />
              </button>
            </template>
          </div>

          <aside class="gallery-lightbox__info">
            <div class="gallery-lightbox__eyebrow">
              <span class="gallery-lightbox__lamp" aria-hidden="true" />
              <span>{{ t('homeGallery.title') }}</span>
            </div>

            <div class="gallery-lightbox__meta">
              <time class="gallery-lightbox__time" :datetime="isoTime">{{ timeText }}</time>
              <span class="gallery-lightbox__counter" aria-hidden="true">
                {{ String(activeIndex + 1).padStart(2, '0') }}
                <span>/ {{ String(images.length).padStart(2, '0') }}</span>
              </span>
            </div>

            <div class="gallery-lightbox__caption-wrap">
              <p v-if="caption" class="gallery-lightbox__caption">{{ caption }}</p>
              <p v-else class="gallery-lightbox__caption gallery-lightbox__caption--empty">
                {{ t('homeGallery.imageOnly') }}
              </p>
            </div>

            <button
              type="button"
              class="gallery-lightbox__original"
              @click="emit('original', active)"
            >
              <span>{{ t('homeGallery.viewOriginal') }}</span>
              <span class="gallery-lightbox__original-arrow" aria-hidden="true">→</span>
            </button>
          </aside>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import Arrow from '@/components/icons/arrow.vue'
import Close from '@/components/icons/close.vue'
import { formatDateTime } from '@/utils/other'
import { markdownToPlainCaption } from '@/utils/gallery'

type GalleryImage = App.Api.Ech0.GalleryImage

const props = defineProps<{
  images: GalleryImage[]
  activeIndex: number
}>()

const emit = defineEmits<{
  (event: 'close'): void
  (event: 'update:activeIndex', index: number): void
  (event: 'original', image: GalleryImage): void
}>()

const { t } = useI18n()
const closeButton = ref<HTMLButtonElement | null>(null)

const active = computed<GalleryImage | null>(() => props.images[props.activeIndex] ?? null)
const caption = computed(() => markdownToPlainCaption(active.value?.echo_content ?? ''))
const timeText = computed(() => formatDateTime(active.value?.echo_created_at))
const isoTime = computed(() => {
  const seconds = Number(active.value?.echo_created_at) || 0
  return seconds > 0 ? new Date(seconds * 1000).toISOString() : ''
})

const step = (delta: number) => {
  const total = props.images.length
  if (total < 2) return
  emit('update:activeIndex', (props.activeIndex + delta + total) % total)
}

onMounted(async () => {
  await nextTick()
  closeButton.value?.focus({ preventScroll: true })
})
</script>

<style scoped>
.gallery-lightbox {
  position: fixed;
  inset: 0;
  z-index: 120;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: clamp(0.75rem, 3vw, 2.5rem);
  background: var(--gallery-backdrop-bg);
  backdrop-filter: blur(14px) saturate(1.08);
}

.gallery-lightbox__panel {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(17rem, 0.85fr);
  width: min(100%, 68rem);
  height: min(46rem, calc(100dvh - clamp(1.5rem, 6vw, 5rem)));
  overflow: hidden;
  background: var(--gallery-lightbox-panel-bg);
  border: 1px solid var(--gallery-lightbox-border);
  border-radius: 1.65rem;
  box-shadow: var(--gallery-lightbox-shadow);
}

.gallery-lightbox__close {
  position: absolute;
  top: 0.9rem;
  right: 0.9rem;
  z-index: 4;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  color: var(--gallery-control-text);
  cursor: pointer;
  background: var(--gallery-control-bg);
  border: 1px solid var(--gallery-control-border);
  border-radius: 9999px;
  box-shadow: 0 4px 14px rgb(0 0 0 / 28%);
  backdrop-filter: blur(10px);
  transition:
    color 0.18s ease,
    background-color 0.18s ease,
    border-color 0.18s ease,
    transform 0.18s ease;
}

.gallery-lightbox__close:hover {
  color: var(--gallery-control-text);
  background: var(--gallery-control-hover-bg);
  border-color: var(--gallery-control-hover-border);
  transform: rotate(6deg) scale(1.05);
}

.gallery-lightbox__close:focus-visible,
.gallery-lightbox__nav:focus-visible,
.gallery-lightbox__original:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px var(--gallery-control-focus);
}

.gallery-lightbox__stage {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 0;
  min-height: 0;
  padding: clamp(2.6rem, 4.2vw, 3.75rem);
  overflow: hidden;
  background: var(--gallery-stage-bg);
}

.gallery-lightbox__backlight {
  position: absolute;
  top: 50%;
  left: 50%;
  width: min(72%, 26rem);
  aspect-ratio: 1;
  pointer-events: none;
  background: var(--gallery-backlight);
  transform: translate(-50%, -50%);
  filter: blur(10px);
}

.gallery-lightbox__image {
  position: relative;
  z-index: 1;
  display: block;
  width: auto;
  height: auto;
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  user-select: none;
  border-radius: 0.65rem;
  box-shadow: var(--gallery-photo-shadow);
  animation: gallery-photo-glow 7s ease-in-out infinite;
}

.gallery-lightbox__nav {
  position: absolute;
  top: 50%;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.35rem;
  height: 2.35rem;
  color: var(--gallery-control-text);
  cursor: pointer;
  background: var(--gallery-control-bg);
  border: 1px solid var(--gallery-control-border);
  border-radius: 9999px;
  transform: translateY(-50%);
  backdrop-filter: blur(10px);
  transition:
    background-color 0.18s ease,
    transform 0.18s ease,
    border-color 0.18s ease;
}

.gallery-lightbox__nav--prev {
  left: 0.9rem;
}

.gallery-lightbox__nav--next {
  right: 0.9rem;
}

.gallery-lightbox__nav:hover {
  background: var(--gallery-control-hover-bg);
  border-color: var(--gallery-control-hover-border);
}

.gallery-lightbox__nav--prev:hover {
  transform: translateY(-50%) translateX(-2px);
}

.gallery-lightbox__nav--next:hover {
  transform: translateY(-50%) translateX(2px);
}

.gallery-lightbox__info {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  padding: 2.4rem clamp(1.4rem, 2.4vw, 2.1rem) clamp(1.4rem, 2.4vw, 2rem);
  color: var(--gallery-info-heading);
  background: var(--gallery-info-bg);
}

.gallery-lightbox__eyebrow {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1.15rem;
  font-family: var(--font-family-display);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.22em;
  color: var(--gallery-info-accent);
}

.gallery-lightbox__lamp {
  width: 0.45rem;
  height: 0.45rem;
  background: radial-gradient(circle at 36% 34%, #fff8d8, #f3a74e 58%, #cf6b2e);
  border-radius: 9999px;
  box-shadow: 0 0 10px 2px rgb(243 163 76 / 62%);
}

.gallery-lightbox__meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-bottom: 1.05rem;
  border-bottom: 1px solid var(--gallery-info-border);
}

.gallery-lightbox__time {
  font-size: 0.8rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.02em;
  color: var(--gallery-info-time);
}

.gallery-lightbox__counter {
  font-family: var(--font-family-display);
  font-size: 0.88rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: var(--gallery-info-accent);
}

.gallery-lightbox__counter span {
  font-size: 0.72rem;
  font-weight: 500;
  color: var(--gallery-info-counter-soft);
}

.gallery-lightbox__caption-wrap {
  flex: 1;
  min-height: 0;
  padding: 1.35rem 0.25rem 1.35rem 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: none;
}

.gallery-lightbox__caption-wrap::-webkit-scrollbar {
  display: none;
  width: 0;
  height: 0;
}

.gallery-lightbox__caption {
  margin: 0;
  font-size: 0.96rem;
  line-height: 1.88;
  color: var(--gallery-info-text);
  white-space: pre-line;
  overflow-wrap: anywhere;
}

.gallery-lightbox__caption--empty {
  font-family: var(--font-family-display);
  font-style: italic;
  color: var(--gallery-info-muted);
}

.gallery-lightbox__original {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  width: 100%;
  min-height: 2.85rem;
  padding: 0.65rem 1.1rem;
  font-size: 0.9rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: var(--gallery-button-text);
  cursor: pointer;
  background: var(--gallery-button-bg);
  border: 1px solid var(--gallery-button-border);
  border-radius: 0.9rem;
  box-shadow: var(--gallery-button-shadow);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    filter 0.2s ease;
}

.gallery-lightbox__original:hover {
  filter: brightness(1.07);
  transform: translateY(-1px);
  box-shadow: var(--gallery-button-shadow-hover);
}

.gallery-lightbox__original-arrow {
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  transition: transform 0.2s ease;
}

.gallery-lightbox__original:hover .gallery-lightbox__original-arrow {
  transform: translateX(3px);
}

.gallery-lightbox-enter-active,
.gallery-lightbox-leave-active {
  transition: opacity 0.24s ease;
}

.gallery-lightbox-enter-active .gallery-lightbox__panel,
.gallery-lightbox-leave-active .gallery-lightbox__panel {
  transition:
    transform 0.28s cubic-bezier(0.22, 0.8, 0.32, 1),
    opacity 0.24s ease;
}

.gallery-lightbox-enter-from,
.gallery-lightbox-leave-to {
  opacity: 0;
}

.gallery-lightbox-enter-from .gallery-lightbox__panel,
.gallery-lightbox-leave-to .gallery-lightbox__panel {
  opacity: 0;
  transform: translateY(12px) scale(0.975);
}

.gallery-lightbox-image-enter-active,
.gallery-lightbox-image-leave-active {
  transition:
    opacity 0.16s ease,
    transform 0.16s ease;
}

.gallery-lightbox-image-enter-from {
  opacity: 0;
  transform: scale(0.975);
}

.gallery-lightbox-image-leave-to {
  opacity: 0;
  transform: scale(0.985);
}

@keyframes gallery-photo-glow {
  0%,
  100% {
    box-shadow: var(--gallery-photo-shadow);
  }

  50% {
    box-shadow: var(--gallery-photo-shadow-bright);
  }
}

@media (width <= 860px) {
  .gallery-lightbox {
    padding: 0.75rem;
  }

  .gallery-lightbox__panel {
    display: flex;
    flex-direction: column;
    width: 100%;
    height: auto;
    max-height: calc(100dvh - 1.5rem);
    border-radius: 1.35rem;
  }

  .gallery-lightbox__stage {
    flex: 0 1 auto;
    height: min(55dvh, 29rem);
    min-height: 14rem;
    padding: 0.9rem 2.7rem;
  }

  .gallery-lightbox__nav {
    top: auto;
    bottom: 0.7rem;
    width: 2.1rem;
    height: 2.1rem;
    transform: none;
  }

  .gallery-lightbox__nav--prev {
    left: 0.65rem;
  }

  .gallery-lightbox__nav--next {
    right: 0.65rem;
  }

  .gallery-lightbox__nav--prev:hover,
  .gallery-lightbox__nav--next:hover {
    transform: scale(1.04);
  }

  .gallery-lightbox__close {
    top: 0.65rem;
    right: 0.65rem;
  }

  .gallery-lightbox__info {
    flex: 1 1 auto;
    min-height: 0;
    padding: 1.15rem;
  }

  .gallery-lightbox__eyebrow {
    margin-bottom: 0.6rem;
    font-size: 0.7rem;
  }

  .gallery-lightbox__meta {
    padding-bottom: 0.75rem;
  }

  .gallery-lightbox__caption-wrap {
    flex: 0 1 auto;
    max-height: 18dvh;
    padding: 0.85rem 0.2rem 0.95rem 0;
  }

  .gallery-lightbox__caption {
    font-size: 0.9rem;
    line-height: 1.7;
  }

  .gallery-lightbox__original {
    flex: none;
    min-height: 2.65rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .gallery-lightbox__image {
    animation: none;
  }

  .gallery-lightbox-enter-active,
  .gallery-lightbox-leave-active,
  .gallery-lightbox-enter-active .gallery-lightbox__panel,
  .gallery-lightbox-leave-active .gallery-lightbox__panel,
  .gallery-lightbox-image-enter-active,
  .gallery-lightbox-image-leave-active {
    transition: none;
  }
}
</style>

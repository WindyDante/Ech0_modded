<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->
<!-- Copyright (C) 2025-2026 lin-snow -->
<template>
  <!-- Desktop: a themed backlit photo wall beside the untouched timeline. -->
  <aside
    v-if="images.length > 0"
    class="home-gallery"
    :aria-label="t('homeGallery.title')"
    :aria-busy="isLoading"
  >
    <header class="home-gallery__header">
      <div class="home-gallery__heading">
        <span class="home-gallery__lamp" aria-hidden="true" />
        <h2 class="home-gallery__title">{{ t('homeGallery.title') }}</h2>
      </div>
      <div class="home-gallery__controls">
        <span class="home-gallery__count" aria-hidden="true">{{ countLabel }}</span>
        <GalleryLimitPicker v-model="galleryLimitMode" />
      </div>
    </header>

    <div class="home-gallery__wall">
      <div
        v-for="(column, columnIndex) in desktopColumns"
        :key="columnIndex"
        class="home-gallery__column"
      >
        <button
          v-for="tile in column"
          :key="tile.image.id"
          type="button"
          class="home-gallery__tile"
          :class="`home-gallery__tile--tilt-${tile.index % 4}`"
          :style="{ animationDelay: `${Math.min(tile.index, 16) * 42}ms` }"
          :aria-label="t('homeGallery.openImage', { index: tile.index + 1 })"
          @click="openLightbox(tile.index)"
        >
          <img
            :src="tile.image.url"
            :width="tile.image.width || undefined"
            :height="tile.image.height || undefined"
            alt=""
            class="home-gallery__image"
            loading="lazy"
            decoding="async"
            draggable="false"
          />
        </button>
      </div>
    </div>
  </aside>

  <!-- Compact screens: an edge-docked rail toggle above the back-to-top slot,
       a dismissing scrim, and a right-side slide-out drawer with a swipeable photo ribbon. -->
  <Teleport to="body">
    <Transition name="gallery-rail">
      <button
        v-if="images.length > 0"
        ref="railButton"
        type="button"
        class="home-gallery-rail"
        :class="{ 'home-gallery-rail--open': mobileGalleryOpen }"
        :aria-label="mobileGalleryOpen ? t('homeGallery.closeMobile') : t('homeGallery.openMobile')"
        aria-haspopup="dialog"
        aria-controls="home-gallery-drawer"
        :aria-expanded="mobileGalleryOpen"
        @click="toggleMobileGallery"
      >
        <span class="home-gallery-rail__stack" aria-hidden="true">
          <img
            v-for="(image, index) in images.slice(0, 3)"
            :key="image.id"
            :src="image.url"
            alt=""
            class="home-gallery-rail__thumb"
            :class="`home-gallery-rail__thumb--${index + 1}`"
            loading="lazy"
            decoding="async"
            draggable="false"
          />
        </span>
        <span class="home-gallery-rail__badge" aria-hidden="true">{{ images.length }}</span>
        <span class="home-gallery-rail__chevron" aria-hidden="true" />
        <span class="home-gallery-rail__label" aria-hidden="true">{{
          t('homeGallery.title')
        }}</span>
      </button>
    </Transition>

    <Transition name="gallery-scrim">
      <div
        v-if="mobileGalleryOpen && images.length > 0"
        class="home-gallery-scrim"
        aria-hidden="true"
        @click="closeMobileGallery"
      />
    </Transition>

    <Transition name="gallery-drawer">
      <aside
        v-if="mobileGalleryOpen && images.length > 0"
        id="home-gallery-drawer"
        class="home-gallery-drawer"
        role="dialog"
        aria-modal="true"
        :aria-label="t('homeGallery.title')"
      >
        <header class="home-gallery-drawer__bar">
          <span class="home-gallery-drawer__lamp" aria-hidden="true" />
          <div class="home-gallery-drawer__titles">
            <div class="home-gallery-drawer__title-row">
              <h2 class="home-gallery-drawer__title">{{ t('homeGallery.title') }}</h2>
              <div class="home-gallery-drawer__controls">
                <span class="home-gallery-drawer__count" aria-hidden="true">
                  {{ countLabel }}
                </span>
                <GalleryLimitPicker v-model="galleryLimitMode" />
              </div>
            </div>
            <p class="home-gallery-drawer__hint">
              {{ usesVerticalWall ? t('homeGallery.scrollHint') : t('homeGallery.swipeHint') }}
            </p>
          </div>
        </header>

        <div
          v-if="usesVerticalWall"
          class="home-gallery-drawer__waterfall"
          tabindex="0"
          :aria-label="t('homeGallery.waterfallLabel')"
        >
          <div class="home-gallery-drawer__masonry">
            <button
              v-for="(image, index) in visibleImages"
              :key="image.id"
              type="button"
              class="home-gallery-drawer__fall-card"
              :style="{ animationDelay: `${Math.min(index, 14) * 34}ms` }"
              :aria-label="t('homeGallery.openImage', { index: index + 1 })"
              @click="openLightbox(index)"
            >
              <img
                :src="image.url"
                :width="image.width || undefined"
                :height="image.height || undefined"
                alt=""
                class="home-gallery-drawer__fall-photo"
                loading="lazy"
                decoding="async"
                draggable="false"
              />
            </button>
          </div>
        </div>

        <div
          v-else
          ref="reelRef"
          class="home-gallery-drawer__reel"
          tabindex="0"
          :aria-label="t('homeGallery.reelLabel')"
          @wheel="onReelWheel"
        >
          <div class="home-gallery-drawer__lane">
            <button
              v-for="(image, index) in visibleImages"
              :key="image.id"
              type="button"
              class="home-gallery-drawer__card"
              :style="ribbonCardStyle(image, index)"
              :aria-label="t('homeGallery.openImage', { index: index + 1 })"
              @click="openLightbox(index)"
            >
              <img
                :src="image.url"
                alt=""
                class="home-gallery-drawer__photo"
                loading="lazy"
                decoding="async"
                draggable="false"
              />
            </button>
          </div>
        </div>
      </aside>
    </Transition>
  </Teleport>

  <GalleryLightbox
    v-if="activeIndex !== null"
    :images="visibleImages"
    :active-index="activeIndex"
    @update:active-index="activeIndex = $event"
    @close="closeLightbox"
    @original="goToOriginal"
  />
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { fetchGetGalleryImages } from '@/service/api'
import { useEchoStore, useUserStore } from '@/stores'
import {
  buildGalleryColumns,
  formatGalleryCount,
  GALLERY_LIMIT_COUNT,
  getGalleryAspect,
  isGalleryLimitMode,
  selectGalleryImages,
  type GalleryLimitMode,
} from '@/utils/gallery'
import { localStg } from '@/utils/storage'
import GalleryLightbox from './GalleryLightbox.vue'
import GalleryLimitPicker from './GalleryLimitPicker.vue'

type GalleryImage = App.Api.Ech0.GalleryImage

const GALLERY_LIMIT_STORAGE_KEY = 'home_gallery_limit_mode_v1'
const readGalleryLimitMode = (): GalleryLimitMode => {
  const stored = localStg.getItem<unknown>(GALLERY_LIMIT_STORAGE_KEY)
  return isGalleryLimitMode(stored) ? stored : 'limited'
}

// The ribbon mixes tall portraits, small prints and wide panoramas on a
// horizontal rail, echoing Zen mode's staggered sizes while staying swipeable.
const RIBBON_HEIGHTS_REM = [21, 14.5, 18, 12.5, 20, 15.5, 22, 13.5, 17, 19.5]
const RIBBON_OFFSETS_REM = [-0.55, 0.7, -0.15, 0.95, -0.7, 0.35, -0.4, 0.6, 0.1, 0.8]
const RIBBON_TILTS_DEG = [-1.1, 0.9, -0.55, 1.2, -0.85, 0.65, -0.35, 1.05, -0.75, 0.5]

const { t } = useI18n()
const router = useRouter()
const userStore = useUserStore()
const echoStore = useEchoStore()
const { isLogin } = storeToRefs(userStore)

const images = ref<GalleryImage[]>([])
const isLoading = ref(false)
const hasLoaded = ref(false)
const activeIndex = ref<number | null>(null)
const mobileGalleryOpen = ref(false)
const galleryLimitMode = ref<GalleryLimitMode>(readGalleryLimitMode())
const railButton = ref<HTMLButtonElement | null>(null)
const reelRef = ref<HTMLElement | null>(null)
let requestId = 0
let lastFocused: HTMLElement | null = null

const visibleImages = computed(() => selectGalleryImages(images.value, galleryLimitMode.value))
const countLabel = computed(() =>
  formatGalleryCount(visibleImages.value.length, images.value.length, galleryLimitMode.value),
)
const desktopColumns = computed(() => buildGalleryColumns(visibleImages.value, 2))
// The compact gallery keeps its horizontal photo ribbon for the curated ten.
// Choosing the full library switches to a vertical cascade that can be scrolled
// down with a wheel or a finger once it grows past ten photos.
const usesVerticalWall = computed(
  () => galleryLimitMode.value === 'all' && images.value.length > GALLERY_LIMIT_COUNT,
)

watch(galleryLimitMode, (mode) => localStg.setItem(GALLERY_LIMIT_STORAGE_KEY, mode))

const ribbonCardStyle = (image: GalleryImage, index: number): Record<string, string> => {
  const heightRem = RIBBON_HEIGHTS_REM[index % RIBBON_HEIGHTS_REM.length] as number
  const aspect = getGalleryAspect(image)
  const widthRem = Math.min(18.5, Math.max(10.25, heightRem * aspect))
  return {
    '--ribbon-w': `${widthRem.toFixed(2)}rem`,
    '--ribbon-h': `${heightRem}rem`,
    '--ribbon-offset': `${RIBBON_OFFSETS_REM[index % RIBBON_OFFSETS_REM.length]}rem`,
    '--ribbon-tilt': `${RIBBON_TILTS_DEG[index % RIBBON_TILTS_DEG.length]}deg`,
    animationDelay: `${Math.min(index, 12) * 46}ms`,
  }
}

const loadImages = async () => {
  const currentRequest = ++requestId
  isLoading.value = true
  try {
    const res = await fetchGetGalleryImages()
    if (currentRequest !== requestId) return
    if (res.code === 1 && Array.isArray(res.data)) {
      images.value = res.data.filter((image) => Boolean(image?.id && image?.url))
      hasLoaded.value = true
    }
  } catch (error) {
    if (currentRequest === requestId) {
      console.error('[HomeGallery] failed to load gallery images:', error)
    }
  } finally {
    if (currentRequest === requestId) isLoading.value = false
  }
}

// Visibility depends on the signed-in audience, so never carry one identity's
// gallery across a login/logout boundary. Clear first, then re-fetch.
watch(isLogin, () => {
  requestId += 1
  images.value = []
  hasLoaded.value = false
  activeIndex.value = null
  mobileGalleryOpen.value = false
  void loadImages()
})

// Keep the wall in sync when a timeline action changes the number of Echoes.
watch(
  () => echoStore.total,
  (next, previous) => {
    if (hasLoaded.value && next !== previous) void loadImages()
  },
)

const openLightbox = (index: number) => {
  lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null
  activeIndex.value = index
}

const closeLightbox = () => {
  activeIndex.value = null
  const returnTo = lastFocused
  lastFocused = null
  if (returnTo) void nextTick(() => returnTo.focus({ preventScroll: true }))
}

const toggleMobileGallery = () => {
  mobileGalleryOpen.value = !mobileGalleryOpen.value
}

const closeMobileGallery = () => {
  if (!mobileGalleryOpen.value) return
  mobileGalleryOpen.value = false
  void nextTick(() => railButton.value?.focus({ preventScroll: true }))
}

const onReelWheel = (event: WheelEvent) => {
  const reel = reelRef.value
  if (!reel) return
  // Let trackpads keep native horizontal inertia; map a plain mouse wheel to
  // horizontal travel so the ribbon also works on narrow desktop windows.
  if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
    reel.scrollLeft += event.deltaY
    event.preventDefault()
  }
}

const goToOriginal = (image: GalleryImage) => {
  activeIndex.value = null
  mobileGalleryOpen.value = false
  lastFocused = null
  void router.push({ name: 'echo', params: { echoId: image.echo_id } })
}

const handleKeydown = (event: KeyboardEvent) => {
  if (activeIndex.value !== null) {
    if (event.key === 'Escape') {
      event.preventDefault()
      closeLightbox()
      return
    }
    if (event.key === 'ArrowLeft' && visibleImages.value.length > 1) {
      event.preventDefault()
      activeIndex.value =
        (activeIndex.value - 1 + visibleImages.value.length) % visibleImages.value.length
      return
    }
    if (event.key === 'ArrowRight' && visibleImages.value.length > 1) {
      event.preventDefault()
      activeIndex.value = (activeIndex.value + 1) % visibleImages.value.length
      return
    }
  }
  if (mobileGalleryOpen.value && event.key === 'Escape') {
    event.preventDefault()
    closeMobileGallery()
  }
}

// Lock page scrolling only while an overlay/drawer is visible. The desktop home
// page scrolls inside its own column; on mobile the document itself would scroll.
const overlayVisible = computed(() => activeIndex.value !== null || mobileGalleryOpen.value)
let scrollLocked = false
let previousBodyOverflow = ''
let previousRootOverflow = ''

const syncScrollLock = (locked: boolean) => {
  if (locked === scrollLocked) return
  scrollLocked = locked
  if (locked) {
    previousBodyOverflow = document.body.style.overflow
    previousRootOverflow = document.documentElement.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = previousBodyOverflow
    document.documentElement.style.overflow = previousRootOverflow
  }
}

watch(overlayVisible, syncScrollLock)

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
  void loadImages()
})

onBeforeUnmount(() => {
  requestId += 1
  window.removeEventListener('keydown', handleKeydown)
  syncScrollLock(false)
})
</script>

<style scoped>
/* ───────────────────────── Desktop lightbox wall ───────────────────────── */
.home-gallery {
  position: fixed;
  top: 1.5rem;
  right: calc(50% + 23.5rem);
  bottom: 1.5rem;
  z-index: 24;
  display: none;
  flex-direction: column;
  width: clamp(13rem, 18vw, 17rem);
  padding: 0.95rem 0.78rem 0.75rem;
  overflow: hidden;
  isolation: isolate;
  background: var(--gallery-panel-bg);
  border: 1px solid var(--gallery-panel-border);
  border-radius: 1.8rem;
  box-shadow: var(--gallery-panel-shadow);
  backdrop-filter: blur(18px) saturate(1.12);
  transition:
    background-color 0.3s ease,
    border-color 0.3s ease,
    box-shadow 0.3s ease;
  animation: gallery-panel-in 0.55s cubic-bezier(0.22, 0.8, 0.32, 1) both;
}

.home-gallery::before {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  content: '';
  background: var(--gallery-panel-overlay);
}

@media (width >= 1240px) {
  .home-gallery {
    display: flex;
  }
}

.home-gallery__header {
  position: relative;
  z-index: 5;
  display: flex;
  flex: none;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
  padding: 0.15rem 0.35rem 0.8rem;
}

.home-gallery__heading {
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  gap: 0.5rem;
  min-width: 0;
}

.home-gallery__controls {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 0.3rem;
}

.home-gallery__lamp,
.home-gallery-drawer__lamp {
  flex: none;
  width: 0.5rem;
  height: 0.5rem;
  background: radial-gradient(circle at 35% 32%, #fff9de, #f4b15a 56%, #d37332);
  border-radius: 9999px;
  box-shadow:
    0 0 0 3px rgb(244 173 93 / 18%),
    0 0 12px 3px rgb(247 162 76 / 62%);
  animation: gallery-lamp-breathe 4.2s ease-in-out infinite;
}

.home-gallery__title {
  margin: 0;
  overflow: hidden;
  font-family: var(--font-family-display);
  font-size: 1.08rem;
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: 0.14em;
  color: var(--gallery-heading);
  text-overflow: ellipsis;
  white-space: nowrap;
  transition: color 0.3s ease;
}

.home-gallery__count {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  min-width: 1.75rem;
  height: 1.4rem;
  padding: 0 0.48rem;
  font-family: var(--font-family-sans);
  font-size: 0.68rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: var(--gallery-count-text);
  background: var(--gallery-count-bg);
  border: 1px solid var(--gallery-count-border);
  border-radius: 9999px;
  transition:
    color 0.3s ease,
    background-color 0.3s ease,
    border-color 0.3s ease;
}

.home-gallery__wall {
  display: flex;
  flex: 1;
  gap: 0.66rem;
  align-items: flex-start;
  min-height: 0;
  padding: 0.55rem 0.32rem 0.7rem;
  overflow: hidden auto;
  overscroll-behavior: contain;
  scrollbar-width: none;
  mask-image: linear-gradient(
    to bottom,
    transparent 0,
    #000 0.55rem,
    #000 calc(100% - 0.85rem),
    transparent 100%
  );
}

.home-gallery__wall::-webkit-scrollbar {
  display: none;
  width: 0;
  height: 0;
}

.home-gallery__column {
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 0.72rem;
  min-width: 0;
}

.home-gallery__column:first-child {
  padding-top: 0.85rem;
}

.home-gallery__tile {
  position: relative;
  display: block;
  flex: none;
  width: 100%;
  padding: 4px;
  margin: 0;
  overflow: hidden;
  cursor: zoom-in;
  background: var(--gallery-frame-bg);
  border: 1px solid var(--gallery-frame-border);
  border-radius: 0.78rem;
  box-shadow: var(--gallery-frame-shadow);
  opacity: 1;
  transition:
    transform 0.26s cubic-bezier(0.22, 0.8, 0.32, 1),
    box-shadow 0.26s ease,
    border-color 0.26s ease,
    background 0.3s ease;
  animation: gallery-tile-in 0.5s cubic-bezier(0.22, 0.8, 0.32, 1) backwards;
}

.home-gallery__tile--tilt-0 {
  transform: rotate(-0.55deg);
}

.home-gallery__tile--tilt-1 {
  transform: rotate(0.42deg);
}

.home-gallery__tile--tilt-2 {
  transform: rotate(0.5deg);
}

.home-gallery__tile--tilt-3 {
  transform: rotate(-0.38deg);
}

.home-gallery__tile:hover,
.home-gallery__tile:focus-visible {
  z-index: 2;
  border-color: var(--gallery-frame-border);
  outline: none;
  transform: translateY(-4px) rotate(0deg) scale(1.035);
  box-shadow: var(--gallery-frame-shadow-hover);
}

.home-gallery__tile:focus-visible {
  box-shadow: var(--gallery-frame-shadow-focus);
}

.home-gallery__tile::after {
  position: absolute;
  inset: 4px;
  pointer-events: none;
  content: '';
  border-radius: 0.55rem;
  box-shadow:
    inset 0 0 0 1px var(--gallery-frame-rim),
    inset 0 0 20px var(--gallery-frame-rim-glow);
}

.home-gallery__image {
  display: block;
  width: 100%;
  height: auto;
  pointer-events: none;
  user-select: none;
  border-radius: 0.55rem;
  filter: var(--gallery-image-filter);
  transition: filter 0.26s ease;
}

.home-gallery__tile:hover .home-gallery__image,
.home-gallery__tile:focus-visible .home-gallery__image {
  filter: var(--gallery-image-filter-hover);
}

/* ───────────────── Contracted screens: rail toggle & slide-out drawer ───────────────── */

/* The rail is docked on the right, above the home feed's back-to-top slot:
   back-to-top = bottom 1.5rem + height 2rem; this rail starts at bottom 4.25rem
   leaving a 0.75rem gap so the two controls never overlap. */
.home-gallery-rail {
  position: fixed;
  right: 0;
  bottom: 4.25rem;
  z-index: 96;
  display: none;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  width: 3.55rem;
  min-height: 6.05rem;
  padding: 0.48rem 0.25rem 0.52rem 0.38rem;
  color: var(--gallery-tab-chevron);
  cursor: pointer;
  background: var(--gallery-tab-bg);
  border: 1px solid var(--gallery-tab-border);
  border-right: 0;
  border-radius: 1.15rem 0 0 1.15rem;
  box-shadow: var(--gallery-tab-shadow);
  backdrop-filter: blur(16px) saturate(1.12);
  -webkit-tap-highlight-color: transparent;
  transition:
    transform 0.26s cubic-bezier(0.22, 0.8, 0.32, 1),
    box-shadow 0.26s ease,
    color 0.26s ease;
  animation: gallery-rail-in 0.48s cubic-bezier(0.22, 0.8, 0.32, 1) backwards;
}

@media (width <= 1239.98px) {
  .home-gallery-rail {
    display: flex;
  }
}

.home-gallery-rail:hover {
  transform: translateX(-3px);
  box-shadow: var(--gallery-tab-shadow-hover);
}

.home-gallery-rail:active {
  transform: translateX(-1px) scale(0.97);
}

.home-gallery-rail:focus-visible {
  outline: none;
  box-shadow: var(--gallery-tab-shadow-focus);
}

.home-gallery-rail--open {
  transform: translateX(-1px);
  box-shadow: var(--gallery-tab-shadow-hover);
}

.home-gallery-rail--open:hover {
  transform: translateX(-2px);
}

.home-gallery-rail__stack {
  position: relative;
  flex: none;
  width: 2.2rem;
  height: 1.95rem;
  margin-bottom: 0.28rem;
}

.home-gallery-rail__thumb {
  position: absolute;
  top: 50%;
  left: 50%;
  display: block;
  width: 1.55rem;
  height: 1.72rem;
  object-fit: cover;
  pointer-events: none;
  background: var(--gallery-polaroid-bg);
  border: 2px solid var(--gallery-polaroid-border);
  border-radius: 0.4rem;
  box-shadow: var(--gallery-polaroid-shadow);
  transition: transform 0.3s cubic-bezier(0.22, 0.8, 0.32, 1);
}

.home-gallery-rail__thumb--1 {
  z-index: 3;
  width: 1.86rem;
  height: 1.95rem;
  transform: translate(-50%, -50%) rotate(-3deg);
}

.home-gallery-rail__thumb--2 {
  z-index: 2;
  transform: translate(-88%, -43%) rotate(-13deg);
}

.home-gallery-rail__thumb--3 {
  z-index: 1;
  transform: translate(12%, -43%) rotate(12deg);
}

.home-gallery-rail:hover .home-gallery-rail__thumb--1,
.home-gallery-rail--open .home-gallery-rail__thumb--1 {
  transform: translate(-50%, -55%) rotate(1deg) scale(1.04);
}

.home-gallery-rail:hover .home-gallery-rail__thumb--2 {
  transform: translate(-94%, -41%) rotate(-16deg);
}

.home-gallery-rail:hover .home-gallery-rail__thumb--3 {
  transform: translate(16%, -41%) rotate(15deg);
}

.home-gallery-rail__badge {
  position: absolute;
  top: 0.3rem;
  right: 0.2rem;
  z-index: 4;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 1.15rem;
  height: 1.15rem;
  padding: 0 0.24rem;
  font-family: var(--font-family-sans);
  font-size: 0.61rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  color: var(--gallery-tab-badge-text);
  background: var(--gallery-tab-badge-bg);
  border: 1.5px solid var(--gallery-tab-badge-border);
  border-radius: 9999px;
  box-shadow: var(--gallery-tab-badge-shadow);
}

.home-gallery-rail__chevron {
  flex: none;
  width: 0.42rem;
  height: 0.42rem;
  margin: 0.05rem 0 0.32rem;
  border-bottom: 1.75px solid currentcolor;
  border-left: 1.75px solid currentcolor;
  border-radius: 1px;
  transform: rotate(45deg);
  transition: transform 0.3s cubic-bezier(0.22, 0.8, 0.32, 1);
}

.home-gallery-rail--open .home-gallery-rail__chevron {
  margin-right: 0.12rem;
  transform: rotate(-135deg);
}

.home-gallery-rail__label {
  font-family: var(--font-family-display);
  font-size: 0.68rem;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.16em;
  color: currentcolor;
  opacity: 0.9;
  writing-mode: vertical-rl;
}

.home-gallery-scrim {
  position: fixed;
  inset: 0;
  z-index: 88;
  background: var(--gallery-scrim);
  backdrop-filter: blur(3px) saturate(0.92);
}

.home-gallery-drawer {
  position: fixed;
  top: max(0.72rem, env(safe-area-inset-top));
  right: 0;
  bottom: calc(4.25rem + 0.8rem);
  z-index: 90;
  display: flex;
  flex-direction: column;
  width: min(84vw, 22rem);
  overflow: hidden;
  color: var(--gallery-drawer-text);
  isolation: isolate;
  background: var(--gallery-drawer-bg);
  border: 1px solid var(--gallery-drawer-border);
  border-right: 0;
  border-radius: 1.65rem 0 0 1.65rem;
  box-shadow: var(--gallery-drawer-shadow);
}

.home-gallery-drawer::before {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  content: '';
  background-image: radial-gradient(var(--gallery-drawer-pattern) 0.6px, transparent 0.6px);
  background-size: 7px 7px;
  mask-image: linear-gradient(to bottom, #000, transparent 58%);
}

.home-gallery-drawer__bar {
  position: relative;
  z-index: 2;
  display: flex;
  flex: none;
  align-items: flex-start;
  gap: 0.65rem;
  padding: 1.05rem 1.05rem 0.55rem 1.2rem;
}

.home-gallery-drawer__lamp {
  width: 0.56rem;
  height: 0.56rem;
  margin-top: 0.38rem;
  box-shadow:
    0 0 0 4px rgb(244 173 93 / 18%),
    0 0 14px 3px rgb(246 160 75 / 58%);
  animation: none;
}

.home-gallery-drawer__titles {
  flex: 1 1 auto;
  min-width: 0;
}

.home-gallery-drawer__title-row {
  display: flex;
  align-items: center;
  gap: 0.55rem;
}

.home-gallery-drawer__title {
  margin: 0;
  font-family: var(--font-family-display);
  font-size: 1.42rem;
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: 0.13em;
  color: var(--gallery-drawer-text);
}

.home-gallery-drawer__controls {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 0.3rem;
}

.home-gallery-drawer__count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 1.65rem;
  height: 1.3rem;
  padding: 0 0.42rem;
  font-family: var(--font-family-sans);
  font-size: 0.68rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: var(--gallery-drawer-count-text);
  background: var(--gallery-drawer-count-bg);
  border: 1px solid var(--gallery-drawer-count-border);
  border-radius: 9999px;
  backdrop-filter: blur(8px);
}

.home-gallery-drawer__hint {
  display: flex;
  align-items: center;
  gap: 0.42rem;
  margin: 0.4rem 0 0;
  overflow: hidden;
  font-size: 0.73rem;
  line-height: 1.4;
  letter-spacing: 0.035em;
  color: var(--gallery-drawer-muted);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.home-gallery-drawer__hint::before {
  flex: none;
  width: 0.95rem;
  height: 1px;
  content: '';
  background: linear-gradient(90deg, var(--gallery-drawer-muted), transparent);
  opacity: 0.72;
}

.home-gallery-drawer__waterfall {
  position: relative;
  z-index: 1;
  flex: 1;
  min-height: 0;
  overflow: hidden auto;
  overscroll-behavior-y: contain;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
  touch-action: pan-y;
}

.home-gallery-drawer__waterfall:focus-visible {
  outline: none;
  box-shadow: inset 0 0 0 2px var(--gallery-drawer-count-border);
}

.home-gallery-drawer__waterfall::-webkit-scrollbar {
  display: none;
  width: 0;
  height: 0;
}

.home-gallery-drawer__masonry {
  width: 100%;
  padding: 0.35rem 0.9rem calc(1.7rem + env(safe-area-inset-bottom)) 1rem;
  column-count: 2;
  column-gap: 0.68rem;
}

.home-gallery-drawer__fall-card {
  position: relative;
  display: inline-block;
  width: 100%;
  padding: 3px;
  margin: 0 0 0.72rem;
  overflow: hidden;
  vertical-align: top;
  cursor: zoom-in;
  background: var(--gallery-frame-bg);
  border: 1px solid var(--gallery-frame-border);
  border-radius: 0.95rem;
  box-shadow: var(--gallery-frame-shadow);
  opacity: 1;
  break-inside: avoid;
  -webkit-column-break-inside: avoid;
  -webkit-tap-highlight-color: transparent;
  animation: gallery-fall-in 0.52s cubic-bezier(0.22, 0.8, 0.32, 1) backwards;
  transition:
    transform 0.24s cubic-bezier(0.22, 0.8, 0.32, 1),
    box-shadow 0.24s ease;
}

.home-gallery-drawer__fall-card:hover,
.home-gallery-drawer__fall-card:focus-visible {
  z-index: 2;
  outline: none;
  box-shadow: var(--gallery-frame-shadow-hover);
  transform: translateY(-2px);
}

.home-gallery-drawer__fall-card:focus-visible {
  box-shadow: var(--gallery-frame-shadow-focus);
}

.home-gallery-drawer__fall-card:active {
  box-shadow: var(--gallery-frame-shadow-hover);
  transform: scale(0.972);
}

.home-gallery-drawer__fall-card::after {
  position: absolute;
  inset: 3px;
  pointer-events: none;
  content: '';
  border-radius: calc(0.95rem - 3px);
  box-shadow:
    inset 0 0 0 1px var(--gallery-frame-rim),
    inset 0 0 22px var(--gallery-frame-rim-glow);
}

.home-gallery-drawer__fall-photo {
  display: block;
  width: 100%;
  height: auto;
  pointer-events: none;
  user-select: none;
  border-radius: calc(0.95rem - 3px);
  filter: var(--gallery-image-filter);
  transition:
    filter 0.24s ease,
    transform 0.45s cubic-bezier(0.22, 0.8, 0.32, 1);
}

.home-gallery-drawer__fall-card:hover .home-gallery-drawer__fall-photo,
.home-gallery-drawer__fall-card:focus-visible .home-gallery-drawer__fall-photo {
  filter: var(--gallery-image-filter-hover);
  transform: scale(1.022);
}

.home-gallery-drawer__reel {
  position: relative;
  z-index: 1;
  flex: 1;
  min-height: 0;
  overflow: auto hidden;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
  scroll-snap-type: x proximity;
  scroll-padding-inline: 1.1rem;
  -webkit-overflow-scrolling: touch;
  touch-action: pan-x;
}

.home-gallery-drawer__reel:focus-visible {
  outline: none;
  box-shadow: inset 0 0 0 2px var(--gallery-drawer-count-border);
}

.home-gallery-drawer__reel::-webkit-scrollbar {
  display: none;
  width: 0;
  height: 0;
}

.home-gallery-drawer__lane {
  display: flex;
  align-items: center;
  gap: 0.95rem;
  width: max-content;
  height: 100%;
  padding: 0 1.65rem 0 1.1rem;
}

.home-gallery-drawer__card {
  position: relative;
  flex: none;
  width: var(--ribbon-w, 14rem);
  height: var(--ribbon-h, 18rem);
  max-width: calc(84vw - 3.2rem);
  max-height: calc(100% - 2.7rem);
  padding: 4px;
  margin: 0;
  overflow: hidden;
  cursor: zoom-in;
  background: var(--gallery-frame-bg);
  border: 1px solid var(--gallery-frame-border);
  border-radius: 1.04rem;
  box-shadow: var(--gallery-frame-shadow);
  opacity: 1;
  scroll-snap-align: center;
  transform: translateY(var(--ribbon-offset, 0)) rotate(var(--ribbon-tilt, 0deg));
  -webkit-tap-highlight-color: transparent;
  animation: gallery-card-arrive 0.56s cubic-bezier(0.22, 0.8, 0.32, 1) backwards;
  transition:
    transform 0.27s cubic-bezier(0.22, 0.8, 0.32, 1),
    box-shadow 0.27s ease,
    border-color 0.27s ease;
}

.home-gallery-drawer__card:hover,
.home-gallery-drawer__card:focus-visible {
  z-index: 2;
  outline: none;
  box-shadow: var(--gallery-frame-shadow-hover);
  transform: translateY(calc(var(--ribbon-offset, 0rem) - 0.22rem)) rotate(0deg) scale(1.022);
}

.home-gallery-drawer__card:focus-visible {
  box-shadow: var(--gallery-frame-shadow-focus);
}

.home-gallery-drawer__card:active {
  transform: translateY(var(--ribbon-offset, 0)) scale(0.972);
  box-shadow: var(--gallery-frame-shadow-hover);
}

.home-gallery-drawer__card::after {
  position: absolute;
  inset: 4px;
  pointer-events: none;
  content: '';
  border-radius: calc(1.04rem - 4px);
  box-shadow:
    inset 0 0 0 1px var(--gallery-frame-rim),
    inset 0 0 24px var(--gallery-frame-rim-glow);
}

.home-gallery-drawer__photo {
  display: block;
  width: 100%;
  height: 100%;
  pointer-events: none;
  user-select: none;
  object-fit: cover;
  border-radius: calc(1.04rem - 4px);
  filter: var(--gallery-image-filter);
  transition:
    filter 0.27s ease,
    transform 0.5s cubic-bezier(0.22, 0.8, 0.32, 1);
}

.home-gallery-drawer__card:hover .home-gallery-drawer__photo,
.home-gallery-drawer__card:focus-visible .home-gallery-drawer__photo {
  filter: var(--gallery-image-filter-hover);
  transform: scale(1.025);
}

.gallery-rail-enter-active,
.gallery-rail-leave-active {
  transition:
    opacity 0.26s ease,
    transform 0.3s cubic-bezier(0.22, 0.8, 0.32, 1);
}

.gallery-rail-enter-from,
.gallery-rail-leave-to {
  opacity: 0;
  transform: translateX(1.25rem);
}

.gallery-scrim-enter-active,
.gallery-scrim-leave-active {
  transition: opacity 0.28s ease;
}

.gallery-scrim-enter-from,
.gallery-scrim-leave-to {
  opacity: 0;
}

.gallery-drawer-enter-active,
.gallery-drawer-leave-active {
  transition:
    transform 0.38s cubic-bezier(0.22, 0.8, 0.32, 1),
    opacity 0.28s ease;
}

.gallery-drawer-enter-from,
.gallery-drawer-leave-to {
  opacity: 0.4;
  transform: translateX(104%);
}

@keyframes gallery-panel-in {
  from {
    opacity: 0;
    transform: translateX(-12px) scale(0.975);
  }

  to {
    opacity: 1;
    transform: translateX(0) scale(1);
  }
}

@keyframes gallery-tile-in {
  from {
    opacity: 0;
    filter: brightness(0.82);
  }

  to {
    opacity: 1;
    filter: brightness(1);
  }
}

@keyframes gallery-lamp-breathe {
  0%,
  100% {
    box-shadow:
      0 0 0 3px rgb(244 173 93 / 18%),
      0 0 10px 2px rgb(247 162 76 / 52%);
  }

  50% {
    box-shadow:
      0 0 0 4px rgb(244 173 93 / 24%),
      0 0 16px 4px rgb(247 162 76 / 72%);
  }
}

@keyframes gallery-rail-in {
  from {
    opacity: 0;
    transform: translateX(1.35rem);
  }

  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes gallery-card-arrive {
  from {
    opacity: 0;
    scale: 0.9;
    filter: brightness(0.76);
  }

  to {
    opacity: 1;
    scale: 1;
    filter: brightness(1);
  }
}

@keyframes gallery-fall-in {
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.96);
  }

  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .home-gallery,
  .home-gallery__lamp,
  .home-gallery-drawer__lamp,
  .home-gallery__tile,
  .home-gallery-rail,
  .home-gallery-drawer__card,
  .home-gallery-drawer__fall-card {
    animation: none;
  }

  .home-gallery,
  .home-gallery__title,
  .home-gallery__count,
  .home-gallery__tile,
  .home-gallery__image,
  .home-gallery-rail,
  .home-gallery-rail__thumb,
  .home-gallery-rail__chevron,
  .home-gallery-drawer__card,
  .home-gallery-drawer__photo,
  .home-gallery-drawer__fall-card,
  .home-gallery-drawer__fall-photo,
  .gallery-rail-enter-active,
  .gallery-rail-leave-active,
  .gallery-scrim-enter-active,
  .gallery-scrim-leave-active,
  .gallery-drawer-enter-active,
  .gallery-drawer-leave-active {
    transition: none;
  }
}
</style>

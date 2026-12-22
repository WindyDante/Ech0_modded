<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->
<!-- Copyright (C) 2025-2026 lin-snow -->
<template>
  <div
    v-if="isActive"
    ref="rootRef"
    class="atmosphere"
    :class="[`atmosphere--${themeStyle}`, `atmosphere--${mode}`]"
    aria-hidden="true"
  >
    <template v-if="themeStyle === 'christmas'">
      <div class="atmosphere__warm atmosphere__warm--left" />
      <div class="atmosphere__warm atmosphere__warm--right" />

      <!-- One shared paint box for both evergreen trees. -->
      <svg class="atmosphere__defs" width="0" height="0" focusable="false">
        <defs>
          <linearGradient id="atmoPineTop" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#3ab58c" />
            <stop offset="100%" stop-color="#19775c" />
          </linearGradient>
          <linearGradient id="atmoPineMid" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#2a9c7a" />
            <stop offset="100%" stop-color="#105e49" />
          </linearGradient>
          <linearGradient id="atmoPineLow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#21866b" />
            <stop offset="100%" stop-color="#0b4a3a" />
          </linearGradient>
          <linearGradient id="atmoTrunk" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#7d4d30" />
            <stop offset="55%" stop-color="#5d3822" />
            <stop offset="100%" stop-color="#3d2416" />
          </linearGradient>
          <radialGradient id="atmoOrnRed" cx="32%" cy="27%" r="76%">
            <stop offset="0%" stop-color="#ffd0d4" />
            <stop offset="24%" stop-color="#f56b77" />
            <stop offset="68%" stop-color="#d53143" />
            <stop offset="100%" stop-color="#8d1828" />
          </radialGradient>
          <radialGradient id="atmoOrnGold" cx="32%" cy="27%" r="76%">
            <stop offset="0%" stop-color="#fffbe0" />
            <stop offset="25%" stop-color="#ffe28e" />
            <stop offset="68%" stop-color="#eeb649" />
            <stop offset="100%" stop-color="#ad6f1e" />
          </radialGradient>
          <radialGradient id="atmoOrnBlue" cx="32%" cy="27%" r="76%">
            <stop offset="0%" stop-color="#eefaff" />
            <stop offset="26%" stop-color="#9bdcff" />
            <stop offset="68%" stop-color="#4e9dd4" />
            <stop offset="100%" stop-color="#215b92" />
          </radialGradient>
          <radialGradient id="atmoOrnRose" cx="32%" cy="27%" r="76%">
            <stop offset="0%" stop-color="#ffe8ef" />
            <stop offset="26%" stop-color="#ffaec4" />
            <stop offset="70%" stop-color="#df668b" />
            <stop offset="100%" stop-color="#963452" />
          </radialGradient>
          <linearGradient id="atmoStarGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fffbd0" />
            <stop offset="45%" stop-color="#ffd665" />
            <stop offset="100%" stop-color="#e79a2a" />
          </linearGradient>
        </defs>
      </svg>

      <svg
        v-for="tree in christmasTrees"
        :key="tree.id"
        class="atmosphere__tree"
        :class="`atmosphere__tree--${tree.id}`"
        viewBox="0 0 220 360"
        fill="none"
      >
        <ellipse cx="110" cy="345" rx="101" ry="13" fill="#f1fbff" opacity="0.52" />
        <rect x="97" y="298" width="26" height="54" rx="7" fill="url(#atmoTrunk)" />

        <!-- Lowest boughs, then middle and crown, each with a soft snow-kissed edge. -->
        <path
          d="M110 168C94 218 53 283 8 335C49 327 83 329 110 343C137 329 171 327 212 335C167 283 126 218 110 168Z"
          fill="url(#atmoPineLow)"
        />
        <path
          d="M16 332C50 325 83 328 110 341C137 328 170 325 204 332"
          stroke="#dcf7ee"
          stroke-width="2"
          stroke-linecap="round"
          opacity="0.4"
        />
        <path
          d="M110 193C105 238 86 283 54 319M110 193C115 238 134 283 166 319"
          stroke="#7ad0b3"
          stroke-width="1.6"
          stroke-linecap="round"
          opacity="0.28"
        />

        <path
          d="M110 95C97 140 66 191 29 238C60 230 87 233 110 247C133 233 160 230 191 238C154 191 123 140 110 95Z"
          fill="url(#atmoPineMid)"
        />
        <path
          d="M37 235C63 229 87 232 110 245C133 232 157 229 183 235"
          stroke="#d9f8ed"
          stroke-width="1.8"
          stroke-linecap="round"
          opacity="0.36"
        />
        <path
          d="M110 119C106 152 90 187 65 216M110 119C114 152 130 187 155 216"
          stroke="#74ceb0"
          stroke-width="1.4"
          stroke-linecap="round"
          opacity="0.26"
        />

        <path
          d="M110 24C100 61 78 96 52 130C70 125 88 127 110 139C132 127 150 125 168 130C142 96 120 61 110 24Z"
          fill="url(#atmoPineTop)"
        />
        <path
          d="M59 127C75 124 91 126 110 137C129 126 145 124 161 127"
          stroke="#dffaf1"
          stroke-width="1.5"
          stroke-linecap="round"
          opacity="0.36"
        />

        <!-- Gold bead garland looping over each tier. -->
        <path class="atmosphere__garland" d="M62 119Q84 137 110 128T158 120" pathLength="100" />
        <path class="atmosphere__garland" d="M42 222Q75 245 110 232T180 222" pathLength="100" />
        <path class="atmosphere__garland" d="M24 314Q65 339 110 328T198 315" pathLength="100" />

        <!-- Little fairy lights threaded along the garlands. -->
        <circle
          v-for="(light, index) in christmasLights"
          :key="`light-${index}`"
          class="atmosphere__light"
          :class="`atmosphere__light--${light.color}`"
          :cx="light.x"
          :cy="light.y"
          r="2.25"
          :style="{
            '--twinkle-dur': light.dur,
            '--ignite-delay': `${(0.48 + (christmasLights.length - 1 - index) * 0.037 + (tree.id === 'right' ? 0.2 : 0)).toFixed(2)}s`,
          }"
        />

        <!-- Hanging baubles: each swings gently around the point where its thread starts. -->
        <g
          v-for="ornament in christmasOrnaments"
          :key="ornament.id"
          class="atmosphere__ornament"
          :style="{
            '--pivot-x': `${ornament.x}px`,
            '--pivot-y': `${ornament.anchor}px`,
            '--swing-dur': ornament.dur,
            '--swing-delay': ornament.delay,
          }"
        >
          <line
            :x1="ornament.x"
            :y1="ornament.anchor"
            :x2="ornament.x"
            :y2="ornament.y - ornament.r"
            stroke="#ffe4a1"
            stroke-width="1.15"
            opacity="0.78"
          />
          <circle
            :cx="ornament.x"
            :cy="ornament.y"
            :r="ornament.r"
            :fill="`url(#atmoOrn${ornament.kind})`"
          />
          <rect
            :x="ornament.x - 2.1"
            :y="ornament.y - ornament.r - 1.2"
            width="4.2"
            height="2.7"
            rx="0.9"
            fill="#f8d987"
          />
          <circle
            :cx="ornament.x - ornament.r * 0.34"
            :cy="ornament.y - ornament.r * 0.3"
            :r="ornament.r * 0.23"
            fill="#fff"
            opacity="0.58"
          />
        </g>

        <!-- Tree-topper star. -->
        <path
          class="atmosphere__star"
          d="M110 0L115.1 11.2L127.5 12.6L118.2 21L121 33L110 26.8L99 33L101.8 21L92.5 12.6L104.9 11.2Z"
          fill="url(#atmoStarGold)"
        />
      </svg>
    </template>

    <template v-else>
      <div class="atmosphere__aurora" />
      <div class="atmosphere__frost-edge" />
      <FrostCorners />
      <div class="atmosphere__drift" />
    </template>

    <!-- Real falling particles: soft snow dots plus drawn six-armed crystals. -->
    <div class="atmosphere__snow">
      <span
        v-for="dot in activeDots"
        :key="`dot-${dot.id}`"
        class="atmosphere__flake"
        :class="`atmosphere__flake--${dot.tone}`"
        :style="dot.style"
      />
      <svg
        v-for="crystal in activeCrystals"
        :key="`crystal-${crystal.id}`"
        class="atmosphere__crystal"
        viewBox="-18 -18 36 36"
        :style="crystal.style"
        focusable="false"
      >
        <g fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round">
          <g v-for="arm in 6" :key="arm" :transform="`rotate(${(arm - 1) * 60})`">
            <line x1="0" y1="0" x2="0" y2="-14.5" />
            <path d="M0 -11.2L-3.2 -8.4M0 -11.2L3.2 -8.4M0 -6.8L-2.2 -4.5M0 -6.8L2.2 -4.5" />
          </g>
        </g>
        <circle r="1.7" fill="currentColor" />
      </svg>
    </div>

    <!-- Desktop-only surprise: Santa and one reindeer streak across mid-screen. -->
    <SantaSleigh v-if="themeStyle === 'christmas'" class="atmosphere__sleigh" />
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useThemeStore } from '@/stores'
import FrostCorners from './FrostCorners.vue'
import SantaSleigh from './SantaSleigh.vue'

type FlakeTone = 'a' | 'b' | 'c'
type SnowDot = { id: number; tone: FlakeTone; style: Record<string, string> }
type SnowCrystal = { id: number; tone: string; style: Record<string, string> }

const themeStore = useThemeStore()
const { style: themeStyle, mode } = storeToRefs(themeStore)
const isActive = computed(() => themeStyle.value === 'christmas' || themeStyle.value === 'frost')
const rootRef = ref<HTMLElement | null>(null)

// ── Gentle pointer breeze ───────────────────────────────────────────────────
// Mouse movement feeds a tiny, capped target; a single rAF eases toward it and
// stops itself at rest. Snow, crystals, tree lean and ornaments all read the
// resulting CSS variables, so Vue never re-renders while the pointer moves.
let breezeFrame = 0
let breeze = 0
let breezeTarget = 0
let lastPointerX: number | null = null

const paintBreeze = () => {
  const root = rootRef.value
  if (!root) return
  root.style.setProperty('--wind-px', `${breeze.toFixed(2)}px`)
  root.style.setProperty('--wind-crystal', `${(breeze * 1.48).toFixed(2)}px`)
  root.style.setProperty('--wind-tilt', `${(breeze * 0.027).toFixed(3)}deg`)
  root.style.setProperty('--wind-swing', `${(breeze * 0.095).toFixed(3)}deg`)
}

const stopBreeze = () => {
  if (breezeFrame) cancelAnimationFrame(breezeFrame)
  breezeFrame = 0
  breeze = 0
  breezeTarget = 0
  lastPointerX = null
}

const stepBreeze = () => {
  breezeTarget *= 0.935
  breeze += (breezeTarget - breeze) * 0.13
  if (Math.abs(breeze) < 0.025 && Math.abs(breezeTarget) < 0.035) {
    breeze = 0
    breezeFrame = 0
    paintBreeze()
    return
  }
  paintBreeze()
  breezeFrame = requestAnimationFrame(stepBreeze)
}

const handlePointerMove = (event: PointerEvent) => {
  if (!isActive.value || event.pointerType === 'touch') return
  const reduced =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) {
    if (breezeFrame || breeze) {
      stopBreeze()
      paintBreeze()
    }
    return
  }
  if (lastPointerX === null) {
    lastPointerX = event.clientX
    return
  }
  const dx = event.clientX - lastPointerX
  lastPointerX = event.clientX
  if (Math.abs(dx) < 0.15) return
  breezeTarget = Math.max(-22, Math.min(22, breezeTarget * 0.72 + dx * 1.08))
  if (!breezeFrame) breezeFrame = requestAnimationFrame(stepBreeze)
}

const releasePointer = () => {
  lastPointerX = null
  breezeTarget = 0
  if (!breezeFrame && breeze) breezeFrame = requestAnimationFrame(stepBreeze)
}

watch(isActive, (active) => {
  if (active) return
  stopBreeze()
})

onMounted(() => {
  window.addEventListener('pointermove', handlePointerMove, { passive: true })
  window.addEventListener('pointercancel', releasePointer, { passive: true })
  window.addEventListener('blur', releasePointer)
})

onBeforeUnmount(() => {
  stopBreeze()
  window.removeEventListener('pointermove', handlePointerMove)
  window.removeEventListener('pointercancel', releasePointer)
  window.removeEventListener('blur', releasePointer)
})

// Small deterministic generator: the same snow falls on every render, with no
// hydration mismatch and no layout reads.
const createRandom = (seed: number) => {
  let state = seed >>> 0
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }
}

const createDots = (
  count: number,
  seed: number,
  tones: FlakeTone[],
  sizeRange: [number, number],
  durationRange: [number, number],
): SnowDot[] => {
  const random = createRandom(seed)
  return Array.from({ length: count }, (_, index) => {
    const size = sizeRange[0] + random() * (sizeRange[1] - sizeRange[0])
    const duration = durationRange[0] + random() * (durationRange[1] - durationRange[0])
    return {
      id: index + 1,
      tone: tones[index % tones.length] as FlakeTone,
      style: {
        '--x': `${(random() * 100).toFixed(2)}%`,
        '--size': `${size.toFixed(2)}px`,
        '--dur': `${duration.toFixed(2)}s`,
        '--delay': `-${(random() * duration).toFixed(2)}s`,
        '--drift': `${(random() * 110 - 55).toFixed(1)}px`,
        '--o': (0.55 + random() * 0.42).toFixed(2),
        '--glow': `${(size * 1.6).toFixed(2)}px`,
      },
    }
  })
}

const createCrystals = (
  count: number,
  seed: number,
  sizeRange: [number, number],
  durationRange: [number, number],
  spinRange: number,
): SnowCrystal[] => {
  const random = createRandom(seed)
  return Array.from({ length: count }, (_, index) => {
    const size = sizeRange[0] + random() * (sizeRange[1] - sizeRange[0])
    const duration = durationRange[0] + random() * (durationRange[1] - durationRange[0])
    const spin = (random() * 2 - 1) * spinRange
    return {
      id: index + 1,
      tone: index % 3 === 0 ? 'bright' : 'soft',
      style: {
        '--x': `${(4 + random() * 92).toFixed(2)}%`,
        '--size': `${size.toFixed(1)}px`,
        '--dur': `${duration.toFixed(2)}s`,
        '--delay': `-${(random() * duration).toFixed(2)}s`,
        '--drift': `${(random() * 130 - 65).toFixed(1)}px`,
        '--spin': `${spin.toFixed(0)}deg`,
        '--o': (0.48 + random() * 0.45).toFixed(2),
      },
    }
  })
}

const christmasDots = createDots(24, 1225, ['c', 'a', 'c', 'b', 'c', 'a'], [2, 5.8], [11, 21])
const christmasCrystals = createCrystals(6, 1226, [11, 22], [17, 27], 150)
const frostDots = createDots(34, 2026, ['a', 'b', 'a', 'c', 'b', 'a'], [2.2, 6.6], [9, 20])
const frostCrystals = createCrystals(12, 2027, [11, 31], [12, 25], 230)
const activeDots = computed(() => (themeStyle.value === 'christmas' ? christmasDots : frostDots))
const activeCrystals = computed(() =>
  themeStyle.value === 'christmas' ? christmasCrystals : frostCrystals,
)

const christmasTrees = [{ id: 'left' }, { id: 'right' }] as const

const christmasOrnaments = [
  { id: 1, x: 82, anchor: 76, y: 98, r: 6.8, kind: 'Red', dur: '4.6s', delay: '-1.1s' },
  { id: 2, x: 139, anchor: 81, y: 105, r: 6.2, kind: 'Gold', dur: '5.2s', delay: '-3.2s' },
  { id: 3, x: 112, anchor: 88, y: 117, r: 4.8, kind: 'Blue', dur: '4.1s', delay: '-2.4s' },
  { id: 4, x: 72, anchor: 158, y: 178, r: 7.5, kind: 'Gold', dur: '5.4s', delay: '-0.6s' },
  { id: 5, x: 112, anchor: 166, y: 184, r: 6.8, kind: 'Red', dur: '4.4s', delay: '-3.4s' },
  { id: 6, x: 152, anchor: 155, y: 171, r: 6.3, kind: 'Blue', dur: '5s', delay: '-2s' },
  { id: 7, x: 58, anchor: 246, y: 272, r: 8.3, kind: 'Red', dur: '5.6s', delay: '-1.8s' },
  { id: 8, x: 89, anchor: 260, y: 287, r: 7, kind: 'Gold', dur: '4.3s', delay: '-3.7s' },
  { id: 9, x: 130, anchor: 252, y: 270, r: 7.8, kind: 'Blue', dur: '5.1s', delay: '-0.4s' },
  { id: 10, x: 166, anchor: 265, y: 290, r: 6.5, kind: 'Rose', dur: '4.8s', delay: '-2.8s' },
  { id: 11, x: 112, anchor: 273, y: 302, r: 5.2, kind: 'Gold', dur: '4s', delay: '-1.5s' },
] as const

const christmasLights = [
  { x: 68, y: 122, color: 'gold', dur: '2.7s', delay: '-0.3s' },
  { x: 84, y: 129, color: 'red', dur: '2.2s', delay: '-1.2s' },
  { x: 100, y: 132, color: 'gold', dur: '3s', delay: '-2s' },
  { x: 118, y: 131, color: 'blue', dur: '2.5s', delay: '-0.8s' },
  { x: 135, y: 127, color: 'gold', dur: '2.3s', delay: '-1.7s' },
  { x: 151, y: 123, color: 'red', dur: '2.9s', delay: '-0.5s' },
  { x: 48, y: 225, color: 'gold', dur: '2.4s', delay: '-1.4s' },
  { x: 64, y: 233, color: 'blue', dur: '3.1s', delay: '-2.3s' },
  { x: 82, y: 237, color: 'gold', dur: '2.5s', delay: '-0.2s' },
  { x: 101, y: 235, color: 'red', dur: '2.8s', delay: '-1.9s' },
  { x: 120, y: 235, color: 'gold', dur: '2.2s', delay: '-0.7s' },
  { x: 139, y: 237, color: 'blue', dur: '2.6s', delay: '-1.1s' },
  { x: 157, y: 232, color: 'gold', dur: '3s', delay: '-2.5s' },
  { x: 173, y: 225, color: 'red', dur: '2.3s', delay: '-0.4s' },
  { x: 38, y: 315, color: 'gold', dur: '2.7s', delay: '-1.6s' },
  { x: 56, y: 323, color: 'red', dur: '2.4s', delay: '-0.9s' },
  { x: 74, y: 329, color: 'gold', dur: '2.9s', delay: '-2.1s' },
  { x: 93, y: 332, color: 'blue', dur: '2.3s', delay: '-1.3s' },
  { x: 112, y: 331, color: 'gold', dur: '2.6s', delay: '-0.1s' },
  { x: 132, y: 330, color: 'red', dur: '3s', delay: '-2.4s' },
  { x: 151, y: 327, color: 'gold', dur: '2.2s', delay: '-1s' },
  { x: 170, y: 321, color: 'blue', dur: '2.8s', delay: '-1.8s' },
  { x: 187, y: 316, color: 'gold', dur: '2.5s', delay: '-0.6s' },
] as const
</script>

<style scoped>
.atmosphere {
  position: fixed;
  inset: 0;
  z-index: 23;
  overflow: hidden;
  pointer-events: none;
  isolation: isolate;
  contain: strict;
}

.atmosphere * {
  pointer-events: none;
}

.atmosphere--christmas {
  --atmo-flake-a: var(--christmas-flake-strong);
  --atmo-flake-b: var(--christmas-flake-soft);
  --atmo-flake-c: var(--christmas-flake-gold);
  --atmo-crystal: var(--christmas-crystal-color);
  --atmo-crystal-glow: var(--christmas-crystal-glow);
}

.atmosphere--frost {
  --atmo-flake-a: var(--frost-gleam-main);
  --atmo-flake-b: var(--frost-gleam-soft);
  --atmo-flake-c: var(--frost-crystal-color);
  --atmo-crystal: var(--frost-crystal-color);
  --atmo-crystal-glow: var(--frost-crystal-glow);
  --frost-lace-opacity: 0.56;
}

.atmosphere--dark {
  --frost-lace-opacity: 0.68;
}

/* ───────────────────────────── Christmas workshop ───────────────────────────── */
.atmosphere__defs {
  position: absolute;
  width: 0;
  height: 0;
  overflow: hidden;
}

.atmosphere__warm {
  position: absolute;
  bottom: -10rem;
  width: 24rem;
  height: 24rem;
  background: radial-gradient(circle, var(--christmas-crystal-glow) 0%, transparent 66%);
  border-radius: 50%;
  opacity: var(--glow-opacity, 0.22);
  filter: blur(18px);
  animation: atmo-warm-arrive 2.4s ease-out 0.32s both;
  transform-origin: center bottom;
}

.atmosphere__warm--left {
  --glow-opacity: 0.22;

  left: -7rem;
}

.atmosphere__warm--right {
  --glow-opacity: 0.18;

  right: -7rem;
}

.atmosphere__tree {
  position: absolute;
  bottom: -0.3rem;
  height: auto;
  overflow: visible;
  opacity: var(--tree-opacity, 1);
  rotate: var(--wind-tilt, 0deg);
  filter: drop-shadow(0 16px 22px rgb(5 31 24 / 24%)) drop-shadow(0 0 18px rgb(255 207 122 / 18%));
  transform-origin: 50% 100%;
  animation: atmo-tree-arrive 1.15s cubic-bezier(0.18, 0.82, 0.28, 1) var(--tree-delay, 0s) both;
}

.atmosphere__tree--left {
  --tree-opacity: 1;
  --tree-delay: 0.06s;

  left: -2.3rem;
  z-index: 1;
  width: clamp(9rem, 14vw, 13rem);
}

.atmosphere__tree--right {
  --tree-opacity: 0.96;
  --tree-delay: 0.22s;

  right: -1.8rem;
  bottom: -0.2rem;
  z-index: 1;
  width: clamp(7.4rem, 11vw, 10.2rem);
}

.atmosphere__garland {
  fill: none;
  stroke: #ffdc83;
  stroke-width: 1.25;
  stroke-linecap: round;
  stroke-dasharray: 1 3;
  opacity: 0.64;
  filter: drop-shadow(0 0 2px rgb(255 222 134 / 78%));
}

.atmosphere__light {
  color: #ffe189;
  fill: currentcolor;
  opacity: 0;
  transform-box: fill-box;
  transform-origin: center;
  animation: atmo-light-twinkle var(--twinkle-dur, 2.7s) ease-in-out var(--ignite-delay, 0.6s)
    infinite;
  filter: drop-shadow(0 0 2.4px currentcolor);
}

.atmosphere__light--red {
  color: #ff7888;
}

.atmosphere__light--blue {
  color: #96ddff;
}

.atmosphere__light--gold {
  color: #ffe18a;
}

.atmosphere__ornament {
  transform-box: view-box;
  transform-origin: var(--pivot-x) var(--pivot-y);
  animation: atmo-ornament-swing var(--swing-dur, 4.6s) ease-in-out var(--swing-delay, 0s) infinite
    alternate;
  filter: drop-shadow(0 2px 1.6px rgb(4 36 26 / 30%));
}

.atmosphere__star {
  opacity: 0.92;
  transform-box: fill-box;
  transform-origin: center;
  animation:
    atmo-star-ignite 0.95s cubic-bezier(0.2, 1.35, 0.4, 1) 1.02s both,
    atmo-star-twinkle 4.2s ease-in-out 1.97s infinite;
  filter: drop-shadow(0 0 5px rgb(255 223 129 / 90%));
}

.atmosphere__sleigh {
  position: absolute;
  top: clamp(13rem, 35vh, 25rem);
  left: 0;
  z-index: 2;
  width: clamp(24rem, 40vw, 37rem);
  opacity: 0;
  filter: drop-shadow(0 0 14px rgb(255 213 138 / 24%));
  will-change: transform, opacity;
  animation: atmo-sleigh-fly 30s linear 4.8s infinite;
}

/* ─────────────────────────────── First Snow sky ─────────────────────────────── */
.atmosphere__aurora {
  position: absolute;
  inset: -8rem -10% auto;
  height: clamp(24rem, 42vh, 34rem);
  overflow: hidden;
  pointer-events: none;
  opacity: 0;
  mix-blend-mode: screen;
  filter: blur(24px);
  mask-image: linear-gradient(to bottom, transparent 0%, #000 20%, #000 60%, transparent 100%);
  transition: opacity 1.4s ease;
}

.atmosphere__aurora::before,
.atmosphere__aurora::after {
  position: absolute;
  content: '';
  will-change: transform, opacity;
}

.atmosphere__aurora::before {
  inset: -8% -10%;
  background:
    radial-gradient(ellipse 30% 24% at 22% 45%, rgb(91 224 196 / 32%) 0%, transparent 68%),
    radial-gradient(ellipse 38% 27% at 52% 36%, rgb(113 180 255 / 29%) 0%, transparent 70%),
    radial-gradient(ellipse 28% 23% at 77% 48%, rgb(155 133 255 / 22%) 0%, transparent 72%);
}

.atmosphere__aurora::after {
  inset: -14% -4%;
  background:
    radial-gradient(ellipse 22% 20% at 34% 60%, rgb(92 231 195 / 20%) 0%, transparent 70%),
    radial-gradient(ellipse 32% 22% at 68% 48%, rgb(134 160 255 / 21%) 0%, transparent 72%);
}

.atmosphere--frost.atmosphere--dark .atmosphere__aurora {
  opacity: 0.82;
}

.atmosphere--frost.atmosphere--dark .atmosphere__aurora::before {
  animation: atmo-aurora-drift-a 17s ease-in-out infinite alternate;
}

.atmosphere--frost.atmosphere--dark .atmosphere__aurora::after {
  animation: atmo-aurora-drift-b 23s ease-in-out -7s infinite alternate;
}

.atmosphere__frost-edge {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 0 0, var(--frost-crystal-glow) 0, transparent 19rem),
    radial-gradient(circle at 100% 0, var(--frost-gleam-soft) 0, transparent 16rem),
    radial-gradient(circle at 0 100%, var(--frost-gleam-soft) 0, transparent 20rem),
    radial-gradient(circle at 100% 100%, var(--frost-crystal-glow) 0, transparent 21rem);
  opacity: 0.16;
}

.atmosphere__drift {
  position: absolute;
  right: -6%;
  bottom: -2.8rem;
  left: -6%;
  height: clamp(5rem, 11vh, 8rem);
  pointer-events: none;
  background:
    radial-gradient(ellipse 30% 88% at 6% 100%, var(--frost-crystal-glow) 0%, transparent 72%),
    radial-gradient(ellipse 27% 78% at 33% 115%, var(--frost-gleam-main) 0%, transparent 72%),
    radial-gradient(ellipse 34% 100% at 66% 114%, var(--frost-crystal-glow) 0%, transparent 70%),
    radial-gradient(ellipse 25% 80% at 95% 100%, var(--frost-gleam-soft) 0%, transparent 72%);
  opacity: 0.26;
  filter: blur(6px);
}

/* ─────────────────────────────── Falling snow ──────────────────────────────── */
.atmosphere__snow {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.atmosphere__flake {
  position: absolute;
  top: 0;
  left: var(--x);
  width: var(--size);
  height: var(--size);
  color: var(--atmo-flake-a);
  background: currentcolor;
  border-radius: 50%;
  box-shadow: 0 0 var(--glow) currentcolor;
  opacity: 0;
  animation: atmo-snow-fall var(--dur) linear var(--delay) infinite;
  will-change: transform, opacity;
}

.atmosphere__flake--b {
  color: var(--atmo-flake-b);
}

.atmosphere__flake--c {
  color: var(--atmo-flake-c);
}

.atmosphere__crystal {
  position: absolute;
  top: 0;
  left: var(--x);
  width: var(--size);
  height: var(--size);
  color: var(--atmo-crystal);
  opacity: 0;
  filter: drop-shadow(0 0 4px var(--atmo-crystal-glow));
  animation: atmo-crystal-fall var(--dur) linear var(--delay) infinite;
  will-change: transform, opacity;
}

.atmosphere__crystal--soft {
  opacity: var(--o);
  filter: drop-shadow(0 0 3px var(--atmo-crystal-glow)) blur(0.15px);
}

/* ───────────────────────────────── Animations ──────────────────────────────── */
@keyframes atmo-snow-fall {
  0% {
    opacity: 0;
    transform: translate3d(0, -12vh, 0) scale(0.72);
  }

  9% {
    opacity: var(--o);
  }

  82% {
    opacity: var(--o);
  }

  100% {
    opacity: 0;
    transform: translate3d(calc(var(--drift) + var(--wind-px, 0px)), 112vh, 0) scale(1);
  }
}

@keyframes atmo-crystal-fall {
  0% {
    opacity: 0;
    transform: translate3d(0, -14vh, 0) rotate(0deg);
  }

  10% {
    opacity: var(--o);
  }

  84% {
    opacity: var(--o);
  }

  100% {
    opacity: 0;
    transform: translate3d(calc(var(--drift) + var(--wind-crystal, 0px)), 112vh, 0)
      rotate(var(--spin));
  }
}

@keyframes atmo-warm-arrive {
  0% {
    opacity: 0;
    transform: scale(0.42);
  }

  100% {
    opacity: var(--glow-opacity, 0.22);
    transform: scale(1);
  }
}

@keyframes atmo-tree-arrive {
  0% {
    opacity: 0;
    transform: translate3d(0, 2.8rem, 0) scale(0.88);
  }

  48% {
    opacity: var(--tree-opacity, 1);
  }

  100% {
    opacity: var(--tree-opacity, 1);
    transform: translate3d(0, 0, 0) scale(1);
  }
}

@keyframes atmo-light-twinkle {
  0% {
    opacity: 0;
    transform: scale(0.22);
  }

  4% {
    opacity: 1;
    transform: scale(1.38);
  }

  11% {
    opacity: 0.72;
    transform: scale(0.96);
  }

  23% {
    opacity: 1;
    transform: scale(1.16);
  }

  43% {
    opacity: 0.56;
    transform: scale(0.9);
  }

  59% {
    opacity: 1;
    transform: scale(1.12);
  }

  78% {
    opacity: 0.5;
    transform: scale(0.9);
  }

  92% {
    opacity: 0.86;
    transform: scale(1.04);
  }

  100% {
    opacity: 0.2;
    transform: scale(0.58);
  }
}

@keyframes atmo-ornament-swing {
  from {
    transform: rotate(calc(var(--wind-swing, 0deg) - 2.5deg));
  }

  to {
    transform: rotate(calc(var(--wind-swing, 0deg) + 2.5deg));
  }
}

@keyframes atmo-star-ignite {
  0% {
    opacity: 0;
    transform: scale(0.08) rotate(-115deg);
  }

  62% {
    opacity: 1;
    transform: scale(1.4) rotate(8deg);
  }

  100% {
    opacity: 0.92;
    transform: scale(1) rotate(0deg);
  }
}

@keyframes atmo-star-twinkle {
  0%,
  100% {
    opacity: 0.88;
    transform: scale(0.95) rotate(-2deg);
  }

  50% {
    opacity: 1;
    transform: scale(1.06) rotate(2deg);
  }
}

@keyframes atmo-sleigh-fly {
  0% {
    opacity: 0;
    transform: translate3d(-64vw, 4vh, 0) rotate(-3.5deg) scale(0.94);
  }

  1% {
    opacity: 1;
  }

  5% {
    opacity: 1;
    transform: translate3d(-42vw, 1vh, 0) rotate(-2.4deg) scale(0.97);
  }

  15% {
    opacity: 1;
    transform: translate3d(32vw, -4vh, 0) rotate(0.8deg) scale(1);
  }

  24% {
    opacity: 1;
    transform: translate3d(106vw, -8vh, 0) rotate(2.2deg) scale(1.02);
  }

  28% {
    opacity: 1;
    transform: translate3d(150vw, -9vh, 0) rotate(3deg) scale(1.03);
  }

  28.15%,
  100% {
    opacity: 0;
    transform: translate3d(154vw, -9vh, 0) rotate(3deg) scale(1.03);
  }
}

@keyframes atmo-aurora-drift-a {
  0% {
    opacity: 0.58;
    transform: translate3d(-5%, 1%, 0) scaleY(0.86) skewX(-5deg);
  }

  100% {
    opacity: 1;
    transform: translate3d(6%, -2%, 0) scaleY(1.12) skewX(4deg);
  }
}

@keyframes atmo-aurora-drift-b {
  0% {
    opacity: 0.3;
    transform: translate3d(5%, -2%, 0) scaleY(1.08) skewX(6deg);
  }

  100% {
    opacity: 0.9;
    transform: translate3d(-7%, 2%, 0) scaleY(0.82) skewX(-4deg);
  }
}

/* Below the desktop gallery breakpoint the gallery docks its rail and the
   back-to-top control in the bottom-right corner. Keep that area entirely
   clear: compact layouts get the snowfall only, with no corner trees or glow. */
@media (width <= 1239.98px) {
  .atmosphere__tree,
  .atmosphere__warm,
  .atmosphere__sleigh {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .atmosphere__snow {
    display: none;
  }

  .atmosphere__tree,
  .atmosphere__warm,
  .atmosphere__light,
  .atmosphere__ornament,
  .atmosphere__star,
  .atmosphere__sleigh,
  .atmosphere--frost.atmosphere--dark .atmosphere__aurora::before,
  .atmosphere--frost.atmosphere--dark .atmosphere__aurora::after {
    animation: none;
  }

  .atmosphere__tree {
    opacity: var(--tree-opacity, 1);
    transform: none;
    rotate: none;
  }

  .atmosphere__warm {
    opacity: var(--glow-opacity, 0.22);
    transform: none;
  }

  .atmosphere__light {
    opacity: 0.92;
    transform: none;
  }

  .atmosphere__star {
    opacity: 1;
    transform: none;
  }

  .atmosphere__sleigh {
    display: none;
  }
}
</style>

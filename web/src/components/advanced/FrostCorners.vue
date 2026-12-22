<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->
<!-- Copyright (C) 2025-2026 lin-snow -->
<template>
  <div class="frost-corners" aria-hidden="true">
    <div
      v-for="corner in frostCorners"
      :key="corner.id"
      class="frost-corners__corner"
      :class="`frost-corners__corner--${corner.id}`"
    >
      <svg
        class="frost-corners__svg"
        viewBox="0 0 240 240"
        :style="{ '--frost-delay': corner.delay }"
        focusable="false"
      >
        <g
          v-for="(frond, index) in fronds"
          :key="index"
          class="frost-corners__frond"
          :transform="`rotate(${frond.angle}) scale(${frond.scale})`"
        >
          <path class="frost-corners__stem" d="M0 0C34 1 71 6 106 8C139 10 168 7 194 0" />
          <path
            class="frost-corners__twig"
            d="M22 1C31 -5 40 -12 47 -18M24 2C33 9 42 16 51 21M47 4C56 -6 65 -16 78 -25M49 4C59 13 68 24 81 33M72 6C83 -6 94 -20 108 -32M75 7C85 18 96 30 111 42M97 8C110 -4 121 -18 136 -31M99 9C111 21 122 34 137 45M122 8C134 -3 145 -16 158 -28M124 9C135 20 146 31 159 39M146 7C156 -2 164 -11 175 -21M147 8C155 17 164 25 173 30M167 5C175 -2 181 -8 187 -15M168 6C174 12 179 18 185 22"
          />
          <!-- Fine secondary forks make each frond read as frost-fern rather than a leaf. -->
          <path
            class="frost-corners__barb"
            d="M49 -9L48 -17M56 -11L64 -15M57 17L57 24M64 19L71 23M84 -11L83 -20M93 -19L101 -20M91 23L90 31M100 21L107 27M111 -12L111 -21M121 -20L128 -23M119 24L117 32M127 23L134 29M139 -11L140 -19M147 -18L155 -20M139 25L137 32M147 22L153 27M159 -8L161 -15M162 14L168 17"
          />
        </g>
        <g class="frost-corners__glint">
          <circle cx="63" cy="40" r="1.5" />
          <circle cx="113" cy="79" r="1.2" />
          <circle cx="39" cy="113" r="1.1" />
        </g>
      </svg>
    </div>
  </div>
</template>

<script setup lang="ts">
const frostCorners = [
  { id: 'tl', delay: '0.05s' },
  { id: 'tr', delay: '0.32s' },
  { id: 'bl', delay: '0.58s' },
  { id: 'br', delay: '0.86s' },
] as const

// The same frost frond is fanned around each window corner at varied lengths.
const fronds = [
  { angle: -7, scale: 0.76 },
  { angle: 6, scale: 0.9 },
  { angle: 21, scale: 0.81 },
  { angle: 37, scale: 1.01 },
  { angle: 53, scale: 0.9 },
  { angle: 69, scale: 0.81 },
  { angle: 84, scale: 0.91 },
  { angle: 98, scale: 0.72 },
] as const
</script>

<style scoped>
.frost-corners {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: var(--frost-lace-opacity, 0.58);
}

.frost-corners__corner {
  position: absolute;
  width: clamp(10rem, 23vw, 22rem);
  aspect-ratio: 1;
  pointer-events: none;
  transform-origin: center;
}

.frost-corners__corner--tl {
  top: 0;
  left: 0;
}

.frost-corners__corner--tr {
  top: 0;
  right: 0;
  transform: scaleX(-1);
}

.frost-corners__corner--bl {
  bottom: 0;
  left: 0;
  transform: scaleY(-1);
}

.frost-corners__corner--br {
  right: 0;
  bottom: 0;
  transform: scale(-1, -1);
}

.frost-corners__svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
  color: var(--frost-crystal-color);
  filter: drop-shadow(0 0 4px var(--frost-crystal-glow));
  transform-origin: 0 0;
  animation: frost-bloom 3.6s cubic-bezier(0.2, 0.76, 0.24, 1) var(--frost-delay) both;
}

.frost-corners__stem,
.frost-corners__twig,
.frost-corners__barb {
  fill: none;
  stroke: currentcolor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.frost-corners__stem {
  stroke-width: 2.15;
  opacity: 0.92;
}

.frost-corners__twig {
  stroke-width: 1.38;
  opacity: 0.82;
}

.frost-corners__barb {
  stroke-width: 0.88;
  opacity: 0.66;
}

.frost-corners__glint {
  fill: currentcolor;
  opacity: 0.84;
  filter: drop-shadow(0 0 3px var(--frost-crystal-glow));
}

@keyframes frost-bloom {
  0% {
    opacity: 0;
    transform: scale(0.06) rotate(-10deg);
  }

  58% {
    opacity: 1;
  }

  100% {
    opacity: 1;
    transform: scale(1) rotate(0deg);
  }
}

/* Compact layouts already carry a floating gallery and back-to-top in the
   bottom-right corner, so that corner stays completely clear of frost art. */
@media (width <= 1239.98px) {
  .frost-corners__corner {
    width: clamp(9.5rem, 30vw, 15rem);
  }

  .frost-corners__corner--br {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .frost-corners__svg {
    animation: none;
  }
}
</style>

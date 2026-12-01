<script setup lang="ts">
/**
 * Pose-tracking marks drawn over the hero portrait: a capture sweep, a face lock and an
 * upper-body skeleton, the way the Mitus computer-vision pipeline marks a player.
 *
 * Coordinates are in the source image's pixels (portrait-cobalt, 900×1088). The viewBox is the
 * slice the portrait shows at aspect 4/3 with object-position 50% 18%:
 * offset y = (1088 − 900 × 3/4) × 0.18 ≈ 74, height = 675. Change those together.
 */
const VIEW_BOX = '0 74 900 675'

const BONES = [
  'M452 478 L450 438',
  'M452 478 L284 506',
  'M452 478 L626 504',
  'M284 506 L232 772',
  'M626 504 L694 772'
] as const

const JOINTS = [
  { x: 452, y: 478 },
  { x: 284, y: 506 },
  { x: 626, y: 504 },
  { x: 450, y: 438 }
] as const

/** Face box corners (top-left, top-right, bottom-right, bottom-left). */
const BRACKETS = [
  'M362 210 V172 H400',
  'M502 172 H540 V210',
  'M540 402 V440 H502',
  'M400 440 H362 V402'
] as const
</script>

<template>
  <div class="pointer-events-none absolute inset-0" aria-hidden="true">
    <span class="scan absolute inset-0"></span>
    <svg class="pose absolute inset-0 h-full w-full" :viewBox="VIEW_BOX" preserveAspectRatio="none">
      <g class="bones" fill="none" stroke-linecap="round">
        <path
          v-for="(d, i) in BONES"
          :key="d"
          :d="d"
          pathLength="1"
          class="bone"
          :style="{ animationDelay: `${1250 + i * 90}ms` }"
        />
      </g>
      <g class="face" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path v-for="d in BRACKETS" :key="d" :d="d" class="bracket" />
      </g>
      <g>
        <circle
          v-for="(j, i) in JOINTS"
          :key="`${j.x}-${j.y}`"
          :cx="j.x"
          :cy="j.y"
          r="6.5"
          class="joint"
          :style="{ animationDelay: `${1650 + i * 80}ms` }"
        />
      </g>
    </svg>
  </div>
</template>

<style scoped>
.pose {
  opacity: 0.6;
  transition: opacity 400ms var(--ease-out);
  animation: settle 900ms var(--ease-out) 3200ms backwards;
}

.portrait:hover .pose {
  opacity: 1;
}

.bone {
  stroke: oklch(1 0 0 / 0.85);
  stroke-width: 1.5px;
  vector-effect: non-scaling-stroke;
  stroke-dasharray: 1;
  stroke-dashoffset: 0;
  animation: bone 700ms var(--ease-out) backwards;
}

.bracket {
  stroke: oklch(var(--c-lemon));
  stroke-width: 2px;
  vector-effect: non-scaling-stroke;
  transform-box: fill-box;
  transform-origin: center;
}

.face {
  transform-box: fill-box;
  transform-origin: center;
  animation: lock 520ms var(--ease-out) 900ms backwards;
}

.joint {
  fill: oklch(var(--c-lemon));
  stroke: oklch(var(--c-night) / 0.6);
  stroke-width: 1px;
  vector-effect: non-scaling-stroke;
  transform-box: fill-box;
  transform-origin: center;
  animation: pop 360ms var(--ease-out) backwards;
}

/* Resting state sits below the frame, so it stays hidden without the animation. */
.scan {
  background: linear-gradient(
    180deg,
    transparent 0%,
    oklch(1 0 0 / 0) 72%,
    oklch(1 0 0 / 0.14) 97%,
    oklch(var(--c-lemon) / 0.95) 100%
  );
  transform: translate3d(0, 101%, 0);
  animation: scan 1300ms cubic-bezier(0.45, 0, 0.2, 1) 150ms backwards;
}

@keyframes scan {
  from {
    transform: translate3d(0, -100%, 0);
  }
  to {
    transform: translate3d(0, 101%, 0);
  }
}

@keyframes lock {
  from {
    opacity: 0;
    transform: scale(1.22);
  }
}

@keyframes bone {
  from {
    stroke-dashoffset: 1;
  }
}

@keyframes pop {
  from {
    opacity: 0;
    transform: scale(0);
  }
}

@keyframes settle {
  from {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .scan {
    display: none;
  }

  .pose,
  .bone,
  .face,
  .joint {
    animation: none;
  }
}
</style>

<script setup lang="ts">
defineProps<{ finish: string; label: string; active: boolean }>()
</script>

<template>
  <div
    class="finish"
    :class="[finish, { active }]"
    :aria-hidden="!active"
    role="img"
    :aria-label="label"
    :style="{ '--skin': 'url(/images/' + finish + '.webp)' }"
  >
    <template v-if="finish !== 'black'">
      <i class="top-panel" />
      <i class="left-panel" />
      <i class="right-panel" />
      <i class="meter" />
      <i class="release" />
      <i class="lever" />
      <i class="menu" />
      <i class="settings" />
    </template>
    <template v-else>
      <i class="edge" />
      <i class="leather" />
    </template>
  </div>
</template>

<style scoped lang="scss">
.finish {
  --hardware: url('/images/carbon.webp');
  position: absolute;
  inset: 0;
  border-radius: 4.6% / 10%;
  overflow: hidden;
  container-type: inline-size;
  background: var(--skin) center / cover;
  opacity: 0;
  &.active {
    opacity: 1;
  }
  @media (prefers-reduced-motion: no-preference) {
    transition: opacity 0.35s;
  }
}
i {
  position: absolute;
  background: var(--hardware) center / 100cqw auto;
}
.black {
  background-image: var(--hardware);
}
.edge {
  inset: 34% auto auto 0;
  width: 2.25%;
  height: 32%;
  background-position: right center;
  transform: scaleX(-1);
}
.leather {
  inset: 34% auto auto 2.2%;
  width: 3.25%;
  height: 32%;
  background-position: -6cqw center;
}
// Sample unmarked finish material from the same plate as the app.
.top-panel {
  inset: 6% 38.4% 76% 36.6%;
  background: var(--skin) 48.8% 6.3% / 400% 5556%;
  mask-image:
    linear-gradient(transparent, black 15% 85%, transparent),
    linear-gradient(90deg, transparent, black 12% 88%, transparent);
  mask-composite: intersect;
}
.left-panel {
  inset: 27.1% auto auto 2.4%;
  width: 12.5%;
  height: 17%;
  background: var(--skin) -64cqw -16cqw / 100cqw auto;
  border-radius: 12%;
}
.right-panel {
  inset: 27.1% 2.3% 4% auto;
  width: 14.2%;
  background: var(--skin) 75% 80% / 704% 161%;
}
.meter {
  inset: 28.3% 4% 60.7% 85.4%;
  border-radius: 10% / 21%;
  background-position: -85.4cqw -13.06cqw;
}
.release {
  inset: 43% auto auto 85.6%;
  width: 10.2%;
  aspect-ratio: 1;
  border-radius: 50%;
  background-position: -85.6cqw -19.84cqw;
}
.lever {
  inset: 70% 3% 10% 86%;
  background-position: -86cqw -32.3cqw;
  clip-path: polygon(
    10% 11%,
    30% 1%,
    56% 4%,
    70% 18%,
    74% 40%,
    96% 69%,
    96% 83%,
    85% 96%,
    69% 96%,
    47% 79%,
    24% 77%,
    9% 63%,
    4% 38%
  );
}
.menu,
.settings {
  left: 5.4%;
  width: 5.2%;
  aspect-ratio: 1;
  border-radius: 50%;
}
.menu {
  top: 68.3%;
  background-position: -5.4cqw -31.51cqw;
}
.settings {
  top: 81.8%;
  background-position: -5.4cqw -37.74cqw;
}
.silver,
.cognac {
  .release,
  .lever,
  .menu,
  .settings {
    filter: brightness(1.65);
  }
}
.red-black,
.ruby {
  .release {
    background-color: #e33328;
    background-blend-mode: luminosity;
  }
}
</style>

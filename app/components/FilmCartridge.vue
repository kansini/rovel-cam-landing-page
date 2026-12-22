<template>
  <div class="slot" aria-hidden="true"></div>
  <div class="thread" aria-hidden="true"></div>
</template>
<style scoped lang="scss">
.slot {
  position: absolute;
  left: 16.12%;
  top: 38.1%;
  width: 19%;
  aspect-ratio: 1368/1149;
}
// Keep both spindle ends and the seated cartridge in the same source frame.
// The slot itself remains the landing target for the moving roll.
.slot::before {
  content: '';
  position: absolute;
  left: 1.3cqw;
  top: -2.1cqw;
  width: 9.18cqw;
  height: 19.9cqw;
  background: url('/images/loaded.webp') -17.42cqw -15.48cqw / 100cqw 46.1373cqw;
}
.thread {
  --notch: 0cqw;
  position: absolute;
  left: 26.55%;
  top: 47.75%;
  height: 20.5%;
  width: 51.33%;
  // The right edge of the film stays registered to the take-up roller.
  background: url('/images/loaded.webp') right -22.12cqw top -22.04cqw / 100cqw
    46.1373cqw;
  clip-path: polygon(
    0 0,
    calc(100% - var(--notch)) 0,
    calc(100% - var(--notch) * 0.95) 13%,
    calc(100% - var(--notch) * 0.82) 24%,
    calc(100% - var(--notch) * 0.62) 31%,
    calc(100% - var(--notch) * 0.35) 36%,
    100% 38%,
    100% 100%,
    0 100%
  );
}
</style>

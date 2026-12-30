// Shared performance state.
// - scroll-er shomoy: WebGL particle half-rate (main thread halka thake)
// - theme switch-er shomoy: WebGL render pause, jate switch e jerk na kore
export const perf = { scrolling: false, busy: false };

let scrollTimer = 0;
export function onPerfScroll() {
  perf.scrolling = true;
  clearTimeout(scrollTimer);
  scrollTimer = setTimeout(() => {
    perf.scrolling = false;
  }, 180);
}

let busyTimer = 0;
export function holdPerf(ms = 1400) {
  perf.busy = true;
  clearTimeout(busyTimer);
  busyTimer = setTimeout(() => {
    perf.busy = false;
  }, ms);
}
export function releasePerf() {
  clearTimeout(busyTimer);
  perf.busy = false;
}

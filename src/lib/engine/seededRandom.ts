export function createSeededRandom(seed: number) {
  let s = seed >>> 0;
  return function(): number {
    s = (Math.imul(1664525, s) + 1013904223) >>> 0;
    return s / 0x100000000;
  };
}

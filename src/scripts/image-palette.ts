export interface PaletteColor {
  hex: string;
  r: number;
  g: number;
  b: number;
  count: number;
}

export interface PaletteOptions {
  dominant?: number;
  others?: number;
  alphaThreshold?: number;
}

const toHex = (r: number, g: number, b: number) =>
  '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();

const distanceSq = (a: PaletteColor, b: PaletteColor) => {
  const dr = a.r - b.r;
  const dg = a.g - b.g;
  const db = a.b - b.b;
  return dr * dr + dg * dg + db * db;
};

/**
 * Extract a dominant palette and a broader set of colors from RGBA pixel data.
 * Colors are grouped into 5-bit-per-channel buckets, then ranked by frequency
 * with a minimum-distance rule so the results stay visually distinct.
 */
export function extractPalette(
  data: Uint8ClampedArray,
  options: PaletteOptions = {},
): { dominant: PaletteColor[]; others: PaletteColor[] } {
  const dominantCount = options.dominant ?? 5;
  const othersCount = options.others ?? 60;
  const alphaThreshold = options.alphaThreshold ?? 16;

  const buckets = new Map<number, { count: number; sr: number; sg: number; sb: number }>();
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < alphaThreshold) continue;
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const key = ((r >> 3) << 10) | ((g >> 3) << 5) | (b >> 3);
    let bucket = buckets.get(key);
    if (!bucket) {
      bucket = { count: 0, sr: 0, sg: 0, sb: 0 };
      buckets.set(key, bucket);
    }
    bucket.count += 1;
    bucket.sr += r;
    bucket.sg += g;
    bucket.sb += b;
  }

  const colors: PaletteColor[] = [];
  for (const bucket of buckets.values()) {
    const r = Math.round(bucket.sr / bucket.count);
    const g = Math.round(bucket.sg / bucket.count);
    const b = Math.round(bucket.sb / bucket.count);
    colors.push({ r, g, b, hex: toHex(r, g, b), count: bucket.count });
  }
  colors.sort((a, b) => b.count - a.count);

  const chosen: PaletteColor[] = [];
  const fill = (target: PaletteColor[], minDistance: number, limit: number) => {
    for (const color of colors) {
      if (target.length >= limit) break;
      if (chosen.includes(color)) continue;
      if (chosen.every((picked) => distanceSq(picked, color) >= minDistance * minDistance)) {
        target.push(color);
        chosen.push(color);
      }
    }
  };

  const dominant: PaletteColor[] = [];
  fill(dominant, 70, dominantCount);
  if (dominant.length < dominantCount) fill(dominant, 40, dominantCount);
  if (dominant.length < dominantCount) fill(dominant, 0, dominantCount);

  const others: PaletteColor[] = [];
  fill(others, 22, othersCount);

  return { dominant, others };
}

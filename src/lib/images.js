import manifest from '../content/images.manifest.json';

// Screenshots produced by scripts/optimize_images.py: src/assets/img/screenshots/<stem>-<width>.webp
const urls = import.meta.glob('../assets/img/screenshots/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

const WIDTHS = [360, 720, 1080];

/** Returns { src, srcSet, width, height } for a screenshot stem, or null when it has not been supplied. */
export function screenshot(stem) {
  const variants = new Map();
  for (const w of WIDTHS) {
    const name = `${stem}-${w}.webp`;
    const url = urls[`../assets/img/screenshots/${name}`];
    const dim = manifest[`screenshots/${name}`];
    if (url && dim && !variants.has(dim.width)) variants.set(dim.width, { url, ...dim });
  }
  const set = [...variants.values()];
  if (set.length === 0) return null;
  const base = set.find((s) => s.width === 720) ?? set[set.length - 1];
  return {
    src: base.url,
    srcSet: set.map((s) => `${s.url} ${s.width}w`).join(', '),
    width: base.width,
    height: base.height,
  };
}

const NEEDS_RE = /\[\[NEEDS:[^\]]*\]\]/;

/** True when the value still contains a [[NEEDS: …]] placeholder. */
export function hasNeeds(value) {
  return typeof value === 'string' && NEEDS_RE.test(value);
}

/**
 * Renders a value. In development, unresolved [[NEEDS: …]] placeholders are
 * highlighted so they cannot be missed. In production they render nothing.
 */
export default function NeedsFlag({ value }) {
  if (!hasNeeds(value)) return <>{value}</>;
  if (!import.meta.env.DEV) return null;
  return <mark className="needs-flag">{value}</mark>;
}

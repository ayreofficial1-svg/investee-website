/** Config strings are supplied by the site owner and may still be blank or marked as pending. */
export function isConfigured(value) {
  return typeof value === 'string' && value.trim().length > 0 && !/\[\[NEEDS:[^\]]*\]\]/.test(value);
}

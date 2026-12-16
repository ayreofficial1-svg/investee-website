// The fictional DEMO recommendation shown in the Home screenshot.
export const INITIAL_LEVELS = { stop: 90, entry: 100, exit: 110 };
export const LEVEL_KEYS = Object.keys(INITIAL_LEVELS);
export const rupees = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

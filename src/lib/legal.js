import site from '../config/site.config.json';
import index from '../content/legal/_index.json';
import { hasNeeds } from '../components/ui/NeedsFlag.jsx';

/** Look up a dotted path ("ra.name") in site.config.json. */
export function configValue(path) {
  return path.split('.').reduce((obj, key) => (obj == null ? undefined : obj[key]), site);
}

/** Replace {{path}} tokens with config values. Unresolved values stay as their [[NEEDS: …]] text. */
export function resolveTokens(text) {
  if (typeof text !== 'string') return text;
  return text.replace(/\{\{([a-zA-Z.]+)\}\}/g, (_, path) => {
    const value = configValue(path);
    return typeof value === 'string' ? value : '';
  });
}

/** Light manifest of every legal page (no document text, so the home bundle stays small). */
export const legalIndex = index;

/** A page is complete when every config value it uses is supplied (no [[NEEDS: …]]). */
export const isComplete = (entry) => !entry.tokens.some((path) => hasNeeds(configValue(path)));

/**
 * Pages linked from the footer. Publishing rule: while a page still has unresolved values it is not linked
 * in production (and ships with noindex). In development every page is linked so it can be reviewed.
 */
export const footerLegalLinks = legalIndex.filter((entry) => import.meta.env.DEV || isComplete(entry));

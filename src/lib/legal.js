import site from '../config/site.config.json';
import index from '../content/legal/_index.json';
import { isConfigured } from './configured.js';

/** Look up a dotted path ("ra.name") in site.config.json. */
export function configValue(path) {
  return path.split('.').reduce((obj, key) => (obj == null ? undefined : obj[key]), site);
}

/** Whether a legal text value is available for publication. */
function hasConfigValue(path) {
  return isConfigured(configValue(path));
}

/** Replace {{path}} tokens with config values when the text is ready to publish. */
export function resolveTokens(text) {
  if (!isConfigured(text)) return '';
  return text.replace(/\{\{([a-zA-Z.]+)\}\}/g, (_, path) => {
    const value = configValue(path);
    return isConfigured(value) ? value.trim() : '';
  });
}

/** Light manifest of every legal page (no document text, so the home bundle stays small). */
export const legalIndex = index;

/** A page is complete when every config value its legal text requires is supplied. */
export const isComplete = (entry) => entry.tokens.every(hasConfigValue);

/** Unfinished legal documents stay out of site navigation and carry noindex. */
export const footerLegalLinks = legalIndex.filter(isComplete);

export const isPublishedLegalHref = (href) => footerLegalLinks.some((entry) => entry.href === href);

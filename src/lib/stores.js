import site from '../config/site.config.json';
import { isConfigured } from './configured.js';

const storeHosts = {
  googlePlay: 'play.google.com',
  appStore: 'apps.apple.com',
};

function storeUrl(value, host) {
  if (!isConfigured(value)) return null;

  const prefix = `https://${host}/`;
  const url = value.trim();
  return url.startsWith(prefix) && url.length > prefix.length ? url : null;
}

export const storeLinks = Object.entries(storeHosts).flatMap(([store, host]) => {
  const entry = site.stores?.[store];
  const listing = site.launchStatus === 'live' ? storeUrl(entry?.url, host) : null;
  const url = listing ?? storeUrl(entry?.storefrontUrl, host);
  return url ? [{ store, url, isListing: Boolean(listing) }] : [];
});

export const hasLiveStoreListings = storeLinks.some(({ isListing }) => isListing);

// iPadOS can identify itself as a Mac when requesting desktop pages.
const appleMobile = /iPhone|iPod|iPad/i.test(navigator.userAgent)
  || (/Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
const platformStore = appleMobile ? 'appStore' : /Android/i.test(navigator.userAgent) ? 'googlePlay' : null;
export const preferredStore = storeLinks.find(({ store }) => store === platformStore);

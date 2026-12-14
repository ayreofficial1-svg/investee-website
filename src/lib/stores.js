import site from '../config/site.config.json';
import { isConfigured } from './configured.js';

const storeHosts = {
  googlePlay: 'play.google.com',
  appStore: 'apps.apple.com',
};

export const storeLinks = Object.entries(storeHosts).flatMap(([store, host]) => {
  const value = site.stores?.[store]?.url;
  const prefix = `https://${host}/`;
  if (site.launchStatus !== 'live' || !isConfigured(value)) return [];

  const url = value.trim();
  return url.startsWith(prefix) && url.length > prefix.length ? [{ store, url }] : [];
});

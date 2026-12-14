import site from '../config/site.config.json';

const storeHosts = {
  googlePlay: 'play.google.com',
  appStore: 'apps.apple.com',
};

export const storeLinks = Object.entries(storeHosts).flatMap(([store, host]) => {
  const url = site.stores?.[store]?.url?.trim();
  if (site.launchStatus !== 'live' || !url?.startsWith(`https://${host}/`)) return [];
  return [{ store, url }];
});

import site from '../../config/site.config.json';
import layout from '../../content/layout.json';
import NeedsFlag from './NeedsFlag.jsx';

// Official badge artwork lives in src/assets/badges/ as google-play.(svg|png) and app-store.(svg|png)
// (fetched by `npm run badges`, or supplied by the owner, M6). Until then a temporary text button shows.
const art = import.meta.glob('../../assets/badges/*.{svg,png}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const STORES = {
  googlePlay: {
    file: 'google-play',
    text: 'Get it on Google Play',
    name: 'Get {site} on Google Play',
    needs: '[[NEEDS: Google Play URL]]',
  },
  appStore: {
    file: 'app-store',
    text: 'Download on the App Store',
    name: 'Download {site} on the App Store',
    needs: '[[NEEDS: App Store URL]]',
  },
};

/**
 * One store badge. Store URLs are read ONLY here, from site.config.json.
 * live + URL -> link. Otherwise a non-link state ("Coming soon" when launchStatus is coming-soon).
 */
export default function StoreBadge({ store, size = 'large' }) {
  const def = STORES[store];
  if (!def) return null;

  const url = site.stores?.[store]?.url ?? null;
  const isLive = site.launchStatus === 'live';
  const accessibleName = def.name.replace('{site}', site.name);
  const artUrl =
    art[`../../assets/badges/${def.file}.svg`] ?? art[`../../assets/badges/${def.file}.png`] ?? null;
  const height = size === 'compact' ? 44 : 56;

  const face = artUrl ? (
    <img className="store-badge__art" src={artUrl} height={height} alt="" />
  ) : (
    <span className="store-badge__text">{def.text}</span>
  );

  if (isLive && url) {
    return (
      <a
        className={`store-badge store-badge--${size}`}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={accessibleName}
      >
        {face}
      </a>
    );
  }

  return (
    <span className={`store-badge store-badge--${size} is-disabled`}>
      <span className="store-badge__face" aria-hidden="true">
        {face}
      </span>
      <span className="visually-hidden">
        {accessibleName} ({isLive ? 'link not yet available' : layout.stores.comingSoon.toLowerCase()})
      </span>
      {!isLive ? (
        <span className="store-badge__soon" aria-hidden="true">
          {layout.stores.comingSoon}
        </span>
      ) : null}
      {!url ? <NeedsFlag value={def.needs} /> : null}
    </span>
  );
}

import site from '../../config/site.config.json';
import appStoreMark from '../../assets/badges/app-store-mark.svg';
import googlePlayMark from '../../assets/badges/google-play-mark.svg';

// Official badge artwork can be supplied as SVG or PNG.
const art = import.meta.glob('../../assets/badges/{google-play,app-store}.{svg,png}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const stores = {
  googlePlay: {
    file: 'google-play',
    label: 'Google Play',
    mark: googlePlayMark,
    text: 'Get it on Google Play',
    name: 'Get {site} on Google Play',
    storefrontLabel: 'Open Google Play',
  },
  appStore: {
    file: 'app-store',
    label: 'App Store',
    mark: appStoreMark,
    text: 'Download on the App Store',
    name: 'Download {site} on the App Store',
    storefrontLabel: 'Open the App Store',
  },
};

export default function StoreBadge({ store, url, isListing, size }) {
  const info = stores[store];
  const artUrl =
    art[`../../assets/badges/${info.file}.svg`] ?? art[`../../assets/badges/${info.file}.png`];
  const height = size === 'compact' ? 44 : 56;
  const label = isListing ? info.name.replace('{site}', site.name) : info.storefrontLabel;

  return (
    <a
      className={`store-badge store-badge--${size}`}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
    >
      {isListing && artUrl ? (
        <img className="store-badge__art" src={artUrl} height={height} alt="" />
      ) : (
        <span className="store-badge__text">
          <img className="store-badge__mark" src={info.mark} width="20" height="20" alt="" />
          {isListing ? info.text : info.label}
        </span>
      )}
    </a>
  );
}

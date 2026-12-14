import site from '../../config/site.config.json';

// Official badge artwork can be supplied as SVG or PNG.
const art = import.meta.glob('../../assets/badges/*.{svg,png}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const stores = {
  googlePlay: {
    file: 'google-play',
    text: 'Get it on Google Play',
    name: 'Get {site} on Google Play',
  },
  appStore: {
    file: 'app-store',
    text: 'Download on the App Store',
    name: 'Download {site} on the App Store',
  },
};

export default function StoreBadge({ store, url, size }) {
  const info = stores[store];
  const artUrl =
    art[`../../assets/badges/${info.file}.svg`] ?? art[`../../assets/badges/${info.file}.png`];
  const height = size === 'compact' ? 44 : 56;

  return (
    <a
      className={`store-badge store-badge--${size}`}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={info.name.replace('{site}', site.name)}
    >
      {artUrl ? (
        <img className="store-badge__art" src={artUrl} height={height} alt="" />
      ) : (
        <span className="store-badge__text">{info.text}</span>
      )}
    </a>
  );
}

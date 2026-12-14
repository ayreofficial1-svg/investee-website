import layout from '../../content/layout.json';
import { storeLinks } from '../../lib/stores.js';
import StoreBadge from './StoreBadge.jsx';

export default function StoreBadges({ size = 'large' }) {
  if (!storeLinks.length) return null;

  return (
    <ul className="store-badges" aria-label={layout.stores.groupLabel}>
      {storeLinks.map(({ store, url, isListing }) => (
        <li key={store}>
          <StoreBadge store={store} url={url} isListing={isListing} size={size} />
        </li>
      ))}
    </ul>
  );
}

import layout from '../../content/layout.json';
import { storeLinks } from '../../lib/stores.js';
import StoreBadge from './StoreBadge.jsx';

export default function StoreBadges({ size = 'large' }) {
  if (!storeLinks.length) return null;

  return (
    <ul className="store-badges" aria-label={layout.stores.groupLabel}>
      {storeLinks.map(({ store, url }) => (
        <li key={store}>
          <StoreBadge store={store} url={url} size={size} />
        </li>
      ))}
    </ul>
  );
}

import layout from '../../content/layout.json';
import StoreBadge from './StoreBadge.jsx';

/** Google Play + App Store badges. size: "large" | "compact". */
export default function StoreBadges({ size = 'large', className = '' }) {
  return (
    <ul className={`store-badges ${className}`.trim()} aria-label={layout.stores.groupLabel}>
      <li>
        <StoreBadge store="googlePlay" size={size} />
      </li>
      <li>
        <StoreBadge store="appStore" size={size} />
      </li>
    </ul>
  );
}

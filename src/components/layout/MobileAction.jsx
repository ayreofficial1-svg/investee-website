import { useState } from 'react';
import layout from '../../content/layout.json';
import Icon from '../ui/Icon.jsx';
import Sheet from '../ui/Sheet.jsx';
import StoreBadges from '../ui/StoreBadges.jsx';

export default function MobileAction({ base, current }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className="menu-toggle"
        aria-haspopup="dialog"
        aria-label={layout.menuLabel}
        onClick={() => setOpen(true)}
      >
        <Icon name="menu" size={24} />
      </button>
      {open && (
        <Sheet title={layout.footerNavLabel} closeLabel={layout.closeMenuLabel} onClose={() => setOpen(false)}>
          <nav aria-label={layout.primaryNavLabel}>
            <ul className="nav__list">
              {layout.mobileNav.map(({ label, href }) => (
                <li key={href}>
                  <a className="nav__link" href={base + href} aria-current={current === href ? 'location' : undefined}>
                    {label}<Icon name="arrow" size={18} />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <StoreBadges size="compact" />
        </Sheet>
      )}
    </>
  );
}

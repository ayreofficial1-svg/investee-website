import { useLayoutEffect, useRef, useState } from 'react';
import layout from '../../content/layout.json';
import access from '../../content/access.json';
import Button from '../ui/Button.jsx';
import Icon from '../ui/Icon.jsx';
import StoreBadges from '../ui/StoreBadges.jsx';

export default function MobileAction({ base, links, current, showStores }) {
  const sheet = useRef(null);
  const [panel, setPanel] = useState(null);
  const [focused, setFocused] = useState(false);
  const menu = panel === 'menu';
  const close = () => sheet.current.close();

  useLayoutEffect(() => {
    if (!panel) return;
    sheet.current.showModal();
    sheet.current.scrollTop = 0;
  }, [panel]);

  return (
    <>
      {(showStores || panel === 'stores' || focused) && (
        <Button
          size="sm"
          className="store-shortcut"
          aria-haspopup="dialog"
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onClick={() => setPanel('stores')}
        >
          {layout.download.label}
        </Button>
      )}
      <button
        type="button"
        className="menu-toggle"
        aria-haspopup="dialog"
        aria-label={layout.menuLabel}
        onClick={() => setPanel('menu')}
      >
        <Icon name="menu" size={22} />
      </button>
      <dialog
        className="mobile-sheet"
        ref={sheet}
        aria-labelledby="sheet-title"
        onClose={() => setPanel(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="mobile-sheet__body">
          <div className="mobile-sheet__heading">
            <h2 id="sheet-title">{menu ? layout.footerNavLabel : layout.download.label}</h2>
            <button
              type="button"
              className="menu-toggle"
              onClick={close}
              aria-label={menu ? layout.closeMenuLabel : layout.closeStoresLabel}
            >
              <Icon name="close" size={21} />
            </button>
          </div>
          {menu ? (
            <nav aria-label={layout.primaryNavLabel}>
              <ul className="nav__list">
                {links.map(({ label, href }) => (
                  <li key={href}>
                    <a className="nav__link" href={base + href} aria-current={current === href ? 'location' : undefined} onClick={close}>
                      {label}<Icon name="arrow" size={17} />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ) : (
            <p>{access.body}</p>
          )}
          <StoreBadges size="compact" />
          {!menu && <p className="mobile-sheet__terms">{access.billing}</p>}
        </div>
      </dialog>
    </>
  );
}

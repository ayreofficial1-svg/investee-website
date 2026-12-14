import { useEffect, useRef, useState } from 'react';
import site from '../../config/site.config.json';
import layout from '../../content/layout.json';
import { hasLiveStoreListings } from '../../lib/stores.js';
import Button from '../ui/Button.jsx';
import Icon from '../ui/Icon.jsx';
import Logo from '../ui/Logo.jsx';
import Container from './Container.jsx';

export default function Header({ home = true }) {
  const base = home ? '' : '/';
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const action = hasLiveStoreListings ? layout.download : layout.research;

  useEffect(() => {
    if (!open) return undefined;

    const desktop = window.matchMedia('(min-width: 920px)');
    const close = () => setOpen(false);
    const onKey = (event) => {
      if (event.key === 'Escape') {
        close();
        toggleRef.current?.focus();
      }
    };
    const onPointer = (event) => {
      if (!headerRef.current?.contains(event.target)) close();
    };

    desktop.addEventListener('change', close);
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      desktop.removeEventListener('change', close);
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className="site-header"
      ref={headerRef}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <Container className="site-header__bar">
        <a className="brand" href={home ? '#top' : '/'} aria-label={layout.homeLabel} onClick={close}>
          <Logo width={34} />
          <span className="brand__name">{site.name}</span>
        </a>
        <button
          type="button"
          ref={toggleRef}
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          aria-label={open ? layout.closeMenuLabel : layout.menuLabel}
          onClick={() => setOpen((isOpen) => !isOpen)}
        >
          <Icon name={open ? 'close' : 'menu'} size={21} />
        </button>
        <nav id="primary-nav" className={`nav${open ? ' is-open' : ''}`} aria-label={layout.primaryNavLabel}>
          <ul className="nav__list">
            {layout.nav.map((item) => (
              <li key={item.href}>
                <a className="nav__link" href={`${base}${item.href}`} onClick={close}>
                  {item.label}
                </a>
              </li>
            ))}
            <li className="nav__action">
              <Button href={`${base}${action.href}`} variant="secondary" size="sm" onClick={close}>
                {action.label}
                <Icon name="arrow" size={16} />
              </Button>
            </li>
          </ul>
        </nav>
      </Container>
    </header>
  );
}

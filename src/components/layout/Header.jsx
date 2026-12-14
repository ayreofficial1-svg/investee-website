import { useEffect, useRef, useState } from 'react';
import site from '../../config/site.config.json';
import layout from '../../content/layout.json';
import Button from '../ui/Button.jsx';
import Icon from '../ui/Icon.jsx';
import Logo from '../ui/Logo.jsx';
import Container from './Container.jsx';

/** home=false on other pages: in-page anchors and the brand link point back to the home page. */
export default function Header({ home = true }) {
  const base = home ? '' : '/';
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const navRef = useRef(null);

  // Move focus into the menu when it opens.
  useEffect(() => {
    if (open) navRef.current?.querySelector('a')?.focus();
  }, [open]);

  // Escape closes and returns focus to the toggle; a pointer press outside closes.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointer = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  // The menu is always visible from 1024px; reset state when growing past it.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e) => {
      if (e.matches) setOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className="site-header" ref={headerRef}>
      <Container className="site-header__bar">
        <a className="brand" href={home ? '#top' : '/'} aria-label={layout.homeLabel}>
          <Logo width={48} />
          <span className="brand__name">{site.name}</span>
        </a>

        <nav
          id="primary-nav"
          ref={navRef}
          className={`nav${open ? ' is-open' : ''}`}
          aria-label={layout.primaryNavLabel}
        >
          <ul className="nav__list">
            {layout.nav.map((item) => (
              <li key={item.href}>
                <a className="nav__link" href={`${base}${item.href}`} onClick={close}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <Button href={`${base}#download`} size="sm" className="nav__cta" onClick={close}>
            {layout.downloadLabel}
          </Button>
        </nav>

        <div className="site-header__actions">
          <Button href={`${base}#download`} size="sm" className="header-cta">
            {layout.downloadLabel}
          </Button>
          <button
            type="button"
            ref={toggleRef}
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="primary-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? 'close' : 'menu'} />
            <span className="visually-hidden">{layout.menuLabel}</span>
          </button>
        </div>
      </Container>
    </header>
  );
}

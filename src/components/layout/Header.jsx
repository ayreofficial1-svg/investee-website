import { useEffect, useRef, useState } from 'react';
import site from '../../config/site.config.json';
import layout from '../../content/layout.json';
import useMobile from '../../lib/useMobile.js';
import Button from '../ui/Button.jsx';
import Icon from '../ui/Icon.jsx';
import Logo from '../ui/Logo.jsx';
import Container from './Container.jsx';
import MobileAction from './MobileAction.jsx';

const mobileLinks = layout.nav.concat(layout.research);
const desktopLinks = layout.nav.filter((item) => !item.mobileOnly);

export default function Header({ home = true }) {
  const base = home ? '' : '/';
  const mobile = useMobile();
  const [showStores, setShowStores] = useState(false);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState('');
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const progressRef = useRef(null);
  const action = layout.download;

  useEffect(() => {
    if (mobile) setOpen(false);
  }, [mobile]);

  useEffect(() => {
    if (!open) return undefined;

    const desktop = window.matchMedia('(min-width: 1040px)');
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

  useEffect(() => {
    const links = mobile ? mobileLinks : desktopLinks;
    const sections = home ? [...document.querySelectorAll(links.map(({ href }) => href).join(','))] : [];
    const heroActions = mobile && document.querySelector('.hero__actions');
    const trial = mobile && document.querySelector('.access .store-badges');
    const download = mobile && document.querySelector('.final-cta .store-badges');
    let frame;
    const update = () => {
      frame = undefined;
      setScrolled(window.scrollY > 8);
      if (!home) return;

      const distance = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) progressRef.current.value = distance > 0 ? window.scrollY / distance : 0;
      const headerHeight = headerRef.current?.offsetHeight ?? 0;
      if (heroActions && download) {
        const trialBadges = trial?.getBoundingClientRect();
        const trialVisible = trialBadges && trialBadges.top >= headerHeight && trialBadges.bottom <= window.innerHeight;
        setShowStores(heroActions.getBoundingClientRect().bottom <= headerHeight
          && !trialVisible
          && download.getBoundingClientRect().bottom > window.innerHeight);
      }
      const threshold = headerHeight + 36;
      const active = sections.reduce((last, section) => (
        section.getBoundingClientRect().top <= threshold ? section : last
      ), null);
      setCurrent(active ? `#${active.id}` : '');
    };
    const schedule = () => { frame ??= window.requestAnimationFrame(update); };
    const main = home && document.getElementById('main');
    const resize = mobile && main && 'ResizeObserver' in window ? new ResizeObserver(schedule) : null;
    resize?.observe(main);
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      resize?.disconnect();
      if (frame !== undefined) window.cancelAnimationFrame(frame);
    };
  }, [home, mobile]);

  const close = () => setOpen(false);

  return (
    <header
      className={`site-header${scrolled ? ' site-header--scrolled' : ''}`}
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
        {mobile ? (
          <MobileAction base={base} current={current} showStores={!home || showStores} links={mobileLinks} />
        ) : (
          <>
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
                {desktopLinks.map((item) => (
                  <li key={item.href}>
                    <a className="nav__link" href={`${base}${item.href}`} aria-current={home && current === item.href ? 'location' : undefined} onClick={close}>
                      {item.label}
                    </a>
                  </li>
                ))}
                <li className="nav__action">
                  <Button href={`${base}${action.href}`} size="sm" onClick={close}>
                    {action.label}
                    <Icon name="arrow" size={16} />
                  </Button>
                </li>
              </ul>
            </nav>
          </>
        )}
      </Container>
      {home ? <progress className="site-header__progress" ref={progressRef} max="1" value="0" aria-hidden="true" /> : null}
    </header>
  );
}

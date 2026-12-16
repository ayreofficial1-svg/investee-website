import { useEffect, useRef } from 'react';
import hero from '../../content/hero.json';
import features from '../../content/features.json';
import { screenshot } from '../../lib/images.js';
import { INITIAL_LEVELS, LEVEL_KEYS, rupees } from '../../lib/prices.js';
import { raIdentityResolved } from '../../lib/ra.js';
import useMobile from '../../lib/useMobile.js';
import Container from '../layout/Container.jsx';
import DeviceFrame from '../ui/DeviceFrame.jsx';
import Icon from '../ui/Icon.jsx';
import Logo from '../ui/Logo.jsx';
import TrialButton from '../ui/TrialButton.jsx';
import '../../styles/landing.css';

const shot = hero.screenshot && screenshot(hero.screenshot.stem);
const alt = hero.screenshot?.alt.replace(/\{(stop|entry|exit)\}/g, (_, key) => rupees.format(INITIAL_LEVELS[key]));

function PriceStrip() {
  return (
    <span className="hero__prices" aria-hidden="true">
      {LEVEL_KEYS.map((key) => (
        <span key={key} className={`hero__price hero__price--${key}`}>
          <span>{hero.callouts[key]}</span>
          <strong>{rupees.format(INITIAL_LEVELS[key])}</strong>
        </span>
      ))}
    </span>
  );
}

function AppPreview({ mobile }) {
  if (!shot) return mobile ? null : <Overview />;

  return (
    <div className="hero__visual">
      <div className="hero__halo" aria-hidden="true" />
      {mobile ? (
        <div className="hero__crop">
          <div className="device__screen">
            <img
              src={shot.srcLarge}
              width={shot.width}
              height={shot.height}
              fetchPriority="high"
              alt={alt}
            />
            <PriceStrip />
          </div>
        </div>
      ) : (
        <DeviceFrame image={{ ...shot, alt }} sizes="(min-width: 1040px) 300px, 230px" priority caption={hero.screenshot.caption}>
          <PriceStrip />
        </DeviceFrame>
      )}
    </div>
  );
}

function Overview() {
  return (
    <div className="hero__overview">
      <div className="hero__overview-heading">
        <span className="hero__mark"><Logo width={35} /></span>
        <h2>{hero.overviewHeading}</h2>
      </div>
      <ul className="hero__highlights" role="list">
        {features.items.filter((item) => item.preview).map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`}>
              <span className="icon-tile"><Icon name={item.icon} size={22} /></span>
              <span className="hero__highlight-copy">
                <strong>{item.title}</strong>
                <span>{item.preview}</span>
              </span>
              <Icon name="arrow" size={17} />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Hero() {
  const mobile = useMobile();
  const root = useRef(null);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      entry.target.classList.toggle('hero--visible', entry.isIntersecting);
    });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={root} id="top" className="hero" aria-labelledby="hero-title" tabIndex={-1}>
      <Container className="hero__grid">
        <div className="hero__copy">
          <h1 id="hero-title">
            {hero.headline}{' '}
            <span>{hero.leadIn}{' '}
              <em>
                {hero.accent}
                <svg viewBox="0 0 112 15" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M2 12Q41 -4 108 4Q114 6 109 8Q55 4 5 15Q0 15 2 12Z" />
                </svg>
              </em>
            </span>
          </h1>
          <p className="hero__sub">{raIdentityResolved ? hero.subheadRegistered : hero.subhead}</p>
          <div className="hero__actions">
            <TrialButton pulse />
            {!mobile && (
              <a className="text-link" href={hero.primaryAction.href}>
                {hero.primaryAction.label}<Icon name="arrow" size={16} />
              </a>
            )}
          </div>
        </div>
        <AppPreview mobile={mobile} />
        <p className="hero__micro">{mobile && shot ? hero.exampleNotice : hero.microcopy}</p>
      </Container>
    </section>
  );
}

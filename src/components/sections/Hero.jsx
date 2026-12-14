import { Fragment } from 'react';
import hero from '../../content/hero.json';
import features from '../../content/features.json';
import { screenshot } from '../../lib/images.js';
import { raIdentityResolved } from '../../lib/ra.js';
import Container from '../layout/Container.jsx';
import Button from '../ui/Button.jsx';
import DeviceFrame from '../ui/DeviceFrame.jsx';
import Icon from '../ui/Icon.jsx';
import Logo from '../ui/Logo.jsx';
import StoreBadges from '../ui/StoreBadges.jsx';
import '../../styles/landing.css';

export default function Hero() {
  const shot = hero.screenshot ? screenshot(hero.screenshot.stem) : null;
  const primary = hero.downloadAction;
  const highlights = features.items.filter((item) => item.preview);

  return (
    <section id="top" className="hero" aria-labelledby="hero-title" tabIndex={-1}>
      <Container className="hero__grid">
        <div className="hero__copy">
          <p className="hero__eyebrow">{raIdentityResolved ? hero.eyebrowRegistered : hero.eyebrow}</p>
          <h1 id="hero-title">
            <span className="visually-hidden">{hero.headline}</span>
            <span className="hero__headline" aria-hidden="true">
              {hero.headline.split(/\s+/).map((word, index) => (
                <Fragment key={index}>
                  {index > 0 && ' '}
                  <span>{word}</span>
                </Fragment>
              ))}
            </span>
          </h1>
          <p className="hero__sub">{hero.subhead}</p>
          <div className="hero__actions">
            <Button href={primary.href}>
              {primary.label}
              <Icon name="arrow" size={18} />
            </Button>
            <a className="text-link" href={hero.primaryAction.href}>{hero.primaryAction.label}</a>
          </div>
          <StoreBadges size="compact" />
          <p className="hero__micro">{hero.microcopy}</p>
        </div>
        {shot ? (
          <div className="hero__visual hero__visual--device">
            <DeviceFrame
              image={{ ...shot, alt: hero.screenshot.alt }}
              sizes="(min-width: 860px) 212px, 174px"
              priority
              caption={hero.screenshot.caption}
            />
            <a className="hero__preview-link" href="#screens">
              <Icon name="chart" size={20} />
              <span><strong>{hero.previewLabel}</strong><span>{hero.previewLink}</span></span>
              <Icon name="arrow" size={16} />
            </a>
          </div>
        ) : (
          <div className="hero__visual hero__overview">
            <div className="hero__overview-heading">
              <span className="hero__mark"><Logo width={35} /></span>
              <h2>{hero.overviewHeading}</h2>
            </div>
            <ul className="hero__highlights" role="list">
              {highlights.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>
                    <span className="icon-tile"><Icon name={item.icon} size={22} /></span>
                    <span className="hero__highlight-copy">
                      <strong>{item.title}</strong>
                      <span>{item.preview}</span>
                    </span>
                    <Icon className="hero__highlight-arrow" name="arrow" size={17} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Container>
      <Container>
        <ul className="hero__trust" aria-label={hero.trustLabel} role="list">
          {raIdentityResolved && (
            <li><Icon name="shield" size={18} />{hero.registeredTrustLabel}</li>
          )}
          {hero.trust.map(({ icon, label }) => (
            <li key={icon}><Icon name={icon} size={18} />{label}</li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

import hero from '../../content/hero.json';
import features from '../../content/features.json';
import { screenshot } from '../../lib/images.js';
import { hasLiveStoreListings } from '../../lib/stores.js';
import { raIdentityResolved } from '../../lib/ra.js';
import Container from '../layout/Container.jsx';
import Button from '../ui/Button.jsx';
import DeviceFrame from '../ui/DeviceFrame.jsx';
import Icon from '../ui/Icon.jsx';
import Logo from '../ui/Logo.jsx';
import StoreBadges from '../ui/StoreBadges.jsx';

export default function Hero() {
  const shot = hero.screenshot ? screenshot(hero.screenshot.stem) : null;
  const primary = hasLiveStoreListings ? hero.downloadAction : hero.primaryAction;
  const highlights = features.items.filter((item) => item.preview);

  return (
    <section id="top" className="hero" aria-labelledby="hero-title" tabIndex={-1}>
      <Container className="hero__grid">
        <div className="hero__copy">
          <p className="hero__eyebrow">{raIdentityResolved ? hero.eyebrowRegistered : hero.eyebrow}</p>
          <h1 id="hero-title">{hero.headline}</h1>
          <p className="hero__sub">{hero.subhead}</p>
          <div className="hero__actions">
            <Button href={primary.href}>
              {primary.label}
              <Icon name="arrow" size={18} />
            </Button>
            <a className="text-link" href={hero.secondaryAction.href}>{hero.secondaryAction.label}</a>
          </div>
          {hasLiveStoreListings ? null : <StoreBadges size="compact" />}
          <p className="hero__micro">{hero.microcopy}</p>
        </div>
        {shot ? (
          <div className="hero__visual hero__visual--device">
            <DeviceFrame
              image={{ ...shot, alt: hero.screenshot.alt }}
              sizes="(min-width: 860px) 264px, (min-width: 480px) 236px, 208px"
              priority
              caption={hero.screenshot.caption}
            />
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
    </section>
  );
}

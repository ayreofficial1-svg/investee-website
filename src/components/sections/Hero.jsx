import hero from '../../content/hero.json';
import features from '../../content/features.json';
import { screenshot } from '../../lib/images.js';
import { raIdentityResolved } from '../../lib/ra.js';
import useMobile from '../../lib/useMobile.js';
import Container from '../layout/Container.jsx';
import DeviceFrame from '../ui/DeviceFrame.jsx';
import Icon from '../ui/Icon.jsx';
import Logo from '../ui/Logo.jsx';
import StoreBadges from '../ui/StoreBadges.jsx';
import '../../styles/landing.css';

export default function Hero() {
  const mobile = useMobile();
  const shot = hero.screenshot ? screenshot(hero.screenshot.stem) : null;
  const highlights = features.items.filter((item) => item.preview);

  return (
    <section id="top" className="hero" aria-labelledby="hero-title" tabIndex={-1}>
      <Container className="hero__grid">
        <div className="hero__copy">
          <p className="hero__eyebrow">{raIdentityResolved ? hero.eyebrowRegistered : hero.eyebrow}</p>
          <h1 id="hero-title">{mobile ? hero.mobileHeadline : hero.headline}</h1>
          <p className="hero__sub">{mobile ? hero.mobileSubhead : hero.subhead}</p>
          <p className="hero__trial">{mobile ? hero.mobileTrial : hero.trial}</p>
          <div className="hero__actions">
            <StoreBadges size="compact" />
            {!mobile && (
              <a className="text-link" href={hero.primaryAction.href}>
                {hero.primaryAction.label}<Icon name="arrow" size={16} />
              </a>
            )}
          </div>
          <p className="hero__micro">{hero.microcopy}</p>
        </div>
        {/* On phones the interactive tour immediately below is the hero visual. */}
        {mobile ? null : shot ? (
          <div className="hero__visual hero__visual--device">
            <DeviceFrame
              image={{ ...shot, alt: hero.screenshot.alt }}
              sizes="(min-width: 1040px) 230px, (min-width: 780px) 198px, 172px"
              priority
              caption={hero.screenshot.caption}
            />
            <a className="hero__preview-link" href="#recommendation-preview">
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
      {!mobile && (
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
      )}
    </section>
  );
}

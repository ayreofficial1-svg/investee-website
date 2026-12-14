import site from '../../config/site.config.json';
import hero from '../../content/hero.json';
import { screenshot } from '../../lib/images.js';
import DeviceFrame from '../ui/DeviceFrame.jsx';
import StoreBadges from '../ui/StoreBadges.jsx';
import { hasNeeds } from '../ui/NeedsFlag.jsx';
import Container from '../layout/Container.jsx';

export default function Hero() {
  // The "SEBI-registered" claim is shown only once a registration number is supplied (M8).
  const eyebrow = hasNeeds(site.ra.registrationNumber) ? hero.eyebrow : hero.eyebrowRegistered;
  const shot = hero.screenshot ? screenshot(hero.screenshot.stem) : null;
  const image = shot ? { ...shot, alt: hero.screenshot.alt } : null;

  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <Container className="hero__grid">
        <div className="hero__copy">
          <p className="hero__eyebrow">{eyebrow}</p>
          <h1 id="hero-title" className="hero__title">
            {hero.headline}
          </h1>
          <p className="hero__sub">{hero.subhead}</p>
          {/* id="download" moves to the final CTA section in Phase 4. */}
          <div id="download" className="hero__actions">
            <StoreBadges size="large" />
          </div>
          <p className="hero__micro">{hero.microcopy}</p>
        </div>
        <div className="hero__visual">
          <DeviceFrame image={image} priority />
        </div>
      </Container>
    </section>
  );
}

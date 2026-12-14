import site from '../../config/site.config.json';
import cta from '../../content/cta.json';
import { showValue } from '../../lib/ra.js';
import Section from '../layout/Section.jsx';
import Icon from '../ui/Icon.jsx';
import NeedsFlag, { hasNeeds } from '../ui/NeedsFlag.jsx';
import StoreBadges from '../ui/StoreBadges.jsx';

export default function FinalCta() {
  const email = site.contact.supportEmail;
  return (
    <Section id="download" title={cta.heading} variant="accent" className="final-cta">
      {cta.body ? <p>{cta.body}</p> : null}
      <StoreBadges size="large" />
      {showValue(email) ? (
        <p className="final-cta__contact">
          <Icon name="mail" size={20} />
          <span>
            {cta.contactLabel}{' '}
            {hasNeeds(email) ? <NeedsFlag value={email} /> : <a href={`mailto:${email}`}>{email}</a>}
          </span>
        </p>
      ) : null}
    </Section>
  );
}

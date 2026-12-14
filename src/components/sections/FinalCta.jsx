import cta from '../../content/cta.json';
import { storeLinks } from '../../lib/stores.js';
import Section from '../layout/Section.jsx';
import StoreBadges from '../ui/StoreBadges.jsx';

export default function FinalCta() {
  if (!storeLinks.length) return null;

  return (
    <Section id="download" title={cta.heading} variant="raised" className="final-cta" layout="section__split">
      <StoreBadges />
    </Section>
  );
}

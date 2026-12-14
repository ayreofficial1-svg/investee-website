import site from '../../config/site.config.json';
import about from '../../content/about.json';
import Section from '../layout/Section.jsx';
import { hasNeeds } from '../ui/NeedsFlag.jsx';

export default function About() {
  // "SEBI-registered" is stated only once a registration number is supplied (M8).
  const lead = hasNeeds(site.ra.registrationNumber) ? about.leadUnregistered : about.lead;
  return (
    <Section id="about" title={about.heading}>
      <div className="about__body">
        <p className="about__lead">{lead}</p>
        {about.paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
    </Section>
  );
}

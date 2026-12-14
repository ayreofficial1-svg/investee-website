import about from '../../content/about.json';
import { raIdentityResolved } from '../../lib/ra.js';
import Section from '../layout/Section.jsx';

export default function About() {
  return (
    <Section id="about" title={about.heading} className="about" layout="section__split">
      <div className="about__body">
        <p className="about__lead">{raIdentityResolved ? about.lead : about.leadUnregistered}</p>
        {about.paragraphs.map((text) => <p key={text}>{text}</p>)}
      </div>
    </Section>
  );
}

import about from '../../content/about.json';
import { raIdentityResolved } from '../../lib/ra.js';

export default function About() {
  return (
    <details id="about" className="inline-info">
      <summary>{about.heading}</summary>
      <p>{raIdentityResolved ? about.lead : about.leadUnregistered}</p>
      {about.paragraphs.map((text) => <p key={text}>{text}</p>)}
    </details>
  );
}

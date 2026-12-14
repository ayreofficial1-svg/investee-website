import data from '../../content/how-it-works.json';
import Section from '../layout/Section.jsx';

export default function HowItWorks() {
  return (
    <Section id="how-it-works" title={data.heading}>
      <ol className="steps">
        {data.steps.map((step) => (
          <li key={step.title} className="steps__item">
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

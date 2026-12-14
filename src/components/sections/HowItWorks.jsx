import data from '../../content/how-it-works.json';
import Section from '../layout/Section.jsx';
import Access from './Access.jsx';

export default function HowItWorks() {
  return (
    <Section id="how-it-works" title={data.heading}>
      <ol className="steps" role="list">
        {data.steps.map((step, index) => (
          <li key={step.title} className="steps__item">
            <span className="steps__number" aria-hidden="true">{index + 1}</span>
            <div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
      <Access />
    </Section>
  );
}

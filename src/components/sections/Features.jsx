import features from '../../content/features.json';
import Section from '../layout/Section.jsx';
import Icon from '../ui/Icon.jsx';

export default function Features() {
  return (
    <Section id="features" title={features.heading} variant="raised">
      <ul className="feature-grid">
        {features.items.map((item) => (
          <li key={item.title} className="card feature-card">
            <span className="icon-tile">
              <Icon name={item.icon} />
            </span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </li>
        ))}
      </ul>
      <p className="callout">{features.helper}</p>
    </Section>
  );
}

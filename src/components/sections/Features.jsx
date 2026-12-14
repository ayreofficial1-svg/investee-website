import features from '../../content/features.json';
import Section from '../layout/Section.jsx';
import Icon from '../ui/Icon.jsx';

export default function Features() {
  return (
    <Section id="features" title={features.heading} variant="raised" className="features">
      <ul className="feature-grid" role="list">
        {features.items.map((item) => (
          <li id={item.id} key={item.id} className="card feature-card" tabIndex={-1}>
            <span className="icon-tile"><Icon name={item.icon} size={23} /></span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

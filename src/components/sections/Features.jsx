import features from '../../content/features.json';
import Section from '../layout/Section.jsx';
import Icon from '../ui/Icon.jsx';
import About from './About.jsx';

export default function Features() {
  return (
    <Section id="features" title={features.heading} className="features">
      <div className="features__intro">
        <p>{features.intro}</p>
        <About />
      </div>
      <ul className="feature-grid" role="list">
        {features.items.map((item) => (
          <li id={item.id} key={item.id} className="card feature-card" tabIndex={-1}>
            <span className="icon-tile"><Icon name={item.icon} size={22} /></span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            {item.href && (
              <a className="text-link" href={item.href}>
                {item.linkLabel}<Icon name="arrow" size={16} />
              </a>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}

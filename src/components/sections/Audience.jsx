import audience from '../../content/audience.json';
import Section from '../layout/Section.jsx';
import Icon from '../ui/Icon.jsx';

export default function Audience() {
  return (
    <Section id="audience" title={audience.heading} className="audience">
      <ul className="audience__people" role="list">
        {audience.people.map(({ icon, title, description }) => (
          <li key={icon}>
            <span className="icon-tile"><Icon name={icon} size={21} /></span>
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ul>
      <div className="audience__comparison">
        <h3>{audience.comparison.heading}</h3>
        <dl>
          <div className="audience__tip">
            <dt>{audience.comparison.tip.title}</dt>
            <dd>{audience.comparison.tip.description}</dd>
          </div>
          <div className="audience__research">
            <dt>{audience.comparison.research.title}</dt>
            <dd>{audience.comparison.research.description}</dd>
          </div>
        </dl>
      </div>
    </Section>
  );
}

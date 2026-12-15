import audience from '../../content/audience.json';
import Icon from '../ui/Icon.jsx';

export default function Audience() {
  const { comparison } = audience;
  return (
    <div className="why__more">
      <details id="audience" className="inline-info">
        <summary>{audience.heading}</summary>
        <dl>
          {audience.people.map(({ icon, title, description }) => (
            <div key={title}>
              <dt><Icon name={icon} size={18} />{title}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </details>
      <details className="inline-info">
        <summary>{comparison.heading}</summary>
        <dl>
          {[comparison.tip, comparison.research].map(({ title, description }, index) => (
            <div key={title}>
              <dt><Icon name={index ? 'report' : 'compare'} size={18} />{title}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </details>
    </div>
  );
}

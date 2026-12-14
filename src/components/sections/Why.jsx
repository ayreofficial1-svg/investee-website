import why from '../../content/why.json';
import Section from '../layout/Section.jsx';
import Icon from '../ui/Icon.jsx';

export default function Why() {
  return (
    <Section id="why" title={why.heading} className="why" variant="raised">
      <ul className="why-list" role="list">
        {why.items.map((item) => (
          <li key={item.title}>
            <span className="why__art"><Icon name={item.icon} size={40} /></span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

import why from '../../content/why.json';
import Section from '../layout/Section.jsx';
import Icon from '../ui/Icon.jsx';

export default function Why() {
  return (
    <Section id="why" title={why.heading}>
      <ul className="why-grid">
        {why.items.map((item) => (
          <li key={item.title} className="card why-card">
            <span className="icon-tile">
              <Icon name={item.icon} />
            </span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

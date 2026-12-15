import why from '../../content/why.json';
import Section from '../layout/Section.jsx';
import Icon from '../ui/Icon.jsx';
import Audience from './Audience.jsx';

export default function Why() {
  return (
    <Section id="why" title={why.heading} className="why" variant="raised">
      <ul className="why-list" role="list">
        {why.items.map((item) => (
          <li key={item.title} className="card">
            <span className="icon-tile"><Icon name={item.icon} size={22} /></span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </li>
        ))}
      </ul>
      <Audience />
    </Section>
  );
}

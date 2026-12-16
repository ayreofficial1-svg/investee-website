import why from '../../content/why.json';
import { rupees } from '../../lib/prices.js';
import useMobile from '../../lib/useMobile.js';
import Section from '../layout/Section.jsx';
import Icon from '../ui/Icon.jsx';
import Audience, { TipComparison } from './Audience.jsx';
import { AnalystCard } from './Founder.jsx';

// Keep the two outcomes from the app screenshot legible at small widths and with larger text.
function WeeklyRecord() {
  const { title, caption, outcomes } = why.record;
  return (
    <figure className="card weekly-record">
      <figcaption>
        <strong><Icon name="calendar" size={20} />{title}</strong>
        {caption}
      </figcaption>
      <ul role="list">
        {outcomes.map(({ stock, entry, exit, result, type }) => (
          <li key={stock} className={`weekly-record__row weekly-record__row--${type}`}>
            <strong>{stock}</strong>
            <span>
              <span className="visually-hidden">{why.record.entryLabel} </span>{rupees.format(entry)}
              <span aria-hidden="true"> → </span>
              <span className="visually-hidden"> {why.record.exitLabel} </span>{rupees.format(exit)}
            </span>
            <b>{result}</b>
          </li>
        ))}
      </ul>
    </figure>
  );
}

export default function Why() {
  const mobile = useMobile();
  if (mobile) {
    return (
      <Section id="why" title={why.record.heading} className="record">
        <WeeklyRecord />
        <AnalystCard />
        <TipComparison />
      </Section>
    );
  }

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

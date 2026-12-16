import { useState } from 'react';
import audience from '../../content/audience.json';
import Accordion from '../ui/Accordion.jsx';
import Icon from '../ui/Icon.jsx';

const { comparison } = audience;
const examples = [comparison.tip, comparison.research];

export function TipComparison() {
  return (
    <dl id="audience" className="tip-comparison" aria-label={comparison.heading}>
      {examples.map(({ title, summary }) => (
        <div key={title}>
          <dt>{title}</dt>
          <dd>{summary}</dd>
        </div>
      ))}
    </dl>
  );
}

function AudiencePanel({ heading, items }) {
  const [open, setOpen] = useState(false);
  return (
    <Accordion question={heading} expanded={open} onToggle={() => setOpen(!open)}>
      <dl>
        {items.map(({ icon, title, description }) => (
          <div key={title}>
            <dt><Icon name={icon} size={18} />{title}</dt>
            <dd>{description}</dd>
          </div>
        ))}
      </dl>
    </Accordion>
  );
}

export default function Audience() {
  return (
    <div className="why__more" id="audience">
      <AudiencePanel heading={audience.heading} items={audience.people} />
      <AudiencePanel heading={comparison.heading} items={examples} />
    </div>
  );
}

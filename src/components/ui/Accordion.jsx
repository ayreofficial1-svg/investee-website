import { useId } from 'react';

export default function Accordion({ question, expanded, onToggle, children, className = '' }) {
  const panelId = useId();

  return (
    <div className={`accordion ${className}`.trim()}>
      <button
        type="button"
        className="accordion__summary"
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={onToggle}
      >
        <span>{question}</span>
      </button>
      <div className="accordion__panel" id={panelId} inert={!expanded} aria-hidden={!expanded}>
        <div className="accordion__content">{children}</div>
      </div>
    </div>
  );
}

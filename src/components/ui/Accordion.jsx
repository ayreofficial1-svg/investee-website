/** Accessible disclosure built on native <details>/<summary>: keyboard operable, content in the DOM without JS state. */
export default function Accordion({ question, children }) {
  return (
    <details className="accordion">
      <summary className="accordion__summary">
        <span>{question}</span>
      </summary>
      <div className="accordion__panel">{children}</div>
    </details>
  );
}

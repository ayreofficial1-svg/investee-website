import { resolveTokens } from '../../lib/legal.js';
import Icon from '../ui/Icon.jsx';

const NUMBERED = /^(\d+)\. /;

function LegalList({ items }) {
  if (!items.length) return null;
  if (items.every((item) => NUMBERED.test(item))) {
    return (
      <ol className="legal-list legal-list--ordered">
        {items.map((item) => {
          const [prefix, number] = item.match(NUMBERED);
          return <li key={number} value={Number(number)}>{resolveTokens(item.slice(prefix.length))}</li>;
        })}
      </ol>
    );
  }
  return (
    <ul className="legal-list">
      {items.map((item, i) => <li key={i}>{resolveTokens(item)}</li>)}
    </ul>
  );
}

export function slugify(heading, index) {
  const base = heading
    .toLowerCase()
    .replace(/^\d+\.\s*/, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return `s${index + 1}-${base}`;
}

/** One headed block: heading (h2), paragraphs, list, closing paragraphs. */
export function LegalSection({ section, id }) {
  const { heading, paragraphs, bullets = [], closing = [] } = section;
  const Tag = heading ? 'section' : 'div';
  return (
    <Tag className="legal-section" aria-labelledby={heading ? id : undefined}>
      {heading ? (
        <h2 id={id} className="legal-section__title">
          {heading}
        </h2>
      ) : null}
      {paragraphs.map((paragraph, i) => <p key={`p${i}`}>{resolveTokens(paragraph)}</p>)}
      <LegalList items={bullets} />
      {closing.map((paragraph, i) => <p key={`c${i}`}>{resolveTokens(paragraph)}</p>)}
    </Tag>
  );
}

/** Table of contents for long documents. */
export function LegalToc({ sections, label }) {
  const headed = sections
    .map((s, i) => ({ heading: s.heading, id: slugify(s.heading || '', i) }))
    .filter((s) => s.heading);
  if (headed.length < 6) return null;
  return (
    <details className="legal-toc">
      <summary className="legal-toc__summary">
        {label}
        <Icon name="arrow" size={18} />
      </summary>
      <nav aria-label={label}>
        <ol className="legal-toc__list">
          {headed.map(({ heading, id }) => (
            <li key={id}>
              <a href={`#${id}`}>{heading.replace(/^\d+\.\s*/, '')}</a>
            </li>
          ))}
        </ol>
      </nav>
    </details>
  );
}

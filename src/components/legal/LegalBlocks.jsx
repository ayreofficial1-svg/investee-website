import { hasNeeds } from '../ui/NeedsFlag.jsx';
import { resolveTokens } from '../../lib/legal.js';

/**
 * Renders legal text. {{config.path}} tokens are filled from site.config.json. Text that still contains
 * [[NEEDS: …]] is always shown, highlighted, so a gap in legal text can never be hidden silently.
 */
export function LegalText({ text }) {
  const resolved = resolveTokens(text);
  if (!hasNeeds(resolved)) return <>{resolved}</>;
  const parts = resolved.split(/(\[\[NEEDS:[^\]]*\]\])/g);
  return (
    <>
      {parts.map((part, i) =>
        hasNeeds(part) ? (
          <mark key={i} className="needs-flag">
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}

/** Numbered items (MITC) already carry their own number, so they render as plain paragraphs. */
const NUMBERED = /^\d+\. /;

export function LegalList({ items }) {
  if (!items.length) return null;
  const numbered = items.every((item) => NUMBERED.test(item));
  const Tag = numbered ? 'div' : 'ul';
  return (
    <Tag className={numbered ? 'legal-numbered' : 'legal-list'}>
      {items.map((item, i) =>
        numbered ? (
          <p key={i}>
            <LegalText text={item} />
          </p>
        ) : (
          <li key={i}>
            <LegalText text={item} />
          </li>
        ),
      )}
    </Tag>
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
  return (
    <section className="legal-section" aria-labelledby={section.heading ? id : undefined}>
      {section.heading ? (
        <h2 id={id} className="legal-section__title">
          {section.heading}
        </h2>
      ) : null}
      {section.paragraphs.map((p, i) => (
        <p key={`p${i}`}>
          <LegalText text={p} />
        </p>
      ))}
      <LegalList items={section.bullets} />
      {section.closing.map((p, i) => (
        <p key={`c${i}`}>
          <LegalText text={p} />
        </p>
      ))}
    </section>
  );
}

/** Table of contents for long documents. */
export function LegalToc({ sections, label }) {
  const headed = sections
    .map((s, i) => ({ heading: s.heading, id: slugify(s.heading || '', i) }))
    .filter((s) => s.heading);
  if (headed.length < 6) return null;
  return (
    <nav className="legal-toc" aria-label={label}>
      <h2 className="legal-toc__title">{label}</h2>
      <ol>
        {headed.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`}>{s.heading.replace(/^\d+\.\s*/, '')}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

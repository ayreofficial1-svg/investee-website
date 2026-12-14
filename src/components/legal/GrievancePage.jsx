import ui from '../../content/legal/_ui.json';
import LegalShell from './LegalShell.jsx';
import { LegalSection, slugify } from './LegalBlocks.jsx';
import { resolveTokens } from '../../lib/legal.js';

function ContactValue({ contact }) {
  const value = resolveTokens(contact.value);
  if (!value) return null;
  if (contact.kind === 'email') return <a href={`mailto:${value}`}>{value}</a>;
  if (contact.kind === 'phone') return <a href={`tel:${value.replace(/[^\d+]/g, '')}`}>{value}</a>;
  if (contact.kind === 'link') {
    return (
      <a href={contact.href} rel="noopener noreferrer" target="_blank">
        {value}
      </a>
    );
  }
  return <>{value}</>;
}

/**
 * Grievance redressal, mirroring the app's Grievance screen: Research Analyst, then SEBI SCORES, then SMART ODR.
 * The monthly complaint-data table is deliberately not mirrored (time-sensitive; owner supplies current data).
 */
export default function GrievancePage({ doc }) {
  return (
    <LegalShell doc={doc}>
      <div className="legal__body">
        {doc.steps.map((step, i) => {
          const id = slugify(step.heading, i);
          return (
            <section key={id} className="legal-section" aria-labelledby={id}>
              <h2 id={id} className="legal-section__title">{step.heading}</h2>
              {step.paragraphs.map((paragraph, j) => <p key={j}>{resolveTokens(paragraph)}</p>)}
              <dl className="legal-contacts" aria-label={ui.contactsLabel}>
                {step.contacts.map((contact) => (
                  <div key={contact.label} className="legal-contacts__row">
                    <dt>{resolveTokens(contact.label)}</dt>
                    <dd><ContactValue contact={contact} /></dd>
                  </div>
                ))}
              </dl>
            </section>
          );
        })}
        {doc.extra.map((section, i) => {
          const id = slugify(section.heading, doc.steps.length + i);
          return <LegalSection key={id} section={section} id={id} />;
        })}
      </div>
    </LegalShell>
  );
}

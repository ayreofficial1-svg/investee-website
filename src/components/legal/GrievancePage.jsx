import ui from '../../content/legal/_ui.json';
import LegalShell from './LegalShell.jsx';
import { LegalSection, LegalText, slugify } from './LegalBlocks.jsx';
import { hasNeeds } from '../ui/NeedsFlag.jsx';
import { resolveTokens } from '../../lib/legal.js';

function ContactValue({ contact }) {
  const value = resolveTokens(contact.value);
  if (hasNeeds(value) || contact.kind === 'text') return <LegalText text={contact.value} />;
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
    <LegalShell current={doc.slug}>
      <h1 className="legal__title">{doc.title}</h1>
      <p className="legal__intro">{doc.intro}</p>
      {doc.steps.map((step, i) => {
        const id = slugify(step.heading, i);
        return (
          <section key={id} className="legal-section" aria-labelledby={id}>
            <h2 id={id} className="legal-section__title">
              {step.heading}
            </h2>
            {step.paragraphs.map((p, j) => (
              <p key={j}>
                <LegalText text={p} />
              </p>
            ))}
            <dl className="legal-contacts" aria-label={ui.contactsLabel}>
              {step.contacts.map((contact, j) => (
                <div key={j} className="legal-contacts__row">
                  <dt>
                    <LegalText text={contact.label} />
                  </dt>
                  <dd>
                    <ContactValue contact={contact} />
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        );
      })}
      {doc.extra.map((section, i) => (
        <LegalSection
          key={i}
          section={{ ...section, bullets: [], closing: [] }}
          id={slugify(section.heading, doc.steps.length + i)}
        />
      ))}
    </LegalShell>
  );
}

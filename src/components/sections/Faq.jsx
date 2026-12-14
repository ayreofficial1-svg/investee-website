import faq from '../../content/faq.json';
import { raIdentityResolved } from '../../lib/ra.js';
import Section from '../layout/Section.jsx';
import Accordion from '../ui/Accordion.jsx';

export default function Faq() {
  // Answers that state SEBI registration are shown only once registration details exist (M8).
  // In development they always show so the full list can be reviewed.
  const items = faq.items.filter(
    (item) => !item.requiresRegistration || raIdentityResolved || import.meta.env.DEV || item.answerUnregistered,
  );

  return (
    <Section id="faq" title={faq.heading} variant="raised">
      <div className="faq__list">
        {items.map((item) => {
          const answer =
            item.requiresRegistration && !raIdentityResolved && item.answerUnregistered
              ? item.answerUnregistered
              : item.answer;
          return (
            <Accordion key={item.question} question={item.question}>
              <p>{answer}</p>
              {item.links && (raIdentityResolved || !item.requiresRegistration) ? (
                <p className="faq__links">
                  {item.links.map((l) => (
                    <a key={l.href} href={l.href}>
                      {l.label}
                    </a>
                  ))}
                </p>
              ) : null}
            </Accordion>
          );
        })}
      </div>
    </Section>
  );
}

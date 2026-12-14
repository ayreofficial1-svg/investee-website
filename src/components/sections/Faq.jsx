import site from '../../config/site.config.json';
import faq from '../../content/faq.json';
import { isConfigured } from '../../lib/configured.js';
import { isPublishedLegalHref } from '../../lib/legal.js';
import { raIdentityResolved } from '../../lib/ra.js';
import Section from '../layout/Section.jsx';
import Accordion from '../ui/Accordion.jsx';
import Icon from '../ui/Icon.jsx';

export default function Faq() {
  const hasSupport = isConfigured(site.contact.supportEmail);

  return (
    <Section id="faq" title={faq.heading} className="faq" layout="section__split">
      <div className="faq__list">
        {faq.items.map((item) => {
          const links = item.links?.filter(({ href }) => isPublishedLegalHref(href)) ?? [];
          if ((item.requiresRegistration && !raIdentityResolved) || (item.requiresLegalLink && !links.length)) {
            return null;
          }

          return (
            <Accordion key={item.question} question={item.question}>
              <p>{item.answer}</p>
              {links.length ? (
                <p className="faq__links">
                  {links.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
                </p>
              ) : null}
            </Accordion>
          );
        })}
        {hasSupport ? (
          <a className="text-link faq__support" href={`mailto:${site.contact.supportEmail}`}>
            <Icon name="mail" size={19} />
            {faq.supportLabel}
          </a>
        ) : null}
      </div>
    </Section>
  );
}

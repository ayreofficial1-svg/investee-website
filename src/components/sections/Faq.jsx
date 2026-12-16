import { useRef, useState } from 'react';
import site from '../../config/site.config.json';
import faq from '../../content/faq.json';
import { isConfigured } from '../../lib/configured.js';
import { isPublishedLegalHref, resolveTokens } from '../../lib/legal.js';
import { raIdentityResolved } from '../../lib/ra.js';
import useMobile from '../../lib/useMobile.js';
import Section from '../layout/Section.jsx';
import Accordion from '../ui/Accordion.jsx';
import Button from '../ui/Button.jsx';
import Icon from '../ui/Icon.jsx';
import '../../styles/faq.css';

const items = faq.items.flatMap((item) => {
  if (item.requiresRegistration && !raIdentityResolved) return [];
  const links = item.links?.filter(({ href }) => href.startsWith('#') || isPublishedLegalHref(href)) ?? [];
  if (item.requiresLegalLink && !links.length) return [];
  return [{ ...item, links, answer: resolveTokens(item.answer) }];
});

const supportEmail = site.contact.supportEmail;
const hasSupport = isConfigured(supportEmail);
const featuredCount = 5;

function QuestionList({ questions, ...panelProps }) {
  const [expanded, setExpanded] = useState(questions.length === 1 ? questions[0].question : null);

  return (
    <div className="faq__list" {...panelProps}>
      {questions.map(({ question, answer, links }) => (
        <Accordion
          key={question}
          question={question}
          expanded={expanded === question}
          onToggle={() => setExpanded(expanded === question ? null : question)}
        >
          {answer.split('\n').map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {links.length > 0 && (
            <p className="faq__links">
              {links.map(({ href, label }) => (
                <a key={href} href={href} hrefLang={href.startsWith('/') ? 'en-IN' : undefined}>{label}</a>
              ))}
            </p>
          )}
        </Accordion>
      ))}
    </div>
  );
}

function MobileQuestions() {
  const [more, setMore] = useState(false);

  return (
    <>
      <QuestionList questions={items.slice(0, featuredCount)} />
      {items.length > featuredCount && (
        <Accordion
          className="faq__more"
          question={more ? faq.less : faq.more}
          expanded={more}
          onToggle={() => setMore(!more)}
        >
          <QuestionList questions={items.slice(featuredCount)} />
          {hasSupport && (
            <a className="text-link" href={`mailto:${supportEmail}`}>
              <Icon name="mail" size={18} />{faq.support.action}
            </a>
          )}
        </Accordion>
      )}
    </>
  );
}

export default function Faq() {
  const mobile = useMobile();
  const [activeGroup, setActiveGroup] = useState(faq.groups[0].id);
  const tabs = useRef({});

  if (mobile) {
    return (
      <Section id="faq" title={faq.heading} className="faq">
        <MobileQuestions />
      </Section>
    );
  }

  function navigate(event, index) {
    const lastIndex = faq.groups.length - 1;
    let nextIndex;

    switch (event.key) {
      case 'ArrowRight': nextIndex = index === lastIndex ? 0 : index + 1; break;
      case 'ArrowLeft': nextIndex = index === 0 ? lastIndex : index - 1; break;
      case 'Home': nextIndex = 0; break;
      case 'End': nextIndex = lastIndex; break;
      default: return;
    }

    event.preventDefault();
    const next = faq.groups[nextIndex].id;
    setActiveGroup(next);
    tabs.current[next]?.focus();
  }

  return (
    <Section id="faq" title={faq.heading} className="faq">
      <div className={`faq__layout${hasSupport ? ' faq__layout--with-support' : ''}`}>
        <div className="faq__topics">
          <div className="faq__tabs" role="tablist" aria-label={faq.tabLabel}>
            {faq.groups.map(({ id, label }, index) => (
              <button
                key={id}
                ref={(button) => { tabs.current[id] = button; }}
                id={`faq-tab-${id}`}
                type="button"
                role="tab"
                aria-selected={activeGroup === id}
                aria-controls={`faq-panel-${id}`}
                tabIndex={activeGroup === id ? 0 : -1}
                onClick={() => setActiveGroup(id)}
                onKeyDown={(event) => navigate(event, index)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="faq__panels">
            {faq.groups.map(({ id }) => (
              <QuestionList
                key={id}
                questions={items.filter((item) => item.group === id)}
                id={`faq-panel-${id}`}
                role="tabpanel"
                aria-labelledby={`faq-tab-${id}`}
                aria-hidden={activeGroup !== id}
                inert={activeGroup !== id}
              />
            ))}
          </div>
        </div>

        {hasSupport && (
          <aside className="card faq__support" aria-labelledby="faq-support-title">
            <span className="icon-tile"><Icon name="mail" size={22} /></span>
            <h3 id="faq-support-title">{faq.support.title}</h3>
            <p>{faq.support.description}</p>
            <Button href={`mailto:${supportEmail}`} size="sm" variant="secondary">{faq.support.action}</Button>
          </aside>
        )}
      </div>
    </Section>
  );
}

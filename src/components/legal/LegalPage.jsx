import ui from '../../content/legal/_ui.json';
import LegalShell from './LegalShell.jsx';
import { LegalSection, LegalText, LegalToc, slugify } from './LegalBlocks.jsx';

/** A structured legal document (title, optional intro, sections). Text is verbatim from the app. */
export default function LegalPage({ doc }) {
  return (
    <LegalShell current={doc.slug}>
      <h1 className="legal__title">{doc.title}</h1>
      {doc.showLastUpdated ? (
        <p className="legal__updated">
          {ui.lastUpdatedLabel} <LegalText text="{{legal.lastUpdated}}" />
        </p>
      ) : null}
      {doc.intro ? (
        <p className="legal__intro">
          <LegalText text={doc.intro} />
        </p>
      ) : null}
      <LegalToc sections={doc.sections} label={ui.tocLabel} />
      {doc.sections.map((section, i) => (
        <LegalSection key={i} section={section} id={slugify(section.heading || '', i)} />
      ))}
    </LegalShell>
  );
}

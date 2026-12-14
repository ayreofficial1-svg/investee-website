import ui from '../../content/legal/_ui.json';
import LegalShell from './LegalShell.jsx';
import { LegalSection, LegalToc, slugify } from './LegalBlocks.jsx';

/** A structured legal document (title, optional intro, sections). Text is verbatim from the app. */
export default function LegalPage({ doc }) {
  return (
    <LegalShell doc={doc}>
      <LegalToc sections={doc.sections} label={ui.tocLabel} />
      <div className="legal__body">
        {doc.sections.map((section, i) => {
          const id = slugify(section.heading || '', i);
          return <LegalSection key={id} section={section} id={id} />;
        })}
      </div>
    </LegalShell>
  );
}

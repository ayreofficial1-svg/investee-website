import access from '../../content/access.json';
import Section from '../layout/Section.jsx';

export default function Access() {
  return (
    <Section id="access" title={access.heading}>
      <p className="access__body">{access.body}</p>
    </Section>
  );
}

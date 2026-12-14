import layout from '../../content/layout.json';

export default function SkipLink() {
  return (
    <a className="skip-link" href="#main">
      {layout.skipLink}
    </a>
  );
}

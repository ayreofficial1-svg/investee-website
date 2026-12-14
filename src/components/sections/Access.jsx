import access from '../../content/access.json';

export default function Access() {
  return (
    <aside id="access" className="access" aria-labelledby="access-title" tabIndex={-1}>
      <h3 id="access-title">{access.heading}</h3>
      <p>{access.body}</p>
    </aside>
  );
}

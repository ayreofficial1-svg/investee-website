import access from '../../content/access.json';
import Button from '../ui/Button.jsx';
import Icon from '../ui/Icon.jsx';
import StoreBadges from '../ui/StoreBadges.jsx';

export default function Access({ mobile }) {
  return (
    <aside id="access" className="access" aria-labelledby="access-title" tabIndex={-1}>
      <div>
        <h3 id="access-title">{access.heading}</h3>
        <p>{access.body}</p>
        <p>{access.billing}</p>
      </div>
      {mobile ? (
        <div className="access__stores">
          <strong>{access.action}</strong>
          <StoreBadges size="compact" />
        </div>
      ) : (
        <Button href="#download" size="sm">
          {access.action}<Icon name="arrow" size={17} />
        </Button>
      )}
    </aside>
  );
}

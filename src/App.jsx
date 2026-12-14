import site from './config/site.config.json';
import NeedsFlag from './components/ui/NeedsFlag.jsx';
import markDark160 from './assets/img/investee-mark-on-dark-160.webp';
import markDark320 from './assets/img/investee-mark-on-dark-320.webp';
import markLight160 from './assets/img/investee-mark-on-light-160.webp';
import markLight320 from './assets/img/investee-mark-on-light-320.webp';

// Temporary Phase 1 placeholder. Replaced by Header → Hero → … → Footer in Phase 2+.
export default function App() {
  return (
    <main className="placeholder">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcSet={`${markDark160} 160w, ${markDark320} 320w`} sizes="160px" />
        <img
          src={markLight160}
          srcSet={`${markLight160} 160w, ${markLight320} 320w`}
          sizes="160px"
          width="160"
          height="118"
          alt={`${site.name} logo`}
        />
      </picture>
      <h1>Site under construction</h1>
      <p>
        <NeedsFlag value={site.tagline} />
      </p>
    </main>
  );
}

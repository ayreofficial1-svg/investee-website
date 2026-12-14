import { useEffect, useState } from 'react';
import layout from '../../content/layout.json';
import Button from '../ui/Button.jsx';
import Icon from '../ui/Icon.jsx';

export default function MobileAction() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById('top');
    const download = document.getElementById('download');
    const narrow = window.matchMedia('(max-width: 679px)');
    if (!hero || !download || !('IntersectionObserver' in window)) return undefined;

    const update = () => {
      const pastHero = hero.getBoundingClientRect().bottom <= 0;
      const beforeDownload = download.getBoundingClientRect().top >= window.innerHeight;
      setVisible(narrow.matches && pastHero && beforeDownload);
    };
    const observer = new IntersectionObserver(update);
    observer.observe(hero);
    observer.observe(download);
    narrow.addEventListener('change', update);
    update();

    return () => {
      observer.disconnect();
      narrow.removeEventListener('change', update);
    };
  }, []);

  const action = layout.download;
  if (!visible) return null;

  return (
    <aside className="mobile-action" aria-label={layout.mobileActionLabel}>
      <Button href={action.href} size="sm">
        {action.label}<Icon name="arrow" size={17} />
      </Button>
    </aside>
  );
}

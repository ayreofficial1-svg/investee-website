import { useState } from 'react';
import cta from '../../content/cta.json';
import layout from '../../content/layout.json';
import { preferredStore } from '../../lib/stores.js';
import Button from './Button.jsx';
import Icon from './Icon.jsx';
import Sheet from './Sheet.jsx';
import StoreBadges from './StoreBadges.jsx';

export default function TrialButton({ pulse = false }) {
  const [open, setOpen] = useState(false);
  const [touched, setTouched] = useState(false);

  return (
    <>
      <Button
        className={pulse && !touched ? 'trial-button trial-button--pulse' : 'trial-button'}
        href={preferredStore?.url}
        aria-haspopup={preferredStore ? undefined : 'dialog'}
        onPointerDown={() => setTouched(true)}
        onClick={() => {
          setTouched(true);
          if (!preferredStore) setOpen(true);
        }}
      >
        {cta.action}<Icon name="arrow" size={20} />
      </Button>
      {open && (
        <Sheet title={cta.chooser} closeLabel={layout.closeStoresLabel} onClose={() => setOpen(false)}>
          <StoreBadges />
          <p className="mobile-sheet__terms">{cta.terms}</p>
        </Sheet>
      )}
    </>
  );
}

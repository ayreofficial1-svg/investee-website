import { useId, useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import Icon from './Icon.jsx';

export default function Sheet({ title, closeLabel, onClose, className = '', children }) {
  const dialog = useRef(null);
  const id = useId();

  useLayoutEffect(() => {
    const node = dialog.current;
    node.showModal();
    return () => node.close();
  }, []);

  return createPortal(
    <dialog
      ref={dialog}
      className={`mobile-sheet ${className}`.trim()}
      aria-labelledby={id}
      onClose={(event) => {
        // Strict Mode can reopen the dialog before a queued close event arrives.
        if (!event.currentTarget.open) onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget || event.target.closest('a[href]')) {
          event.currentTarget.close();
        }
      }}
    >
      <div className="mobile-sheet__body">
        <div className="mobile-sheet__heading">
          <h2 id={id}>{title}</h2>
          <button type="button" className="sheet-close" onClick={() => dialog.current.close()} aria-label={closeLabel}>
            <Icon name="close" size={22} />
          </button>
        </div>
        {children}
      </div>
    </dialog>,
    document.body,
  );
}

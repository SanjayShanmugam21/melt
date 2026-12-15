import { useEffect } from 'react';
import { FiX } from 'react-icons/fi';

export default function Modal({ title, children, onClose, className = '' }) {
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.classList.add('modal-open');
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('modal-open');
    };
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className={`modal-panel ${className}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close dialog">
          <FiX />
        </button>
        <h2 id="modal-title" className="sr-only">{title}</h2>
        {children}
      </section>
    </div>
  );
}

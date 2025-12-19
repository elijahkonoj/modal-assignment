//import { createPortal } from "react-dom";
import { useEffect, useRef } from 'react'
import './Modal.css'    

function Modal({ isOpen, onClose, title, children }) {

  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);
  const lastFocusedElementRef = useRef(null);


  useEffect(() => {
    if (!isOpen) return;

    // Save the last focused element
    lastFocusedElementRef.current = document.activeElement;

    // Disable background scroll
    document.body.style.overflow = "hidden";

    // Focus the close button when modal opens
    closeButtonRef.current?.focus();

    // Handle Escape key & focus trapping
    function handleKeyDown(e) {
      if (e.key === "Escape") {
        onClose();
      }

      if (e.key === "Tab") {
        trapFocus(e);
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      // Restore focus
      lastFocusedElementRef.current?.focus();

      // Restore scroll
      document.body.style.overflow = "";

      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  function trapFocus(e) {
    const focusableElements = modalRef.current.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );

    const first = focusableElements[0];
    const last = focusableElements[focusableElements.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  if (!isOpen) return null;

  return (
      <div
      className="modal-overlay"
      onClick={onClose}
      aria-hidden="true"
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
      >
        <header className="modal-header">
          <h2 id="modal-title">{title}</h2>
          <button
            ref={closeButtonRef}
            className="modal-close"
            onClick={onClose}
            aria-label="Close dialog"
          >
            Close
            <span className="visually-hidden">
              Close modal dialog
            </span>
          </button>
        </header>

        <div className="modal-content">
            {children}
        </div>
          </div>
    </div>
  );
}
export default Modal;
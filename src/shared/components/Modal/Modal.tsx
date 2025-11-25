import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import "./Modal.scss";

export interface ModalProps {
  /** Whether the modal is open */
  isOpen: boolean;
  /** Optional close handler - if not provided, modal can only be closed via children */
  onClose?: () => void;
  /** Content to display in the modal */
  children: ReactNode;
  /** Optional className for the modal wrapper */
  className?: string;
  /** Optional className for the modal content */
  contentClassName?: string;
  /** Optional aria-labelledby for accessibility */
  ariaLabelledBy?: string;
  /** Optional aria-describedby for accessibility */
  ariaDescribedBy?: string;
  /** Whether clicking the backdrop should close the modal (default: true) */
  closeOnBackdropClick?: boolean;
  /** Whether pressing Escape should close the modal (default: true) */
  closeOnEscape?: boolean;
  /** Custom portal container (defaults to document.body) */
  container?: HTMLElement;
  /** Custom close button text/icon */
  closeButton?: ReactNode;
  /** Show/hide default close button (default: true) */
  showCloseButton?: boolean;
}

export function Modal({
  isOpen,
  onClose,
  children,
  className = "",
  contentClassName = "",
  ariaLabelledBy,
  ariaDescribedBy,
  closeOnBackdropClick = true,
  closeOnEscape = true,
  container,
  closeButton = "✕",
  showCloseButton = true,
}: ModalProps) {
  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (closeOnBackdropClick && onClose && e.target === e.currentTarget) {
      onClose();
    }
  };

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (closeOnEscape && e.key === "Escape" && isOpen && onClose) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose, closeOnEscape]);

  if (!isOpen) return null;

  const modalContent = (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <div
      className={`modal ${className}`.trim()}
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby={ariaLabelledBy}
      aria-describedby={ariaDescribedBy}
    >
      <div className={`modal__content ${contentClassName}`.trim()}>
        {showCloseButton && onClose && (
          <button className="modal__close" onClick={onClose} aria-label="Close modal" type="button">
            {closeButton}
          </button>
        )}
        {children}
      </div>
    </div>
  );

  return createPortal(modalContent, container ?? document.body);
}

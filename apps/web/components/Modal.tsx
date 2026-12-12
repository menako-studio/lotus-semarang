"use client";

import { useEffect, useRef } from "react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  /** id of the element that names the dialog, or a plain label. */
  labelledBy?: string;
  label?: string;
  /** Classes for the full-screen <dialog>; it is a flex container while open. */
  className?: string;
  children: React.ReactNode;
}

/**
 * Native modal <dialog>. showModal() gives us, for free: focus moved inside,
 * the rest of the page made inert (focus cannot leave), Esc to close, and
 * focus returned to the opener on close. We add a page scroll lock and
 * close-on-backdrop-click. React state stays the single source of truth:
 * Esc fires `cancel`, which we turn into onClose().
 */
export function Modal({ open, onClose, labelledBy, label, className = "", children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [open]);

  // Close the native dialog if the component unmounts while open.
  useEffect(() => () => ref.current?.close(), []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      aria-label={labelledBy ? undefined : label}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        // A click on the dialog box itself (not its content) is a backdrop click.
        if (e.target === e.currentTarget) onClose();
      }}
      className={`modal ${className}`}
    >
      {open ? children : null}
    </dialog>
  );
}

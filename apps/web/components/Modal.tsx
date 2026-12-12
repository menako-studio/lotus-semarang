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
  const pressedOnBackdrop = useRef(false);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      // Browsers without <dialog> support (Safari < 15.4) get a plain open dialog.
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    }
    if (!open && dialog.open) {
      if (typeof dialog.close === "function") dialog.close();
      else dialog.removeAttribute("open");
    }
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      aria-label={labelledBy ? undefined : label}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onMouseDown={(e) => {
        pressedOnBackdrop.current = e.target === e.currentTarget;
      }}
      onClick={(e) => {
        // Backdrop click = press AND release on the dialog box itself; dragging a
        // text selection out of the content must not close it.
        if (e.target === e.currentTarget && pressedOnBackdrop.current) onClose();
        pressedOnBackdrop.current = false;
      }}
      className={`modal ${className}`}
    >
      {open ? children : null}
    </dialog>
  );
}

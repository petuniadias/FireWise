import { useEffect, useId } from "react";
import { createPortal } from "react-dom";
import Card from "./Card";

// Open modals, the last one being on top
const openModals = [];

// While any modal is open the page behind it can't be clicked or reached with Tab
const updatePage = () => {
  document.getElementById("root").inert = openModals.length > 0;
};

// With dismissible={false} the player can't leave through Escape or the backdrop
function Modal({ onClose, dismissible = true, label, children }) {
  const id = useId();

  useEffect(() => {
    openModals.push(id);
    updatePage();
    return () => {
      openModals.splice(openModals.indexOf(id), 1);
      updatePage();
    };
  }, [id]);

  useEffect(() => {
    if (!dismissible) return;
    const onKey = (e) => {
      if (e.key === "Escape" && openModals.at(-1) === id) onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [id, dismissible, onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={dismissible ? onClose : undefined}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={label}
        className="w-full max-w-md max-h-full overflow-y-auto bg-surface text-ink"
        onClick={(e) => e.stopPropagation()}
      >
        <Card className="border-primary flex flex-col gap-6">{children}</Card>
      </div>
    </div>,
    document.body
  );
}

export default Modal;

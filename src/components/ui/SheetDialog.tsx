import { useEffect, useRef, type ReactNode } from "react";

type SheetDialogProps = {
  title: string;
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
};

/** daisyUI modal: a bottom sheet on phones, a side panel on larger screens */
export default function SheetDialog({ title, isOpen, onClose, children }: SheetDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <dialog ref={dialogRef} onClose={onClose} aria-label={title} className="modal modal-bottom md:modal-end">
      <div className="modal-box space-y-5 md:h-dvh md:max-h-dvh md:w-96 md:rounded-none">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl">{title}</h2>
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Close
          </button>
        </div>
        {children}
      </div>

      <form method="dialog" className="modal-backdrop">
        <button>Close</button>
      </form>
    </dialog>
  );
}

import { useRef, useEffect, type ReactNode } from "react";
import { X } from "lucide-react";
import { website } from "../content/site";
export function Modal({ children, close }: { children: ReactNode; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    const title = dialog.querySelector("h2");
    if (title) {
      title.id = "modal-title";
      dialog.setAttribute("aria-labelledby", title.id);
    }
    dialog.showModal();
    const restore = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = restore;
      dialog.close();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={website}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="modal-inner">
        <button type="button" className="close" aria-label="Close" onClick={close}>
          <X size={20} />
        </button>
        {children}
      </div>
    </dialog>
  );
}

export function Heading({ icon, title, sub }: { icon: ReactNode; title: string; sub?: string }) {
  return (
    <div className="modal-heading">
      <span className="tool-icon">{icon}</span>
      <div>
        <h2>{title}</h2>
        {sub && <p>{sub}</p>}
      </div>
    </div>
  );
}

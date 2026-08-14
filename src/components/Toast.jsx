import { useEffect } from "react";
import { useBag } from "../hooks/BagContext";
import "./Toast.css";

export default function Toast() {
  const { toast, clearToast } = useBag();

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(clearToast, 2600);
    return () => clearTimeout(timer);
  }, [toast, clearToast]);

  if (!toast) return null;

  return (
    <div className="toast" role="status" aria-live="polite">
      <span className="toast__dot" aria-hidden="true" />
      {toast.message}
    </div>
  );
}

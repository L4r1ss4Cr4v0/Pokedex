import { useSyncExternalStore } from "react";
import { isDatabaseStarting, subscribeSlow } from "../services/api";
import "../css/SlowServerNotice.css";

export default function SlowServerNotice() {
  const visible = useSyncExternalStore(subscribeSlow, isDatabaseStarting);

  if (!visible) return null;

  return (
    <div className="slow-notice" role="status" aria-live="polite">
      <span className="slow-notice-spinner" aria-hidden="true" />
      Iniciando banco de dados
    </div>
  );
}

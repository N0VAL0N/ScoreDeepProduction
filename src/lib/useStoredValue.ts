import { useSyncExternalStore } from "react";

/**
 * Чтение значения из localStorage без `setState` в эффектах
 * (правило `react-hooks/set-state-in-effect` из React 19 не даёт так делать).
 *
 * Значения реактивны: обновляются при событии `storage` (другие вкладки)
 * и при `notifyStoredChange()` (запись из этого же окна — `login`/`logout`).
 */

const CHANGE_EVENT = "scoredeep:storage";
const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  const notify = () => onChange();

  window.addEventListener("storage", notify);
  window.addEventListener(CHANGE_EVENT, notify);

  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", notify);
    window.removeEventListener(CHANGE_EVENT, notify);
  };
}

/** Сообщить подписчикам, что localStorage изменён вручную */
export function notifyStoredChange() {
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function useStoredValue(key: string, fallback: string | null = null): string | null {
  return useSyncExternalStore(
    subscribe,
    () => {
      try {
        return window.localStorage.getItem(key) ?? fallback;
      } catch {
        return fallback;
      }
    },
    () => fallback,
  );
}

import { useEffect, useRef } from "react";

type CloseWatcherLike = { onclose: (() => void) | null; destroy: () => void };
declare global {
  interface Window {
    CloseWatcher?: new () => CloseWatcherLike;
  }
}

/**
 * Predictive back: while a panel (search, menu, chat) is open, the Android back
 * gesture or button closes the panel instead of leaving the page. Uses the
 * browser's CloseWatcher API where available; the Escape key works everywhere.
 */
export function useCloseOnBack(open: boolean, close: () => void) {
  const closeRef = useRef(close);
  closeRef.current = close;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRef.current();
    };
    window.addEventListener("keydown", onKey);

    let watcher: CloseWatcherLike | null = null;
    try {
      if (window.CloseWatcher) {
        watcher = new window.CloseWatcher();
        watcher.onclose = () => closeRef.current();
      }
    } catch {
      watcher = null;
    }

    return () => {
      window.removeEventListener("keydown", onKey);
      watcher?.destroy();
    };
  }, [open]);
}

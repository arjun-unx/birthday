"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

interface PrintCtx {
  print: (node: ReactNode, title?: string) => void;
}
const Ctx = createContext<PrintCtx>({ print: () => {} });

/**
 * Renders a printable node into #print-root and opens the browser print dialog.
 * The print stylesheet (globals.css) hides everything else, so only the letter,
 * frame or card is printed — no navigation, buttons or ink-heavy backgrounds.
 */
export function PrintProvider({ children }: { children: ReactNode }) {
  const [node, setNode] = useState<ReactNode>(null);
  const [mounted, setMounted] = useState(false);
  const [pending, setPending] = useState<string | null>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (pending === null || !node) return;
    const prevTitle = document.title;
    document.title = pending || prevTitle;
    // wait for fonts + layout before opening the dialog
    const t = setTimeout(async () => {
      try {
        await document.fonts?.ready;
      } catch {
        /* ignore */
      }
      window.print();
      document.title = prevTitle;
      setPending(null);
    }, 150);
    return () => clearTimeout(t);
  }, [pending, node]);

  const print = useCallback((n: ReactNode, title?: string) => {
    setNode(n);
    setPending(title ?? "");
  }, []);

  return (
    <Ctx.Provider value={{ print }}>
      {children}
      {mounted &&
        createPortal(
          <div id="print-root" aria-hidden>
            {node}
          </div>,
          document.body,
        )}
    </Ctx.Provider>
  );
}

export const usePrint = () => useContext(Ctx);

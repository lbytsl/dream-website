import { useEffect, useRef, useState } from "react";

type CopyState = "idle" | "pending" | "copied" | "failed";

export default function useCopyFeedback(text: string) {
  const [status, setStatus] = useState<CopyState>("idle");
  const attempt = useRef(0);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => {
    attempt.current += 1;
    window.clearTimeout(timer.current);
  }, [text]);

  async function copy() {
    const current = ++attempt.current;
    window.clearTimeout(timer.current);
    setStatus("pending");
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
      } else {
        const { default: fallbackCopy } = await import("copy-text-to-clipboard");
        if (!fallbackCopy(text)) throw new Error("Clipboard unavailable");
      }
      if (current !== attempt.current) return;
      setStatus("copied");
      timer.current = window.setTimeout(() => setStatus("idle"), 2400);
    } catch {
      if (current === attempt.current) setStatus("failed");
    }
  }

  return { status, copy };
}

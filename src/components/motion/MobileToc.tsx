import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "@docusaurus/router";
import styles from "./MobileToc.module.css";

type TocHeading = { id: string; level: string; text: string; element: HTMLElement };

export default function MobileToc(): React.ReactNode {
  const panel = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const nextHeading = useRef<HTMLElement | null>(null);
  const [headings, setHeadings] = useState<TocHeading[]>([]);
  const [activeId, setActiveId] = useState("");
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    nextHeading.current = null;
    panel.current?.close();
    const mobile = window.matchMedia("(max-width: 996px)");
    let entries: TocHeading[] = [];
    let frame = 0;

    function updateActive() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!mobile.matches) return;
        const lastVisible = entries.filter(({ element }) => element.getBoundingClientRect().top <= 115).at(-1);
        setActiveId(lastVisible?.id ?? entries[0]?.id ?? "");
      });
    }

    function syncHeadings() {
      if (!mobile.matches) panel.current?.close();
      const next = mobile.matches ? Array.from(document.querySelectorAll<HTMLElement>(
        ".blog-post-page article .markdown :is(h2,h3)[id], article .theme-doc-markdown :is(h2,h3)[id]",
      )).map((element) => ({
        id: element.id,
        level: element.tagName,
        text: element.textContent?.replace(/#$/, "").trim() ?? "",
        element,
      })).filter((heading) => heading.text) : [];

      if (next.length !== entries.length || next.some((entry, index) =>
        entry.element !== entries[index]?.element || entry.text !== entries[index]?.text,
      )) {
        entries = next;
        setHeadings(next);
      } else if (next.length === 0) {
        setHeadings((current) => current.length ? [] : current);
      }
      updateActive();
    }

    const observer = new MutationObserver(syncHeadings);
    const content = document.querySelector(".main-wrapper");
    if (content) observer.observe(content, { childList: true, subtree: true });
    mobile.addEventListener("change", syncHeadings);
    window.addEventListener("scroll", updateActive, { passive: true });
    syncHeadings();
    return () => {
      observer.disconnect();
      mobile.removeEventListener("change", syncHeadings);
      window.removeEventListener("scroll", updateActive);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  function showDirectory() {
    const dialog = panel.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    setOpen(true);
    const current = dialog.querySelector<HTMLElement>("[aria-current=location]");
    current?.focus({ preventScroll: true });
    current?.scrollIntoView({ block: "nearest" });
  }

  function closeDirectory() {
    setOpen(false);
    const target = nextHeading.current;
    nextHeading.current = null;
    if (!target?.isConnected) {
      if (trigger.current?.getClientRects().length) trigger.current.focus();
      return;
    }
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: "start" });
    window.history.replaceState(window.history.state, "", `#${encodeURIComponent(target.id)}`);
  }

  if (headings.length === 0) return null;

  return (
    <div className={styles.root}>
      <button type="button" ref={trigger} className={styles.trigger} onClick={showDirectory}
        aria-expanded={open} aria-controls="mobile-page-toc" aria-haspopup="dialog">
        本页目录 <small>{headings.length}</small>
      </button>
      <dialog ref={panel} id="mobile-page-toc" className="dream-sheet" aria-label="本页目录" onClose={closeDirectory}>
        <header><strong>本页目录</strong><button type="button" onClick={() => panel.current?.close()}>关闭</button></header>
        <nav className={styles.list} aria-label="本页章节">
          {headings.map(({ id, level, text, element }) => (
            <a key={id} href={`#${encodeURIComponent(id)}`} aria-current={activeId === id ? "location" : undefined}
              className={level === "H3" ? styles.subItem : undefined}
              onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                nextHeading.current = element;
                panel.current?.close();
              }}>
              {text}
            </a>
          ))}
        </nav>
      </dialog>
    </div>
  );
}

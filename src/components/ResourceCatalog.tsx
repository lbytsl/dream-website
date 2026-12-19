import React, { useEffect, useRef, useState } from "react";
import Link from "@docusaurus/Link";
import { useHistory, useLocation } from "@docusaurus/router";
import styles from "./ResourceCatalog.module.css";

export type CatalogItem = {
  title: string;
  description: string;
  href: string;
  icon: string;
  tags: string[];
  quickstart?: string;
};

let previousResults: { path: string; scroll: number; href: string } | undefined;

export type CatalogSection = { id: string; label: string; href: string; items: CatalogItem[] };

export default function ResourceCatalog({ label, home, sections, category }: {
  label: string;
  home: string;
  sections: CatalogSection[];
  category?: string;
}) {
  const location = useLocation();
  const history = useHistory();
  const search = new URLSearchParams(location.search);
  const query = search.get("q") ?? "";
  const selectedTag = search.get("tag") ?? "";
  const [draft, setDraft] = useState(query);
  const composing = useRef(false);
  const filters = useRef<HTMLDialogElement>(null);
  const filterButton = useRef<HTMLButtonElement>(null);
  const searchInput = useRef<HTMLInputElement>(null);
  const activeSection = sections.find((section) => section.id === category);
  const items = activeSection?.items ?? sections.flatMap((section) => section.items);
  const tags = [...new Set(items.flatMap((item) => item.tags))];
  const terms = draft.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const results = items.filter((item) => {
    const haystack = [item.title, item.description, ...item.tags].join(" ").toLowerCase();
    return (!selectedTag || item.tags.includes(selectedTag)) && terms.every((term) => haystack.includes(term));
  });

  useEffect(() => setDraft(query), [query]);
  useEffect(() => {
    const saved = previousResults;
    if (history.action !== "POP" || saved?.path !== location.pathname + location.search) return;
    previousResults = undefined;
    const frame = requestAnimationFrame(() => {
      window.scrollTo(0, saved.scroll);
      document.getElementById(saved.href)?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [history, location.pathname, location.search]);

  function rememberPosition(event: React.MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    previousResults = { href: event.currentTarget.id, path: location.pathname + location.search, scroll: window.scrollY };
  }
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 681px)");
    const closeOnDesktop = () => { if (desktop.matches) filters.current?.close(); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  function updateSearch(nextQuery: string, tag: string) {
    const params = new URLSearchParams(location.search);
    if (nextQuery.trim()) params.set("q", nextQuery.trim());
    else params.delete("q");
    if (tag) params.set("tag", tag);
    else params.delete("tag");
    const updatedSearch = params.toString();
    if (updatedSearch !== search.toString()) {
      history.replace({ ...location, search: updatedSearch ? `?${updatedSearch}` : "" });
    }
  }

  function categoryLink(path: string) {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    return params.size ? `${path}?${params}` : path;
  }

  function clearFilters() {
    setDraft("");
    updateSearch("", "");
    searchInput.current?.focus();
  }

  const filterOptions = <>
    <option value="">全部场景</option>
    {selectedTag && !tags.includes(selectedTag) && <option value={selectedTag}>{selectedTag}</option>}
    {tags.map((tag) => <option key={tag} value={tag}>{tag}</option>)}
  </>;

  return (
    <section className={styles.catalog} aria-label={`${label}资源目录`}>
      <nav className={styles.categories} aria-label={`${label}分类`}>
        <Link to={categoryLink(home)} aria-current={activeSection ? undefined : "page"}>全部</Link>
        {sections.map((section) => (
          <Link key={section.id} to={categoryLink(section.href)} aria-current={section === activeSection ? "page" : undefined}>
            {section.label}
          </Link>
        ))}
      </nav>
      <div className={styles.toolbar}>
        <label className={styles.search}>
          <span aria-hidden="true">⌕</span>
          <input ref={searchInput} type="search" value={draft} aria-label={`搜索 ${label}`} placeholder="搜索名称、用途或技术词"
            onCompositionStart={() => { composing.current = true; }}
            onCompositionEnd={(event) => {
              composing.current = false;
              updateSearch(event.currentTarget.value, selectedTag);
            }}
            onChange={(event) => {
              setDraft(event.target.value);
              if (!composing.current) updateSearch(event.target.value, selectedTag);
            }} />
        </label>
        <select className={styles.desktopFilter} aria-label="按场景筛选" value={selectedTag}
          onChange={(event) => updateSearch(draft, event.target.value)}>{filterOptions}</select>
        <button ref={filterButton} className={styles.mobileFilter} type="button"
          aria-haspopup="dialog" onClick={() => filters.current?.showModal()}>
          {selectedTag ? "筛选（1）" : "筛选"}
        </button>
      </div>
      <dialog ref={filters} className="dream-sheet" aria-label={`${label}场景筛选`} onClose={() => {
        if (filterButton.current?.getClientRects().length) filterButton.current.focus();
      }}>
        <header><strong>按场景筛选</strong><button type="button" onClick={() => filters.current?.close()}>关闭</button></header>
        <label className={styles.sheetLabel}>
          场景
          <select value={selectedTag} onChange={(event) => updateSearch(draft, event.target.value)}>{filterOptions}</select>
        </label>
      </dialog>
      <div className={styles.summary}>
        <span role="status">{results.length} 项结果{selectedTag && ` · ${selectedTag}`}</span>
        {(draft || selectedTag) && <button type="button" onClick={clearFilters}>清除筛选</button>}
      </div>
      {results.length === 0 ? <p className={styles.empty}>没有匹配的资源。试试缩短关键词或清除筛选。</p> : (
        <ul className={styles.results}>
          {results.map((item) => (
            <li key={item.href}>
              <div className={styles.result}>
                <span className={styles.icon} aria-hidden="true">{item.icon}</span>
                <div className={styles.resultText}>
                  <Link id={item.href} className={styles.title} to={item.href} onClick={rememberPosition}>{item.title}</Link>
                  <p>{item.description}</p>
                  <span className={styles.tags}>{item.tags.join(" · ")}</span>
                </div>
                {item.quickstart && <Link id={item.quickstart} className={styles.quickstart} to={item.quickstart} onClick={rememberPosition}>安装说明 <span aria-hidden="true">→</span></Link>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

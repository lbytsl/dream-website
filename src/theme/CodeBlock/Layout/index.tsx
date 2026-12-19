import React from "react";
import BrowserOnly from "@docusaurus/BrowserOnly";
import clsx from "clsx";
import { useCodeBlockContext } from "@docusaurus/theme-common/internal";
import Container from "@theme/CodeBlock/Container";
import Content from "@theme/CodeBlock/Content";
import WordWrapButton from "@theme/CodeBlock/Buttons/WordWrapButton";
import type { Props } from "@theme/CodeBlock/Layout";
import useCopyFeedback from "@site/src/components/useCopyFeedback";
import styles from "./styles.module.css";

export default function CodeBlockLayout({ className }: Props) {
  const { metadata } = useCodeBlockContext();
  const { status, copy } = useCopyFeedback(metadata.code);
  const template = metadata.title === "Prompt 模板";
  const copyLabel = status === "copied" ? "已复制 ✓" : status === "pending" ? "正在复制…" : template ? "复制模板" : "复制代码";

  return (
    <Container as="div" className={clsx(className, metadata.className, styles.block)}>
      <div className={styles.toolbar}>
        <span>{metadata.title || (metadata.language === "text" ? "纯文本" : metadata.language) || "代码"}</span>
        <BrowserOnly>{() => (
          <div className={styles.actions}>
            <WordWrapButton />
            <button type="button" onClick={copy}>{copyLabel}</button>
          </div>
        )}</BrowserOnly>
      </div>
      {status === "copied" && <span className="sr-only" role="status">已复制到剪贴板</span>}
      {status === "failed" && (
        <label className={styles.manual}>
          <span role="status">自动复制失败，请手动复制下方原文。</span>
          <textarea rows={4} readOnly value={metadata.code} onFocus={(event) => event.currentTarget.select()} />
        </label>
      )}
      <Content />
    </Container>
  );
}

import React from "react";
import Link from "@docusaurus/Link";
import { useLocation } from "@docusaurus/router";
import OriginalBlogPostItems from "@theme-original/BlogPostItems";
import type { Props } from "@theme/BlogPostItems";

const series = [
  { href: "/blog/general-tips", label: "通用技巧", detail: "把上下文、规则与验证用到日常编码任务。" },
  { href: "/blog/codex-tips", label: "Codex 使用技巧", detail: "从第一次任务走到可验证的工程交付。" },
  { href: "/blog/workbuddy-tips", label: "WorkBuddy / CodeBuddy", detail: "按场景学习配置、Skill 和任务流程。" },
  { href: "/blog/knowledge-base/11-overview", label: "知识库架构", detail: "按资料类型和业务需求选择检索与问答方案。" },
];

export default function BlogPostItems(props: Props) {
  const { pathname } = useLocation();
  const isBlogHome = /^\/blog\/?$/.test(pathname);
  return (
    <>
      {isBlogHome && (
        <header className="dream-journal-index">
          <h1>技术文章</h1>
          <h2>系列学习</h2>
          <ul>
            {series.map((item) => <li key={item.href}><Link to={item.href}>{item.label}</Link><p>{item.detail}</p></li>)}
          </ul>
          <h2>最近发布</h2>
        </header>
      )}
      <OriginalBlogPostItems {...props} />
    </>
  );
}

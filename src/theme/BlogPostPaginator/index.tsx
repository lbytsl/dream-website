import React from "react";
import Link from "@docusaurus/Link";
import { useBlogPost } from "@docusaurus/plugin-content-blog/client";
import OriginalBlogPostPaginator from "@theme-original/BlogPostPaginator";
import PaginatorNavLink from "@theme/PaginatorNavLink";
import type { Props } from "@theme/BlogPostPaginator";

export default function BlogPostPaginator(props: Props): React.ReactNode {
  const { metadata } = useBlogPost();
  const series = metadata.permalink.match(/\/blog\/(general-tips|codex-tips|workbuddy-tips)\//)?.[1];
  if (!series) {
    return <OriginalBlogPostPaginator {...props} />;
  }
  const { prevItem, nextItem } = props;

  return (
    <div className="dream-course-nav">
      {(prevItem || nextItem) && (
        <nav className="pagination-nav docusaurus-mt-lg" aria-label="课程导航">
          {prevItem && <PaginatorNavLink {...prevItem} subLabel="上一课" />}
          {nextItem && <PaginatorNavLink {...nextItem} subLabel="下一课" isNext />}
        </nav>
      )}
      <Link to={`/blog/${series}`}>返回系列目录</Link>
    </div>
  );
}

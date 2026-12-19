import Link from "@docusaurus/Link";
import React, { useEffect, useRef, useState } from "react";
import Layout from "@theme/Layout";
import Translate from "@docusaurus/Translate";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import styles from "./about.module.css";
import studio from "../css/studio.module.css";
import useBaseUrl from "@docusaurus/useBaseUrl";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP);
}

const skillCategories = [
  {
    category: "ai",
    title: "AI 工程化",
    items: [
      { name: "Spring AI", desc: "会话记忆、RAG 知识库、Tool Calling、MCP 协议" },
      { name: "LangChain / LangGraph", desc: "AI 工作流编排、多模型接入、Agent 任务链路" },
      { name: "Prompt Engineering", desc: "角色定义、思维链、少样本学习、结构化输出" },
      { name: "RAG 系统", desc: "知识库构建、向量检索、上下文增强、引用追溯" }
    ],
  },
  {
    category: "backend",
    title: "后端技术",
    items: [
      { name: "Java + Spring Boot 3", desc: "企业级后端开发，Spring Cloud Alibaba 微服务架构" },
      { name: "Python + FastAPI", desc: "高性能 RESTful API 及 AI 应用后端服务" },
      { name: "MySQL + Redis", desc: "数据库设计、索引优化、缓存方案、消息队列" },
      { name: "Docker + Linux", desc: "容器化部署、服务器运维与环境管理" },
    ],
  },
  {
    category: "frontend",
    title: "前端技术",
    items: [
      { name: "Vue 3 生态", desc: "Pinia、Element Plus、Vite，单页应用与后台管理系统" },
      { name: "React + TypeScript", desc: "组件化开发、Hooks、状态管理与类型安全" },
      { name: "UniApp 多端开发", desc: "微信小程序、Android/iOS 双端 APP 开发与上线" },
      { name: "Tailwind CSS", desc: "实用优先的 CSS 框架，高效构建现代化界面" },
    ],
  },
  {
    category: "engineering",
    title: "工程能力",
    items: [
      { name: "RBAC 权限体系", desc: "动态权限、数据分级、SaaS 多租户架构" },
      { name: "支付集成", desc: "微信支付、支付宝开放平台，回调验签与安全防护" },
      { name: "实时通信", desc: "WebSocket、SSE 流式推送、Redis Streams 异步处理" },
      { name: "AI 辅助开发", desc: "Cursor、Trae、Claude Code、Codex 等工具深度使用" },
    ],
  },
];

const skillIcons: Record<string, React.ReactNode> = {
  ai: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <circle cx="12" cy="12" r="3" />
      <line x1="12" y1="2" x2="12" y2="4" /><line x1="12" y1="20" x2="12" y2="22" />
      <line x1="20" y1="12" x2="22" y2="12" /><line x1="2" y1="12" x2="4" y2="12" />
    </svg>
  ),
  backend: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="8" rx="2" />
      <rect x="2" y="13" width="20" height="8" rx="2" />
      <circle cx="6" cy="7" r="1" fill="currentColor" stroke="none" />
      <circle cx="6" cy="17" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  frontend: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="8" height="18" rx="1" />
      <rect x="14" y="3" width="8" height="14" rx="1" />
      <line x1="6" y1="9" x2="6" y2="9.01" />
    </svg>
  ),
  engineering: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  ),
};

const openSourceProjects = [
  {
    name: "jev-chat-analyzer",
    caseHref: "/#jev-chat-analyzer",
    repo: "lbytsl/jev-chat-analyzer",
    description:
      "聊天记录分析工具，使用 Jev 识别对话中的意图与情绪，并可选调用大模型生成潜台词和回复建议。支持关系场景切换、流式分析、历史会话、追加记录与 Markdown 导出，采用 Vue 3 + FastAPI 架构。",
    href: "https://github.com/lbytsl/jev-chat-analyzer",
    language: "Python · Vue",
  },
  {
    name: "sql_to_ER",
    caseHref: "/#sql-to-er",
    repo: "lbytsl/sql_to_ER",
    description:
      "一个轻量级的 ER 图生成工具，支持直接粘贴 SQL DDL 语句自动解析为实体关系图。提供可视化画布编辑，支持批量表导入、字段编辑、连线关系调整，并可导出 PNG / SVG / PDF 等多种格式。适用于数据库设计评审、架构文档编写与团队协作。",
    href: "https://github.com/lbytsl/sql_to_ER",
    language: "Vue",
  },
  {
    name: "skills-promptops",
    caseHref: "/#promptops",
    repo: "lbytsl/skills-promptops",
    description:
      "开源 Prompt 质量工程标准 Skill，将 Prompt 从一次性文案升级为可审计、可测试、可比较、可发布的工程资产。提供质量审计（五维评估）、安全优化（逐项变更记录）、版本比较（回归检测）、测试发布（四类用例 + 门禁）以及结构化 Prompt 设计七大能力。纯 Markdown 无专有依赖，支持 Claude Code / Codex / Trae / WorkBuddy 等主流 AI Agent 平台。",
    href: "https://github.com/lbytsl/skills-promptops",
    language: "Markdown",
  },
];

function useGitHubStars(repo: string) {
  const [stars, setStars] = useState<number | null>(null);

  useEffect(() => {
    const key = `gh-stars-${repo}`;
    const ttl = 60 * 60 * 1000;

    const cached = localStorage.getItem(key);
    if (cached) {
      try {
        const { v, ts } = JSON.parse(cached);
        if (Date.now() - ts < ttl) {
          setStars(v);
          return;
        }
      } catch {}
    }

    let cancelled = false;
    fetch(`https://api.github.com/repos/${repo}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!cancelled && d?.stargazers_count != null) {
          setStars(d.stargazers_count);
          localStorage.setItem(key, JSON.stringify({ v: d.stargazers_count, ts: Date.now() }));
        }
      })
      .catch(() => {});

    return () => { cancelled = true; };
  }, [repo]);

  return stars;
}

function StarDisplay({ repo }: { repo: string }) {
  const stars = useGitHubStars(repo);

  if (stars === null) {
    return <span className={styles.projectStars}>--</span>;
  }

  return (
    <span className={styles.projectStars}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
      {stars}
    </span>
  );
}

export default function About(): React.ReactNode {
  const root = useRef<HTMLElement>(null);

  // 内容始终可见；减少动态效果时不创建动画。
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-about-copy], [data-about-social]", {
        y: 12, duration: .6, stagger: .06, ease: "expo.out", clearProps: "transform",
      });
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <Layout
      title="关于我 — AI 全栈开发工程师 | Dream"
      description="AI 全栈开发工程师 — 精通 Spring AI、LangChain/LangGraph、Prompt Engineering、RAG 知识库、MCP 协议。Java + Python 双栈，从后端到前端全覆盖 ✓ 欢迎技术交流与合作 →"
    >
      <main ref={root} className={studio.page}>
        <div className={styles.container}>
          {/* 个人介绍与公开账号入口。 */}
          <section className={styles.profile} data-about-intro>
            <img className={styles.portrait} src={useBaseUrl("/img/avatar.jpg")} alt="Dream 头像" width="104" height="104" />
            <h1 className={styles.name} data-about-name>
              <Translate id="about.name">Dream</Translate>
            </h1>
            <p className={styles.title} data-about-copy>
              <Translate id="about.tagline">全栈 AI 开发工程师</Translate>
            </p>
            <p className={styles.bio} data-about-copy>
              <Translate id="about.bio">
                热爱 AI 技术和开源，专注于 Prompt Engineering、RAG 系统和 AI 工程实践。
                致力于通过技术文章和开源项目帮助更多开发者进入 AI 开发领域。
              </Translate>
            </p>

            <div className={styles.socialLinks}>
              <a href="https://github.com/lbytsl" target="_blank" rel="noopener noreferrer" className={styles.socialLink} data-about-social>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
                GitHub
              </a>
              <a href="https://blog.csdn.net/weixin_68705666" target="_blank" rel="noopener noreferrer" className={styles.socialLink} data-about-social>
                {/* 与导航共用 CSDN 官方图标。 */}
                <img src={useBaseUrl("/img/csdn.ico")} width="20" height="20" alt="" />
                CSDN
              </a>
            </div>
          </section>

          {/* 按能力领域组织清单。 */}
          <section className={styles.section} data-about-section>
            <h2 className={styles.sectionTitle} data-about-section-title>核心能力</h2>
            <div className={styles.skillGrid} data-about-section-content data-about-skill-grid>
              {skillCategories.map((cat) => (
                <div key={cat.category} className={styles.skillCategory} data-category={cat.category} data-about-card>
                  <div className={styles.skillCategoryHeader}>
                    <span className={styles.skillCategoryIcon}>
                      {skillIcons[cat.category]}
                    </span>
                    <h3 className={styles.skillCategoryTitle}>{cat.title}</h3>
                  </div>
                  <ul className={styles.skillList}>
                    {cat.items.map((item) => (
                      <li key={item.name} className={styles.skillItem}>
                        <span className={styles.skillName}>{item.name}</span>
                        <span className={styles.skillDesc}>{item.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* 真实开源项目与动态 Star。 */}
          <section className={styles.section} data-about-section>
            <h2 className={styles.sectionTitle} data-about-section-title>开源项目</h2>
            <div className={styles.projectGrid} data-about-section-content data-about-project-grid>
              {openSourceProjects.map((proj) => (
                <Link
                  key={proj.name}
                  to={proj.caseHref}
                  className={styles.projectCard}
                  data-about-project
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={styles.projectIcon}>
                    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                  </svg>
                  <div className={styles.projectInfo}>
                    <div className={styles.projectHeader}>
                      <h3 className={styles.projectName}>{proj.name}</h3>
                      <StarDisplay repo={proj.repo} />
                    </div>
                    <p className={styles.projectDesc}>{proj.description}</p>
                    <span className={styles.projectLang}>{proj.language} · 查看案例 →</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* 联系入口。 */}
          <section className={styles.section} data-about-section>
            <h2 className={styles.sectionTitle} data-about-section-title>联系方式</h2>
            <div data-about-section-content>
              <p className={styles.contactText}>
                如果你对 AI 开发有兴趣，或想交流 Prompt 工程与 Agent 开发经验，欢迎通过 GitHub 联系我。
              </p>
              <div className={styles.contactLinks}>
                <a href="https://github.com/lbytsl" target="_blank" rel="noopener noreferrer" className="button button--primary button--lg">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: 8 }}>
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                  </svg>
                  GitHub
                </a>
              </div>
            </div>
          </section>
        </div>
      </main>
    </Layout>
  );
}

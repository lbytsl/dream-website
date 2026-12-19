import React, { useRef, useState } from "react";
import Link from "@docusaurus/Link";
import useBrokenLinks from "@docusaurus/useBrokenLinks";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import stats from "../../data/stats.json";
import recentPosts from "../../data/recent-posts.json";
import styles from "./AnimatedHome.module.css";
import studio from "../../css/studio.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP);
}

const tracks = [
  { label: "PROMPT", x: "-34%", y: "-24%" },
  { label: "SKILLS", x: "36%", y: "-8%" },
  { label: "RAG", x: "-30%", y: "32%" },
  { label: "MCP", x: "31%", y: "35%" },
];

const paths = [
  { title: "读技术文章", copy: "沿着 Codex、RAG 知识库等系列，从工程决策读到具体实现。", href: "/blog", action: "浏览文章" },
  { title: "找 Prompt 模板", copy: "按绘图与文本场景查找可复制、可修改的提示词。", href: "/docs/prompt/intro", action: "进入 Prompt 库" },
  { title: "找实用 Skill", copy: "发现适合设计、开发与测试的 Skills，跟着说明完成安装。", href: "/docs/skills/intro", action: "探索 Skills" },
];

const featuredProjects = [
  {
    id: "sql-to-er",
    title: "sql_to_ER",
    outcome: "把 SQL 变成可编辑的 ER 图",
    summary: "粘贴建表语句，生成实体关系图。在画布上调整字段和连线，再导出为设计文档。",
    tags: ["数据库建模", "可视化编辑", "PNG / SVG / PDF"],
    href: "https://github.com/lbytsl/sql_to_ER",
    event: "homepage-project-sql-to-er",
  },
  {
    id: "promptops",
    title: "PromptOps",
    outcome: "让 Prompt 的质量可以验证",
    summary: "把审计、评测、回归测试和发布串成完整流程，让每次 Prompt 调整都有据可查。",
    tags: ["Prompt 审计", "版本比较", "测试与发布"],
    href: "https://github.com/lbytsl/skills-promptops",
    event: "homepage-project-promptops",
  },
  {
    id: "jev-chat-analyzer",
    title: "Jev Chat Analyzer",
    outcome: "从聊天记录中读懂意图与情绪",
    summary: "用 Jev 分析对话，按需生成潜台词与回复建议。支持历史会话、追加记录和 Markdown 导出。",
    tags: ["Jev + LLM", "Vue 3 / FastAPI", "流式分析"],
    href: "https://github.com/lbytsl/jev-chat-analyzer",
    event: "homepage-project-jev-chat-analyzer",
  },
];

const previewExamples: Record<string, { input: string; result: string; caption: string }> = {
  "sql-to-er": {
    input: "CREATE TABLE users (id INT PRIMARY KEY);\nCREATE TABLE orders (\n  id INT PRIMARY KEY,\n  user_id INT REFERENCES users(id)\n);",
    result: "识别用户、订单及一对多关系，可在画布中调整。",
    caption: "陈氏 ER 图 · 关系示意",
  },
  promptops: {
    input: "任务：根据给定文档回答问题。\n示例要求：信息不足时明确说明，并引用所用段落。",
    result: "检查输出要求，比较修改版本，再运行回归用例。",
    caption: "PromptOps · 质量流程示意",
  },
  "jev-chat-analyzer": {
    input: "A：嗯，白天被点名了，心里堵。\nB：先睡，明天我陪你去吃那家粥铺。",
    result: "界面展示情绪、意图和可选回复建议，支持导出。",
    caption: "Jev Chat Analyzer · 测试语料的实际界面",
  },
};

function ProjectPreview({ id, children }: { id: string; children: React.ReactNode }) {
  const [view, setView] = useState<"input" | "result">("result");
  const example = previewExamples[id];

  return (
    <figure className={styles.projectVisual}>
      <div className={styles.previewSwitch} role="group" aria-label={`${id} 案例视图`}>
        <button type="button" aria-pressed={view === "input"} aria-controls={`${id}-preview`} onClick={() => setView("input")}>示例输入</button>
        <button type="button" aria-pressed={view === "result"} aria-controls={`${id}-preview`} onClick={() => setView("result")}>结果示意</button>
      </div>
      <div id={`${id}-preview`} className={styles.previewBody}>
        <div key={view} className={styles.previewContent}>
          {view === "input" ? <pre>{example.input}</pre> : <>
            <div aria-hidden="true">{children}</div>
            <p>{example.result}</p>
            {id === "jev-chat-analyzer" && (
              <a className={styles.caseImageLink} href="/img/projects/jev-analysis.webp" target="_blank" rel="noopener noreferrer">查看 Jev 界面大图</a>
            )}
          </>}
        </div>
      </div>
      <figcaption className={styles.previewCaption}>{example.caption}</figcaption>
    </figure>
  );
}

export default function AnimatedHome(): React.ReactNode {
  const root = useRef<HTMLDivElement>(null);
  const latest = recentPosts[0];
  const brokenLinks = useBrokenLinks();
  for (const id of ["knowledge-paths", "featured-projects", ...featuredProjects.map((project) => project.id)]) {
    brokenLinks.collectAnchor(id);
  }

  // 首屏默认可见，只保留一次轻量位移动效，减少等待与持续动画开销。
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-hero-copy], [data-hero-actions]", {
        y: 16, duration: .65, stagger: .08, ease: "expo.out", clearProps: "transform",
      });
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <div ref={root} className={studio.page}>
      <main>
        <section className={styles.hero} aria-labelledby="home-title">
          <div className={styles.orbitScene} aria-hidden="true">
            <div className={styles.outerRing} />
            <div className={styles.innerRing} />
            <div className={styles.core}>D</div>
            {tracks.map((track) => (
              <span
                key={track.label}
                className={styles.orbitTag}
                style={{ "--x": track.x, "--y": track.y } as React.CSSProperties}
              >
                {track.label}
              </span>
            ))}
          </div>

          <div className={styles.heroContent}>
            <h1 id="home-title" className={styles.heroTitle}>
              <span className={styles.lineMask}><span>把复杂知识</span></span>
              <span className={styles.lineMask}><span className={styles.accent}>变成行动。</span></span>
            </h1>
            <p className={styles.heroCopy} data-hero-copy>
              从技术教程到 Prompt 模板和实用 Skills，找到适合当下任务的知识和工具。
            </p>
            <div className={styles.heroActions} data-hero-actions>
              <Link className={styles.primaryButton} to="#knowledge-paths">
                探索知识库 <span aria-hidden="true">↓</span>
              </Link>
              <Link className={styles.textButton} to="#featured-projects">
                查看开源项目 <span aria-hidden="true">↓</span>
              </Link>
            </div>
          </div>

        </section>

        <section id="knowledge-paths" className={styles.paths} aria-labelledby="paths-title" tabIndex={-1}>
          <div className={styles.sectionHead}>
            <h2 id="paths-title">选择你的下一步</h2>
            <p>学习一种方法、复用一个模板，或给工作流装上新工具。</p>
          </div>
          <div className={styles.pathGrid}>
            {paths.map((path) => (
              <Link key={path.title} to={path.href} className={styles.pathCard}>
                <div>
                  <h3>{path.title}</h3>
                  <p>{path.copy}</p>
                </div>
                <span className={styles.cardAction}>{path.action} <b aria-hidden="true">↗</b></span>
              </Link>
            ))}
          </div>
        </section>

        <section id="featured-projects" className={styles.projects} aria-labelledby="projects-title" tabIndex={-1}>
          <div className={styles.projectsIntro}>
            <div>
              <h2 id="projects-title">为真实场景，<br />做实用工具。</h2>
            </div>
            <p>数据库建模、Prompt 质量管理、聊天记录分析。这里记录我把具体问题做成开源工具的实践，也欢迎你参与改进。</p>
          </div>

          <div className={styles.projectStack}>
            {featuredProjects.map((project) => (
              <article
                key={project.id}
                id={project.id}
                data-project={project.id}
                className={styles.projectCard}
              >
                <div className={styles.projectBody}>
                  <div className={styles.projectInfo}>
                    <h3>{project.title}</h3>
                    <p className={styles.projectOutcome}>{project.outcome}</p>
                    <p>{project.summary}</p>
                    <div className={styles.projectTags}>
                      {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                    <a className={styles.projectAction} href={project.href} target="_blank" rel="noopener noreferrer" data-umami-event={project.event}>
                      查看 GitHub 仓库
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12" /></svg>
                    </a>
                  </div>
                  <ProjectPreview id={project.id}>
                    {project.id === "sql-to-er" ? (
                      <div className={styles.schemaPreview}>
                        {/* 陈氏记法：实体为矩形、关系为菱形、属性为椭圆，主键加下划线。 */}
                        <svg className={styles.chenDiagram} viewBox="0 0 400 240" focusable="false">
                          <g className={styles.chenLines}>
                            <path d="M85 66v34M85 144v30M315 66v34M315 144v30M130 122h33M237 122h33" />
                          </g>
                          <g className={styles.chenAttributes}>
                            <ellipse cx="85" cy="44" rx="56" ry="22" />
                            <ellipse cx="85" cy="196" rx="56" ry="22" />
                            <ellipse cx="315" cy="44" rx="56" ry="22" />
                            <ellipse cx="315" cy="196" rx="56" ry="22" />
                          </g>
                          <g className={styles.chenEntities}>
                            <rect x="40" y="100" width="90" height="44" />
                            <rect x="270" y="100" width="90" height="44" />
                            <polygon points="200,87 237,122 200,157 163,122" />
                          </g>
                          <g className={styles.chenLabels}>
                            <text x="85" y="44" className={styles.chenKey}>用户ID</text>
                            <text x="85" y="196">姓名</text>
                            <text x="315" y="44" className={styles.chenKey}>订单ID</text>
                            <text x="315" y="196">金额</text>
                            <text x="85" y="122">用户</text>
                            <text x="200" y="122">下单</text>
                            <text x="315" y="122">订单</text>
                            <text x="147" y="107" className={styles.chenCardinality}>1</text>
                            <text x="254" y="107" className={styles.chenCardinality}>N</text>
                          </g>
                        </svg>
                      </div>
                    ) : project.id === "promptops" ? (
                      <div className={styles.promptPreview}>
                        <div><span>01</span><b>AUDIT</b><i>质量审计</i></div>
                        <div><span>02</span><b>COMPARE</b><i>版本比较</i></div>
                        <div><span>03</span><b>RELEASE</b><i>测试发布</i></div>
                      </div>
                    ) : (
                      <img className={styles.caseImage} src="/img/projects/jev-analysis.webp" alt="" width="386" height="537" loading="lazy" />
                    )}
                  </ProjectPreview>
                </div>
              </article>
            ))}
          </div>
          <div className={styles.projectCta}>
            <p>有 AI 产品、知识库或自动化工作流想法？</p>
            <Link to="/cooperation" data-umami-event="homepage-projects-cooperation">聊聊如何落地 <span>→</span></Link>
          </div>
        </section>

        <section className={styles.latest}>
          <div className={styles.latestVisual}>
            <img src={latest.cover} alt={`${latest.title}文章封面`} width="1792" height="768" loading="lazy" />
          </div>
          <div className={styles.latestCopy}>
            <h2>{latest.title}</h2>
            <p>{latest.description}</p>
            <Link to={`/blog/${latest.slug}`} className={styles.inlineLink}>阅读全文 <span>→</span></Link>
          </div>
        </section>

        <section className={styles.metrics} aria-label="内容数据">
          <div><strong>{stats.articles}</strong><span>篇深度文章</span></div>
          <div><strong>{stats.prompts}</strong><span>个 Prompt 模板</span></div>
          <div><strong>{stats.skills}</strong><span>项实用 Skills</span></div>
          <p>持续更新，<br />只留下真正有用的内容。</p>
        </section>

        <section className={styles.closing}>
          <div>
            <h2>下一次突破，<br />从一个好问题开始。</h2>
            <Link className={styles.primaryButton} to="/docs/prompt/intro">打开知识库 <span aria-hidden="true">↗</span></Link>
          </div>
        </section>
      </main>
    </div>
  );
}

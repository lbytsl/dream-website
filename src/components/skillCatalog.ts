import type { CatalogItem, CatalogSection } from "./ResourceCatalog";

type CategoryType = "discovery" | "design" | "engineering" | "cloudCreative";
const skillData: Record<CategoryType, CatalogItem[]> = {
  discovery: [
    { title: "Find Skills", description: "从开放生态中搜索、评估并安装适合任务的 Skill。", href: "/docs/skills/discovery/find-skills", icon: "⌕", tags: ["技能发现", "搜索", "工具"] },
    { title: "Agent Browser", description: "为 Agent 提供网页导航、读取、点击、输入和截图能力。", href: "/docs/skills/discovery/agent-browser", icon: "◎", tags: ["浏览器", "自动化", "测试"] },
  ],
  design: [
    { title: "Frontend Design", description: "生成更有辨识度、更接近成品的 Web 页面与组件。", href: "/docs/skills/design/frontend-design", icon: "✦", tags: ["前端设计", "UI", "组件"] },
    { title: "Web Design Guidelines", description: "按现代设计准则检查界面质量、可用性与一致性。", href: "/docs/skills/design/web-design-guidelines", icon: "◇", tags: ["设计审查", "响应式", "可访问性"] },
    { title: "Impeccable", description: "为 AI 编码助手补充设计语言，持续审查和打磨界面、排版与交互。", href: "/docs/skills/design/impeccable", icon: "I", tags: ["界面打磨", "设计审查", "UI"] },
  ],
  engineering: [
    { title: "Vercel React Best Practices", description: "Vercel 工程团队整理的 React 与 Next.js 性能实践。", href: "/docs/skills/engineering/react-best-practices", icon: "R", tags: ["React", "Next.js", "性能"] },
    { title: "Improve Codebase Architecture", description: "分析代码结构和依赖，提出渐进式架构改进方案。", href: "/docs/skills/engineering/improve-codebase-architecture", icon: "⌘", tags: ["架构", "重构", "代码质量"] },
    { title: "Test-Driven Development", description: "通过红—绿—重构循环，以测试驱动功能实现。", href: "/docs/skills/engineering/tdd", icon: "✓", tags: ["TDD", "测试", "回归"] },
    { title: "PromptOps", description: "对 Prompt 进行质量审计、安全优化、版本比较与发布测试。", href: "/docs/skills/engineering/prompt-ops", icon: "P", quickstart: "/docs/skills/engineering/prompt-ops/quickstart#平台接入方式", tags: ["Prompt 工程", "质量审计", "测试"] },
  ],
  cloudCreative: [
    { title: "Microsoft Foundry", description: "Microsoft 官方 Azure Skill，辅助构建和管理 AI 应用。", href: "/docs/skills/cloud/microsoft-foundry", icon: "☁", tags: ["Azure", "AI 应用", "云服务"] },
    { title: "AI Image Generation", description: "为 Agent 接入 AI 图像生成和视觉素材工作流。", href: "/docs/skills/creative/ai-image-generation", icon: "◈", tags: ["图像生成", "视觉", "创意"] },
    { title: "Remotion Best Practices", description: "使用 React 代码创建稳定、可渲染的程序化视频。", href: "/docs/skills/creative/remotion-best-practices", icon: "▶", tags: ["Remotion", "视频", "React"] },
  ],
};

function withInstallation(items: CatalogItem[]): CatalogItem[] {
  return items.map((item) => ({ ...item, quickstart: item.quickstart ?? `${item.href}#安装` }));
}

export const skillSections: CatalogSection[] = [
  { id: "discovery", label: "发现与自动化", href: "/docs/skills/discovery", items: withInstallation(skillData.discovery) },
  { id: "design", label: "设计与前端", href: "/docs/skills/design", items: withInstallation(skillData.design) },
  { id: "engineering", label: "工程质量", href: "/docs/skills/engineering", items: withInstallation(skillData.engineering) },
  { id: "cloudCreative", label: "云与创意", href: "/docs/skills/cloud-creative", items: withInstallation(skillData.cloudCreative) },
];

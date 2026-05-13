export type OutcomeCategory = "Course Learning" | "Research" | "Global" | "Competition" | "Builder";

export type Outcome = {
  title: string;
  track: OutcomeCategory;
  description: string;
  outputType: string;
  team: string;
  tags: string[];
  href: string;
};

export const outcomeFilters = ["All", "Course Learning", "Research", "Global", "Competition", "Builder"] as const;

export const outcomes: Outcome[] = [
  {
    title: "概率论 AI 错题复盘系统",
    track: "Course Learning",
    description: "一个帮助学生按错因分类、生成相似题并制定复习计划的 AI 学习工作流。",
    outputType: "Notion Knowledge Base / Prompt Template",
    team: "Course Learning Group",
    tags: ["课内学习", "错题复盘", "期末复习"],
    href: "#replace-with-case-link"
  },
  {
    title: "宏观经济学结构化知识地图",
    track: "Course Learning",
    description: "将课程大纲、课件和笔记整理为模块化知识系统，支持复习和答疑。",
    outputType: "Knowledge Map / Study Notes",
    team: "Course Learning Group",
    tags: ["知识地图", "经济学", "复习系统"],
    href: "#replace-with-case-link"
  },
  {
    title: "AI in Education Research Brief",
    track: "Research",
    description: "关于 AI 赋能大学课程学习的研究综述与初步 proposal。",
    outputType: "Research Brief / Proposal",
    team: "Research Sprint",
    tags: ["Research", "Proposal", "AI Education"],
    href: "#replace-with-case-link"
  },
  {
    title: "Global Portfolio Starter Page",
    track: "Global",
    description: "用于展示课程项目、研究方向与英文申请素材的个人作品集页面。",
    outputType: "Portfolio Website",
    team: "Global Application Group",
    tags: ["Portfolio", "CV", "Application"],
    href: "#replace-with-case-link"
  },
  {
    title: "Challenge Cup Project Prototype",
    track: "Competition",
    description: "面向学生学习效率提升的 AI 工具项目原型与路演材料。",
    outputType: "Prototype / Pitch Deck",
    team: "Competition Lab",
    tags: ["Prototype", "Pitch", "Innovation"],
    href: "#replace-with-case-link"
  },
  {
    title: "Course Material Q&A Assistant",
    track: "Builder",
    description: "基于课程资料检索与问答的 AI 学习助手 Demo。",
    outputType: "Web Demo / GitHub Project",
    team: "AI Builder Studio",
    tags: ["Web Demo", "RAG", "GitHub"],
    href: "#replace-with-case-link"
  }
];

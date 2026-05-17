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
    title: "AI 课程资料问答助手",
    track: "Builder",
    description: "把课程资料整理成可检索、可追问、可复习的学习助手 Demo，用于训练 RAG 和 Agent 项目落地。",
    outputType: "AI Project Demo",
    team: "AI Project Bootcamp",
    tags: ["RAG", "Web Demo", "Course Tool"],
    href: "#replace-with-case-link"
  },
  {
    title: "AI 数模辅助工作流",
    track: "Competition",
    description: "围绕选题理解、模型选择、数据整理、论文结构和答辩表达，沉淀一套可复用的数模协作流程。",
    outputType: "AI Agent Workflow",
    team: "Skill Sprint",
    tags: ["Math Modeling", "Workflow", "Competition"],
    href: "#replace-with-case-link"
  },
  {
    title: "市场调研 AI Brief",
    track: "Research",
    description: "用 AI 辅助完成行业扫描、用户问题整理、竞品拆解和项目机会判断，最后形成可读的 Brief。",
    outputType: "Research / Market Brief",
    team: "Intelligence Brief Group",
    tags: ["Market Research", "Brief", "Opportunity"],
    href: "#replace-with-case-link"
  },
  {
    title: "Agent 工具落地 Demo",
    track: "Builder",
    description: "把 Codex、AI Coding Agent、GitHub 和项目管理工具串成一套小组协作 Demo。",
    outputType: "Web Demo / GitHub Project",
    team: "Builder Group",
    tags: ["Agent", "GitHub", "MVP"],
    href: "#replace-with-case-link"
  },
  {
    title: "竞赛项目路演模板",
    track: "Competition",
    description: "围绕问题、方案、技术路线、用户验证和下一步迭代，整理一套适合学生项目的路演结构。",
    outputType: "Presentation Deck",
    team: "Competition Lab",
    tags: ["Pitch", "Deck", "Review"],
    href: "#replace-with-case-link"
  },
  {
    title: "soWHAT Weekly Brief",
    track: "Course Learning",
    description: "每周把 AI 工具、前沿动态、竞赛机会和项目方向整理成学生能马上行动的信息差简报。",
    outputType: "Learning Tool / Weekly Brief",
    team: "Brand & Content Group",
    tags: ["Frontier", "Agent Update", "Action"],
    href: "#replace-with-case-link"
  }
];

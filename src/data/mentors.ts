export type Mentor = {
  name: string;
  title: string;
  organization: string;
  topic: string;
  focus: string[];
};

export const mentors: Mentor[] = [
  {
    name: "Guest Network Coming Soon",
    title: "AI Product",
    organization: "Planned Invitation",
    topic: "从学生问题出发，如何把 AI 工具做成有用户、有场景的产品 Demo。",
    focus: ["Product", "MVP", "User"]
  },
  {
    name: "Guest Network Coming Soon",
    title: "AI Engineering",
    organization: "Planned Invitation",
    topic: "AI Agent 工具链、工程实践、代码协作和项目交付质量反馈。",
    focus: ["Engineering", "Agent", "GitHub"]
  },
  {
    name: "Guest Network Coming Soon",
    title: "Research",
    organization: "Planned Invitation",
    topic: "文献阅读、研究问题定义、Research Brief 和科研项目表达。",
    focus: ["Research", "Brief", "Review"]
  },
  {
    name: "Guest Network Coming Soon",
    title: "Competition & Career",
    organization: "Planned Invitation",
    topic: "竞赛路演、项目评价、实习准备、职业发展和 Startup 方向反馈。",
    focus: ["Competition", "Startup", "Career"]
  }
];

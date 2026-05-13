export type Program = {
  title: string;
  description: string;
  duration: string;
  outputs: string[];
};

export const programs: Program[] = [
  {
    title: "AI 课内学习增强营",
    description: "选择一门课，为它搭建一套 AI 学习系统。",
    duration: "6 weeks",
    outputs: ["课程知识地图", "结构化笔记", "错题复盘系统", "期末复习计划"]
  },
  {
    title: "Research Sprint",
    description: "从课程兴趣出发，完成一个科研项目雏形。",
    duration: "6–8 weeks",
    outputs: ["文献综述", "Research Proposal", "论文复现 / 数据分析报告"]
  },
  {
    title: "Competition Lab",
    description: "围绕真实比赛完成选题、调研、原型和答辩材料。",
    duration: "8–12 weeks",
    outputs: ["项目计划书", "路演 PPT", "产品 Demo", "答辩稿"]
  },
  {
    title: "Builder Studio",
    description: "长期孵化 AI 原生工具和校园应用。",
    duration: "Long-term",
    outputs: ["AI 产品 Demo", "GitHub 项目", "公开展示页", "真实用户反馈"]
  }
];

export type Track = {
  id: string;
  title: string;
  titleCn: string;
  description: string;
  audience: string;
  coreItems: string[];
  outputs: string[];
  image: string;
  accent: "yellow" | "orange" | "mint" | "sky";
  featured?: boolean;
};

export const tracks: Track[] = [
  {
    id: "course-learning",
    title: "AI Course Learning",
    titleCn: "AI 课内学习增强",
    description: "用 AI 系统学习课内知识，提高理解、复习、刷题和考试效率。",
    audience: "专业课听不懂、期末复习压力大、想提高绩点、希望建立学习系统的学生。",
    coreItems: ["课程诊断", "概念解释", "结构化笔记", "题目训练", "错题复盘", "期末复习计划"],
    outputs: ["课程知识地图", "结构化课程笔记", "AI 错题复盘系统", "7 天 / 14 天复习计划", "个人 AI 学习工作流"],
    image: "/generated/track-course-learning.png",
    accent: "yellow",
    featured: true
  },
  {
    id: "research",
    title: "Research & 保研科研",
    titleCn: "AI 辅助科研与保研准备",
    description: "从课程学习延伸出科研问题、文献阅读、研究计划和保研材料。",
    audience: "想保研、进实验室、参加夏令营、做科研项目、大创或学术竞赛的学生。",
    coreItems: ["研究方向定位", "文献阅读", "文献综述", "Research Proposal", "论文复现", "导师沟通", "夏令营面试准备"],
    outputs: ["Research Proposal", "文献综述", "论文复现报告", "科研项目简历描述", "导师联系邮件", "保研面试讲述稿"],
    image: "/generated/track-research.png",
    accent: "mint"
  },
  {
    id: "global",
    title: "Global Application",
    titleCn: "AI 辅助出国申请与英文作品集",
    description: "把课程、科研和项目经历转化为英文申请资产。",
    audience: "准备出国申请、暑研、海外交换、英文 CV、SOP、Portfolio 或导师套磁的学生。",
    coreItems: ["Academic Narrative", "英文 CV", "SOP 素材库", "Research Brief", "Personal Website", "Professor Outreach", "Portfolio Packaging"],
    outputs: ["英文项目介绍", "Research / Project Brief", "SOP 素材库", "个人作品集网站", "教授套磁邮件", "英文项目讲述稿"],
    image: "/generated/track-global.png",
    accent: "sky"
  },
  {
    id: "competition",
    title: "Competition & Project Incubation",
    titleCn: "AI 竞赛与项目孵化",
    description: "用 AI 降低竞赛启动成本，提高选题、调研、材料、原型和答辩质量。",
    audience: "想参加大创、挑战杯、互联网+、数学建模、商赛、Hackathon 和 AI 应用比赛的学生。",
    coreItems: ["竞赛选题", "用户调研", "商业模式", "技术路线", "产品原型", "项目计划书", "路演 PPT", "模拟答辩"],
    outputs: ["项目计划书", "商业计划书", "产品 Demo", "路演 PPT", "用户调研报告", "答辩稿", "项目视频脚本"],
    image: "/generated/track-competition.png",
    accent: "orange"
  },
  {
    id: "builder",
    title: "AI Builder Studio",
    titleCn: "AI 原生项目工坊",
    description: "从使用 AI 到创造 AI 产品，长期孵化校园 AI 工具和学生项目。",
    audience: "核心成员、技术型学生、产品型学生、设计型学生、想创业或做长期项目的学生。",
    coreItems: ["AI Coding", "产品设计", "MVP 开发", "校园场景验证", "GitHub 项目", "Demo Day", "项目迭代"],
    outputs: ["AI 学习助手", "课程资料问答系统", "实习岗位匹配工具", "校园社团管理系统", "面试模拟 Agent", "个人生产力工具"],
    image: "/generated/track-builder.png",
    accent: "yellow"
  }
];

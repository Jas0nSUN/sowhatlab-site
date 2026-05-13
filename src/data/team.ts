export type TeamMember = {
  name: string;
  role: string;
  description: string;
  focus: string[];
  initials: string;
  featured?: boolean;
};

export const coreTeam: TeamMember[] = [
  {
    name: "徐子麒",
    role: "Founder & Director",
    description: "soWHAT LAB 发起人，负责组织战略、品牌定位、项目体系与外部合作。",
    focus: ["Human-AI Augmentation", "Student Productivity", "AI Course Learning"],
    initials: "XZ",
    featured: true
  },
  {
    name: "Program Lead",
    role: "AI Course Learning",
    description: "负责课内学习增强营设计、课程工作流沉淀与学习反馈机制。",
    focus: ["Learning Workflow", "Course Notes", "Review System"],
    initials: "PL"
  },
  {
    name: "Research Lead",
    role: "Research Sprint",
    description: "负责科研训练、文献阅读、proposal 打磨与保研材料支持。",
    focus: ["Literature Review", "Proposal", "Academic Narrative"],
    initials: "RL"
  },
  {
    name: "Builder Lead",
    role: "AI Builder Studio",
    description: "负责 AI 原生项目孵化、MVP 迭代、技术实践和 Demo Day。",
    focus: ["AI Coding", "MVP", "Product Demo"],
    initials: "BL"
  },
  {
    name: "Brand & Content Lead",
    role: "Storytelling",
    description: "负责品牌表达、案例写作、公开内容和项目成果展示。",
    focus: ["Brand", "Content", "Case Study"],
    initials: "BC"
  },
  {
    name: "Operations Lead",
    role: "Community Operations",
    description: "负责成员招募、活动运营、项目排期和跨组协作。",
    focus: ["Operations", "Community", "Project Rhythm"],
    initials: "OL"
  }
];

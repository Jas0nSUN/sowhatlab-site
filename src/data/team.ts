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
    description: "soWHAT LAB 发起人，负责组织定位、训练营设计、品牌建设和项目体系搭建。",
    focus: ["AI Project Building", "Student AI Community", "Human-AI Augmentation"],
    initials: "XZ",
    featured: true
  },
  {
    name: "Program Lead",
    role: "Program Lead",
    description: "负责 7 天 5 节课训练营排期、课程节奏、项目推进机制和 Demo Day 组织。",
    focus: ["Curriculum", "Project Rhythm", "Demo Day"],
    initials: "PL"
  },
  {
    name: "Community Lead",
    role: "Community Lead",
    description: "负责成员招募、社群氛围、组队匹配、日常同步和高质量伙伴连接。",
    focus: ["Member Network", "Peer Matching", "Community"],
    initials: "CL"
  },
  {
    name: "Brand & Content Lead",
    role: "Brand & Content Lead",
    description: "负责品牌表达、信息差内容、成员案例写作和公开成果展示。",
    focus: ["Brand", "Weekly Brief", "Case Study"],
    initials: "BC"
  },
  {
    name: "Builder Lead",
    role: "Builder Lead",
    description: "负责 AI Agent 工具链、MVP 迭代、技术答疑和项目交付质量。",
    focus: ["AI Agent", "MVP", "GitHub"],
    initials: "BL"
  },
  {
    name: "Operations Lead",
    role: "Community Operations",
    description: "负责活动运营、资料归档、项目评价表、合作沟通和复盘流程。",
    focus: ["Operations", "Review Form", "Partners"],
    initials: "OL"
  }
];

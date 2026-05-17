export type LabMember = {
  name: string;
  school: string;
  major: string;
  year: string;
  track: string;
  project: string;
  tags: string[];
};

export const members: LabMember[] = [
  { name: "Builder Member", school: "跨学校招募", major: "计算机 / 数据 / 工科", year: "本科 / 研究生", track: "AI Agent 搭建", project: "课程资料问答助手、校园工具 Demo、Agent 工作流", tags: ["AI Coding", "MVP", "GitHub"] },
  { name: "Research Member", school: "跨学校招募", major: "社科 / 理科 / 医工交叉", year: "本科高年级优先", track: "AI 科研", project: "文献综述、Research Brief、调研问卷和数据整理", tags: ["Research", "Proposal", "Brief"] },
  { name: "Competition Member", school: "跨学校招募", major: "商科 / 数学 / 统计 / 产品", year: "不限年级", track: "AI 数学建模 / 竞赛", project: "竞赛选题、项目原型、路演模板和答辩稿", tags: ["Competition", "Pitch", "Prototype"] },
  { name: "Content Member", school: "跨学校招募", major: "新闻 / 设计 / 英语 / 管理", year: "不限年级", track: "Intelligence Brief", project: "soWHAT Weekly Brief、市场调研 AI Brief、案例写作", tags: ["Writing", "Market Research", "Story"] },
  { name: "Design Member", school: "跨学校招募", major: "设计 / 产品 / 传媒", year: "不限年级", track: "项目包装", project: "展示页、Figma 原型、Demo Day 视觉和作品集", tags: ["Figma", "Portfolio", "Demo"] },
  { name: "Community Member", school: "跨学校招募", major: "所有专业", year: "愿意行动即可", track: "社群共建", project: "组队匹配、活动运营、复盘记录和成员成长档案", tags: ["Community", "Ops", "Peer"] }
];

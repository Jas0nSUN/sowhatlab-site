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
  { name: "Alex Chen", school: "Sun Yat-sen University", major: "Computer Science", year: "Year 2", track: "Builder", project: "Course Material Q&A Assistant", tags: ["AI Coding", "RAG", "Campus Tool"] },
  { name: "Mia Lin", school: "Sun Yat-sen University", major: "Economics", year: "Year 3", track: "Course Learning", project: "Macro Knowledge Map", tags: ["Knowledge Map", "Exam Review", "Notes"] },
  { name: "Yuki Zhang", school: "South China University", major: "Statistics", year: "Year 2", track: "Competition", project: "Modeling Sprint Kit", tags: ["Math Modeling", "Pitch", "Prototype"] },
  { name: "Ray Wang", school: "Jinan University", major: "Finance", year: "Year 3", track: "Global", project: "Portfolio Starter Page", tags: ["CV", "SOP", "Portfolio"] },
  { name: "Nora Li", school: "Guangdong University", major: "Psychology", year: "Year 2", track: "Research", project: "AI Learning Motivation Brief", tags: ["Literature", "Proposal", "Survey"] },
  { name: "Leo Huang", school: "Sun Yat-sen University", major: "Data Science", year: "Year 1", track: "Course Learning", project: "Probability Error Review System", tags: ["Mistake Review", "Prompt", "Finals"] },
  { name: "Iris Zhou", school: "Shenzhen University", major: "Design", year: "Year 3", track: "Builder", project: "Study Workflow UI Kit", tags: ["Product", "Design", "Demo"] },
  { name: "Ethan Yu", school: "South China Normal University", major: "English", year: "Year 2", track: "Global", project: "Academic Narrative Library", tags: ["Writing", "Portfolio", "Outreach"] }
];

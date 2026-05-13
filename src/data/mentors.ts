export type Mentor = {
  name: string;
  title: string;
  organization: string;
  topic: string;
  focus: string[];
};

export const mentors: Mentor[] = [
  {
    name: "Coming Soon",
    title: "University Faculty",
    organization: "Partner Universities",
    topic: "AI-enhanced learning and research practice",
    focus: ["Research", "Learning Science", "Feedback"]
  },
  {
    name: "Guest Mentor",
    title: "AI Product Builder",
    organization: "Industry Practitioner",
    topic: "From student workflow to AI-native product demo",
    focus: ["Product", "MVP", "Demo Day"]
  },
  {
    name: "Senior Student Guest",
    title: "Graduate Admission Peer Advisor",
    organization: "Global Programs",
    topic: "Turning projects into academic application narratives",
    focus: ["Global Application", "Portfolio", "SOP"]
  },
  {
    name: "Competition Coach",
    title: "Innovation Project Advisor",
    organization: "Campus Innovation Network",
    topic: "Project incubation, pitching, and competition delivery",
    focus: ["Competition", "Pitch", "Prototype"]
  }
];

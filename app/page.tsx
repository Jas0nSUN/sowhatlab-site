import { AboutSection } from "@/components/AboutSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { JoinSection } from "@/components/JoinSection";
import { MembersSection } from "@/components/MembersSection";
import { MentorsSection } from "@/components/MentorsSection";
import { Navbar } from "@/components/Navbar";
import { OutcomesSection } from "@/components/OutcomesSection";
import { ProgramsSection } from "@/components/ProgramsSection";
import { TeamSection } from "@/components/TeamSection";
import { TracksSection } from "@/components/TracksSection";
import { WhySection } from "@/components/WhySection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <WhySection />
        <TracksSection />
        <ProgramsSection />
        <TeamSection />
        <MembersSection />
        <MentorsSection />
        <OutcomesSection />
        <JoinSection />
      </main>
      <Footer />
    </>
  );
}

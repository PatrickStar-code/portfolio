import StartSection from "./components/starSection";
import Navbar from "./components/navbar";
import ScrollProgress from "./components/ui/scroll-progress";
import AboutSection from "./components/aboutSection";
import ContactSection from "./components/contactSection";
import { ProjectsSection } from "./components/projectsSection";
import TerminalSection from "./components/ui/terminalSection";
import JigSaw from "./components/jigSaw";
import OceanBackground from "./components/OceanBackground";

export default function App() {
  return (
    <main className="relative min-h-screen" style={{ background: "linear-gradient(180deg, #012A4A 0%, #013A63 40%, #01497C 70%, #012A4A 100%)" }}>
      <OceanBackground />

      <div className="relative z-10">
        <ScrollProgress className="top-[62px]" />
        <Navbar />
        <StartSection />
        <AboutSection />
        <TerminalSection />
        <ProjectsSection />
        <ContactSection />
        <JigSaw />
      </div>
    </main>
  );
}

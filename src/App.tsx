import ContactSection from "./components/ContactSection";
import HeroSection from "./components/HeroSection";
import ProjectsSection from "./components/ProjectsSection";

function App() {
  return (
    <>
      <div className="bg-black min-h-[100vh]">
        <HeroSection />
        <ProjectsSection />
        <ContactSection />
        <div className="h-[50vh] bg-black"></div>
      </div>
    </>
  );
}

export default App;

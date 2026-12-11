import About from "@/components/About";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import GlobalSceneLoader from "@/components/3d/GlobalSceneLoader";
import SceneDivider from "@/components/ui/SceneDivider";

export default function HomePage() {
  return (
    <>
      <GlobalSceneLoader />
      <Navbar />
      <main id="main-content" className="relative z-10">
        <Hero />
        <SceneDivider label="SCENE 02 // THE ARCHITECT" />
        <About />
        <SceneDivider label="SCENE 03 // ARSENAL" />
        <Skills />
        <SceneDivider label="SCENE 04 // SELECTED REEL" />
        <Projects />
        <SceneDivider label="SCENE 05 // TIMELINE" />
        <Experience />
        <SceneDivider label="SCENE 06 // TRANSMISSION" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

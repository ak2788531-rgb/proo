import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import ExperienceSection from "./components/ExperienceSection";
import ContactSection from "./components/ContactSection";

export default function App() {
  return (
    <div className="bg-[#030712] text-gray-100 min-h-screen font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      <Header />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ExperienceSection />
      <ContactSection />
    </div>
  );
}

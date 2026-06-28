import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import ExperienceSection from "./components/ExperienceSection";
import ContactSection from "./components/ContactSection";

export default function App() {
  return (
    <div className="bg-[#F4F4F0] text-[#1A1A1A] min-h-screen font-sans selection:bg-[#F2613F] selection:text-white">
      <Header />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ExperienceSection />
      <ContactSection />
    </div>
  );
}

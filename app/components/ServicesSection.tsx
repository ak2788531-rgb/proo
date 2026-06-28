import { Bot, LineChart, Video, ShoppingCart } from "lucide-react";
import { FadeIn } from "./ui/FadeIn";
import ElectricBorder from "./ElectricBorder";
import Prism from "./Prism";

const services = [
  {
    title: "AI Generation & Automation",
    description: "Leveraging ChatGPT, Google Veo 3, and advanced prompting to create immersive voice-overs, AI songs, and cutting-edge visuals.",
    icon: Bot,
    color: "text-cyan-400",
    bg: "bg-cyan-400/10"
  },
  {
    title: "Ad Campaigns & Marketing",
    description: "End-to-end strategic execution of Facebook Ads, Google Ads, and Influencer marketing to capture interest and scale audience growth.",
    icon: LineChart,
    color: "text-purple-400",
    bg: "bg-purple-400/10"
  },
  {
    title: "Content & Video Editing",
    description: "Professional multi-dimensional formatting, 3D video enhancements, and Canva mastery for high-converting thumbnails.",
    icon: Video,
    color: "text-pink-400",
    bg: "bg-pink-400/10"
  },
  {
    title: "E-Commerce Solutions",
    description: "Fast configuration of dropshipping stores, robust hosting & domain management, and engaging logo animations for modern brands.",
    icon: ShoppingCart,
    color: "text-amber-400",
    bg: "bg-amber-400/10"
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 relative z-10 overflow-hidden bg-black/50">
      <Prism
        animationType="rotate"
        timeScale={0.5}
        height={3.5}
        baseWidth={5.5}
        scale={3.6}
        hueShift={0}
        colorFrequency={1}
        noise={0.5}
        glow={1}
      />
      <div className="container mx-auto px-6 relative z-10">
        <FadeIn>
          <div className="text-center max-w-2xl mx-auto mb-16 relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 drop-shadow-sm">What I Do</h2>
            <p className="text-gray-800 text-lg font-medium drop-shadow-sm">
              Combining creativity with the latest technology tools to deliver comprehensive, end-to-end digital solutions.
            </p>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <FadeIn key={service.title} delay={idx * 0.15} direction="up">
              <div className="h-full">
                <ElectricBorder color="#0ea5e9" speed={0.5} chaos={0.15} style={{ borderRadius: 16 }} className="h-full">
                  <div className="p-6 bg-white/5 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.37)] rounded-2xl h-full transition-colors hover:bg-white/10 group relative overflow-hidden flex flex-col">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none rounded-2xl" />
                    <div className={`w-12 h-12 rounded-xl ${service.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg border border-white/5`}>
                      <service.icon className={`w-6 h-6 ${service.color}`} />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3 relative z-10">{service.title}</h3>
                    <p className="text-gray-800 leading-relaxed text-sm relative z-10">
                      {service.description}
                    </p>
                  </div>
                </ElectricBorder>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

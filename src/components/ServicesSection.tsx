import { Bot, LineChart, Video, ShoppingCart } from "lucide-react";
import { FadeIn } from "./ui/FadeIn";
const services = [
  {
    title: "AI Generation & Automation",
    description: "Leveraging ChatGPT, Google Veo 3, and advanced prompting to create immersive voice-overs, AI songs, and cutting-edge visuals.",
    icon: Bot,
    bg: "bg-[var(--color-brut-orange)]"
  },
  {
    title: "Ad Campaigns & Marketing",
    description: "End-to-end strategic execution of Facebook Ads, Google Ads, and Influencer marketing to capture interest and scale audience growth.",
    icon: LineChart,
    bg: "bg-[var(--color-brut-green)]"
  },
  {
    title: "Content & Video Editing",
    description: "Professional multi-dimensional formatting, 3D video enhancements, and Canva mastery for high-converting thumbnails.",
    icon: Video,
    bg: "bg-[var(--color-brut-yellow)]"
  },
  {
    title: "E-Commerce Solutions",
    description: "Fast configuration of dropshipping stores, robust hosting & domain management, and engaging logo animations for modern brands.",
    icon: ShoppingCart,
    bg: "bg-[var(--color-brut-orange)]"
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 relative z-10 overflow-hidden bg-white border-b-4 border-[var(--color-brut-dark)]">
      <div className="container mx-auto px-6 relative z-10">
        <FadeIn>
          <div className="text-center max-w-2xl mx-auto mb-16 relative z-10">
            <h2 className="font-heading text-4xl md:text-6xl font-black text-[var(--color-brut-dark)] uppercase mb-6">What I Do</h2>
            <p className="text-[var(--color-brut-dark)] text-xl font-medium">
              Combining creativity with the latest technology tools to deliver comprehensive, end-to-end digital solutions.
            </p>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <FadeIn key={service.title} delay={idx * 0.15} direction="up">
              <div className="h-full">
                  <div className={`brutalist-card p-6 h-full flex flex-col ${service.bg}`}>
                    <div className="w-14 h-14 bg-white border-3 border-[var(--color-brut-dark)] shadow-[3px_3px_0px_#1A1A1A] flex items-center justify-center mb-6">
                      <service.icon className="w-7 h-7 text-[var(--color-brut-dark)]" />
                    </div>
                    <h3 className="font-heading text-2xl font-black text-[var(--color-brut-dark)] uppercase mb-3 leading-tight">{service.title}</h3>
                    <p className="text-[var(--color-brut-dark)] font-medium leading-relaxed text-sm">
                      {service.description}
                    </p>
                  </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

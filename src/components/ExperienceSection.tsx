import { FadeIn } from "./ui/FadeIn";
import { Briefcase } from "lucide-react";
import ElectricBorder from "./ElectricBorder";
import Lightfall from "./Lightfall";

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 bg-white/5 border-y border-white/5 relative z-10 overflow-hidden">
      <Lightfall
        colors={['#06B6D4', '#A855F7', '#FF9FFC']}
        backgroundColor="transparent"
        speed={1}
        streakCount={4}
        streakWidth={1}
        streakLength={1}
        glow={1}
        density={1}
        twinkle={1}
        zoom={2}
        backgroundGlow={0.2}
        opacity={0.3}
        mouseInteraction={true}
        mouseStrength={0.5}
        mouseRadius={0.6}
        className="opacity-50"
      />
      <div className="container mx-auto px-6 relative z-10">
        <FadeIn>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-16 text-center">Experience & Strengths</h2>
        </FadeIn>

        <div className="max-w-3xl mx-auto">
          <FadeIn delay={0.1}>
            <div className="relative pl-8 md:pl-0">
              {/* Timeline line */}
              <div className="hidden md:block absolute left-[50%] top-0 bottom-0 w-px bg-white/10 -translate-x-1/2" />

              <div className="relative flex flex-col md:flex-row items-center justify-between mb-12">
                <div className="hidden md:block w-[45%]" />
                <div className="absolute left-0 md:left-1/2 w-10 h-10 rounded-full bg-[#030712] border-4 border-cyan-500/30 flex items-center justify-center -translate-x-1/2 z-10 shadow-[0_0_15px_rgba(6,182,212,0.5)]">
                  <Briefcase className="w-4 h-4 text-cyan-400" />
                </div>
                <div className="w-full md:w-[45%] md:ml-auto">
                  <ElectricBorder color="#0ea5e9" speed={0.5} chaos={0.15} style={{ borderRadius: 16 }}>
                    <div className="bg-white/5 backdrop-blur-xl shadow-2xl rounded-2xl p-6 relative overflow-hidden h-full">
                      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none rounded-2xl" />
                      <div className="mb-2 relative">
                        <span className="text-xs text-cyan-400 font-medium tracking-wider uppercase">Freelance</span>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2 relative">Digital Marketing & Content Creation</h3>
                      <p className="text-gray-300 mb-4 text-sm leading-relaxed relative">
                        Diverse hands-on project experience focusing on cross-platform digital ads management, professional video editing, robust e-commerce setups, and multifaceted AI content generation.
                      </p>
                      <div className="flex flex-wrap gap-2 mt-4 relative">
                        <span className="px-2 py-1 bg-black/40 border border-white/10 text-gray-200 rounded text-xs shadow-inner">Ad Campaigns</span>
                        <span className="px-2 py-1 bg-black/40 border border-white/10 text-gray-200 rounded text-xs shadow-inner">Generative AI</span>
                        <span className="px-2 py-1 bg-black/40 border border-white/10 text-gray-200 rounded text-xs shadow-inner">E-Commerce</span>
                      </div>
                    </div>
                  </ElectricBorder>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
             <div className="mt-20 border-t border-white/10 pt-16 grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-6">Education</h3>
                  <ElectricBorder color="#a855f7" speed={0.5} chaos={0.15} style={{ borderRadius: 12 }}>
                    <div className="bg-white/5 backdrop-blur-xl shadow-2xl rounded-xl p-5 hover:bg-white/10 transition-colors relative overflow-hidden h-full">
                      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none rounded-xl" />
                      <h4 className="font-semibold text-white relative">Self-Taught Professional</h4>
                      <p className="text-gray-300 text-sm mt-1 relative">Focused heavily on practical digital skills and modern AI toolsets (10th Class - Ongoing).</p>
                    </div>
                  </ElectricBorder>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-6">Strengths</h3>
                  <div className="flex flex-wrap gap-3">
                     {["Hardwork", "Smart Learning", "Patience", "Adaptability"].map(s => (
                        <span key={s} className="px-4 py-2 rounded-lg bg-black/40 border border-white/10 text-gray-300 shadow-sm">{s}</span>
                     ))}
                  </div>
                </div>
             </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

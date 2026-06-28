import { FadeIn } from "./ui/FadeIn";
import { Briefcase } from "lucide-react";

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 bg-[var(--color-brut-bg)] border-b-4 border-[var(--color-brut-dark)] relative z-10 overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <FadeIn>
          <h2 className="font-heading text-4xl md:text-6xl font-black text-[var(--color-brut-dark)] uppercase mb-16 text-center">Experience & Strengths</h2>
        </FadeIn>

        <div className="max-w-3xl mx-auto">
          <FadeIn delay={0.1}>
            <div className="relative pl-8 md:pl-0">
              {/* Timeline line */}
              <div className="hidden md:block absolute left-[50%] top-0 bottom-0 w-1 bg-[var(--color-brut-dark)] -translate-x-1/2" />

              <div className="relative flex flex-col md:flex-row items-center justify-between mb-12">
                <div className="hidden md:flex w-[45%] justify-end">
                  <div className="w-[300px] h-[200px] border-3 border-[var(--color-brut-dark)] shadow-[6px_6px_0px_#1A1A1A] bg-[var(--color-brut-yellow)] p-2">
                    <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" alt="Marketing Data" className="w-full h-full object-cover border-2 border-[var(--color-brut-dark)] grayscale hover:grayscale-0 transition-all duration-300" />
                  </div>
                </div>
                <div className="absolute left-0 md:left-1/2 w-10 h-10 rounded-none bg-white border-3 border-[var(--color-brut-dark)] flex items-center justify-center -translate-x-1/2 z-10 shadow-[3px_3px_0px_#1A1A1A]">
                  <Briefcase className="w-5 h-5 text-[var(--color-brut-dark)]" />
                </div>
                <div className="w-full md:w-[45%] md:ml-auto">
                    <div className="brutalist-card p-6 h-full flex flex-col bg-[var(--color-brut-green)]">
                      <div className="mb-2 relative">
                        <span className="text-xs text-[var(--color-brut-bg)] font-black tracking-wider uppercase border-2 border-[var(--color-brut-bg)] px-2 py-1 bg-[var(--color-brut-dark)]">Freelance</span>
                      </div>
                      <h3 className="font-heading text-xl font-black text-[var(--color-brut-bg)] uppercase mb-2 mt-2 leading-tight">Digital Marketing & Content Creation</h3>
                      <p className="text-[var(--color-brut-bg)] font-medium mb-4 text-sm leading-relaxed">
                        Diverse hands-on project experience focusing on cross-platform digital ads management, professional video editing, robust e-commerce setups, and multifaceted AI content generation.
                      </p>
                      <div className="flex flex-wrap gap-2 mt-auto">
                        <span className="px-2 py-1 bg-[var(--color-brut-bg)] border-2 border-[var(--color-brut-dark)] text-[var(--color-brut-dark)] font-bold text-xs shadow-[2px_2px_0px_#1A1A1A]">Ad Campaigns</span>
                        <span className="px-2 py-1 bg-[var(--color-brut-bg)] border-2 border-[var(--color-brut-dark)] text-[var(--color-brut-dark)] font-bold text-xs shadow-[2px_2px_0px_#1A1A1A]">Generative AI</span>
                        <span className="px-2 py-1 bg-[var(--color-brut-bg)] border-2 border-[var(--color-brut-dark)] text-[var(--color-brut-dark)] font-bold text-xs shadow-[2px_2px_0px_#1A1A1A]">E-Commerce</span>
                      </div>
                    </div>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
             <div className="mt-20 border-t-4 border-[var(--color-brut-dark)] pt-16 grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-heading text-3xl font-black text-[var(--color-brut-dark)] uppercase mb-6">Education</h3>
                    <div className="brutalist-card p-5 h-full bg-[var(--color-brut-orange)]">
                      <h4 className="font-heading text-xl font-black text-[var(--color-brut-bg)] uppercase">Self-Taught Professional</h4>
                      <p className="text-[var(--color-brut-bg)] font-bold text-sm mt-2">Focused heavily on practical digital skills and modern AI toolsets (10th Class - Ongoing).</p>
                    </div>
                </div>
                <div>
                  <h3 className="font-heading text-3xl font-black text-[var(--color-brut-dark)] uppercase mb-6">Strengths</h3>
                  <div className="flex flex-wrap gap-3">
                     {["Hardwork", "Smart Learning", "Patience", "Adaptability"].map(s => (
                        <span key={s} className="px-4 py-2 bg-white border-3 border-[var(--color-brut-dark)] text-[var(--color-brut-dark)] font-bold shadow-[3px_3px_0px_#1A1A1A]">{s}</span>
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

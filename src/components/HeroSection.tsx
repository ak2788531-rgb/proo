import { motion } from "motion/react";
import { ArrowRight, Mail } from "lucide-react";
import { FadeIn } from "./ui/FadeIn";
import ProfileCard from "./ProfileCard";
export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-12 overflow-hidden">

      <div className="container mx-auto px-6 relative z-10 flex flex-col-reverse lg:grid lg:grid-cols-2 gap-12 items-center text-left pt-[2vh] lg:pt-[8vh]">
        <div className="max-w-3xl">
          <FadeIn direction="up">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 border-2 border-[var(--color-brut-dark)] bg-[var(--color-brut-yellow)] text-[var(--color-brut-dark)] font-bold uppercase text-sm mb-6 mt-8 lg:mt-0 shadow-[2px_2px_0px_#1A1A1A]">
              <span className="w-2 h-2 bg-[var(--color-brut-dark)] animate-pulse" />
              Available for Freelance
            </div>
          </FadeIn>

          <FadeIn delay={0.1} direction="up">
            <h1 className="font-heading text-6xl md:text-8xl font-black text-[var(--color-brut-dark)] uppercase leading-none tracking-tighter mb-6">
              Hi, I'm <br />
              <span className="text-[var(--color-brut-orange)]">Ahmed </span>
              <span className="text-[var(--color-brut-orange)] inline-flex items-center gap-2">
                Khan
                <svg aria-label="Verified" fill="var(--color-brut-green)" height="44" role="img" viewBox="0 0 40 40" width="44" className="shrink-0 mb-[2px]">
                  <title>Verified</title>
                  <path d="M19.998 3.094 14.638 0l-2.972 5.15H5.432v6.354L0 14.64 3.094 20 0 25.359l5.432 3.137v5.905h5.975L14.638 40l5.36-3.094L25.358 40l3.232-5.6h6.162v-6.01L40 25.359 36.905 20 40 14.641l-5.248-3.03v-6.46h-6.419L25.358 0l-5.36 3.094Zm7.415 11.225 2.254 2.287-11.43 11.5-6.835-6.93 2.244-2.258 4.587 4.581 9.18-9.18Z" fillRule="evenodd"></path>
                </svg>
              </span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.2} direction="up">
            <p className="text-xl text-[var(--color-brut-dark)] font-medium mb-8 leading-relaxed max-w-2xl border-l-4 border-[var(--color-brut-dark)] pl-4">
              Creative Digital Marketing & AI Specialist. Turning innovative AI tools and digital media into measurable business growth through strategic campaigns and content creation.
            </p>
          </FadeIn>

          <FadeIn delay={0.3} direction="up">
            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="brutalist-btn px-6 py-3 flex items-center gap-2">
                <Mail className="w-5 h-5" />
                Contact Me
              </a>
              <a href="#about" className="brutalist-btn px-6 py-3 flex items-center gap-2 bg-[var(--color-brut-bg)] text-[var(--color-brut-dark)] hover:bg-[var(--color-brut-green)]">
                View My Work
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </FadeIn>
        </div>

        <div className="relative mx-auto lg:ml-auto w-full max-w-[340px] h-[450px]">
          <FadeIn delay={0.6} direction="up">
             {/* Dangling cord/string effect */}
             <div className="absolute -top-32 left-1/2 w-0.5 h-32 bg-gradient-to-b from-white/0 via-white/20 to-white/40 -translate-x-1/2 z-0 hidden lg:block"></div>
             
             <motion.div
               animate={{ 
                 rotate: [2, -2, 2],
               }}
               transition={{
                 duration: 6,
                 ease: "easeInOut",
                 repeat: Infinity,
                 repeatType: "reverse"
               }}
               style={{ transformOrigin: "top center" }}
             >
                 <ProfileCard 
                   name="Ahmed Khan"
                   title="Web & App Developer"
                   handle="Ahmed Khan"
                   status=""
                   contactText="Hire Me"
                   avatarUrl="https://i.ibb.co/8nP03pL0/Picsart-26-06-08-19-02-59-354.png"
                   showUserInfo={true}
                   enableTilt={false}
                   behindGlowEnabled={false}
                 />
             </motion.div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

import { motion } from "motion/react";
import { ArrowRight, Mail } from "lucide-react";
import { FadeIn } from "./ui/FadeIn";
import PlasmaWave from "./PlasmaWave";
import ProfileCard from "./ProfileCard";
import ElectricBorder from "./ElectricBorder";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-12 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 z-0 opacity-40">
        <PlasmaWave
          colors={["#A855F7","#06B6D4"]}
          speed1={0.03}
          speed2={0.04}
          focalLength={0.8}
          bend1={1}
          bend2={0.5}
          dir2={1.0}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col-reverse lg:grid lg:grid-cols-2 gap-12 items-center text-left pt-[2vh] lg:pt-[8vh]">
        <div className="max-w-3xl">
          <FadeIn direction="up">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-cyan-400 mb-6 mt-8 lg:mt-0">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              Available for Freelance
            </div>
          </FadeIn>

          <FadeIn delay={0.1} direction="up">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 flex flex-wrap items-center gap-x-3 gap-y-2">
              Hi, I'm <span className="flex items-center gap-2"><span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent" style={{ WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Ahmed Khan</span>
              <svg aria-label="Verified" fill="rgb(0, 149, 246)" height="44" role="img" viewBox="0 0 40 40" width="44" className="shrink-0 mb-[2px]">
                <title>Verified</title>
                <path d="M19.998 3.094 14.638 0l-2.972 5.15H5.432v6.354L0 14.64 3.094 20 0 25.359l5.432 3.137v5.905h5.975L14.638 40l5.36-3.094L25.358 40l3.232-5.6h6.162v-6.01L40 25.359 36.905 20 40 14.641l-5.248-3.03v-6.46h-6.419L25.358 0l-5.36 3.094Zm7.415 11.225 2.254 2.287-11.43 11.5-6.835-6.93 2.244-2.258 4.587 4.581 9.18-9.18Z" fillRule="evenodd"></path>
              </svg></span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.2} direction="up">
            <p className="text-xl text-gray-400 mb-8 leading-relaxed max-w-2xl">
              Creative Digital Marketing & AI Specialist. Turning innovative AI tools and digital media into measurable business growth through strategic campaigns and content creation.
            </p>
          </FadeIn>

          <FadeIn delay={0.3} direction="up">
            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition-colors">
                <Mail className="w-5 h-5" />
                Contact Me
              </a>
              <a href="#about" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 text-white border border-white/10 hover:bg-white/10 transition-colors">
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
               <ElectricBorder
                 color="#06B6D4"
                 speed={0.5}
                 chaos={0.15}
                 thickness={2}
                 style={{ borderRadius: 32 }}
               >
                 <ProfileCard 
                   name="Ahmed Khan"
                   title=""
                   handle="Ahmed Khan"
                   status="Available"
                   contactText="Hire Me"
                   avatarUrl="https://i.ibb.co/8nP03pL0/Picsart-26-06-08-19-02-59-354.png"
                   showUserInfo={true}
                   enableTilt={true}
                   behindGlowEnabled={true}
                   innerGradient="linear-gradient(145deg, rgba(6,182,212,0.1) 0%, rgba(168,85,247,0.1) 100%)"
                 />
               </ElectricBorder>
             </motion.div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

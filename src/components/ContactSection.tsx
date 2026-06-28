import { Mail } from "lucide-react";
import { FadeIn } from "./ui/FadeIn";
import LogoLoop from './LogoLoop';
import { SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiFigma, SiGithub, SiVercel, SiOpenai, SiWhatsapp, SiInstagram } from 'react-icons/si';

const techLogos = [
  { node: <SiReact />, title: "React", href: "https://react.dev" },
  { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
  { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org" },
  { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
  { node: <SiFigma />, title: "Figma", href: "https://www.figma.com" },
  { node: <SiGithub />, title: "GitHub", href: "https://github.com" },
  { node: <SiVercel />, title: "Vercel", href: "https://vercel.com" },
  { node: <SiOpenai />, title: "OpenAI", href: "https://openai.com" },
];

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 relative z-10 overflow-hidden">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <FadeIn>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Let's Work Together</h2>
          <p className="text-gray-400 text-lg mb-16">
            Looking to elevate your brand with advanced AI content strategies or run high-converting ad campaigns? Get in touch!
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-6">
          <FadeIn delay={0.1}>
            <a href="mailto:itzahmedk@gmail.com" className="flex flex-col items-center p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 rounded-full bg-cyan-400/10 flex items-center justify-center mb-4">
                <Mail className="w-6 h-6 text-cyan-400" />
              </div>
              <h3 className="text-white font-medium mb-1">Email</h3>
              <p className="text-gray-400 text-sm">itzahmedk@gmail.com</p>
            </a>
          </FadeIn>

          <FadeIn delay={0.2}>
            <a href="https://wa.me/919972004203" target="_blank" rel="noreferrer" className="flex flex-col items-center p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 rounded-full bg-green-400/10 flex items-center justify-center mb-4">
                <SiWhatsapp className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="text-white font-medium mb-1">WhatsApp</h3>
              <p className="text-gray-400 text-sm">+91 9972004203</p>
            </a>
          </FadeIn>

          <FadeIn delay={0.3}>
            <a href="https://www.instagram.com/mr.ahmxd?igsh=MXdmNHE2ZmRzamNrYQ==" target="_blank" rel="noreferrer" className="flex flex-col items-center p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 rounded-full bg-pink-400/10 flex items-center justify-center mb-4">
                <SiInstagram className="w-6 h-6 text-pink-400" />
              </div>
              <h3 className="text-white font-medium mb-1">Instagram</h3>
              <p className="text-gray-400 text-sm">@mr.ahmxd</p>
            </a>
          </FadeIn>
        </div>

        <FadeIn delay={0.4}>
          <div className="mt-24 mb-16 h-20 relative">
            <LogoLoop
              logos={techLogos}
              speed={120}
              direction="left"
              logoHeight={40}
              gap={40}
              hoverSpeed={0}
              scaleOnHover
              fadeOut
              fadeOutColor="#030712"
              ariaLabel="Technology stack"
              className="text-gray-400"
            />
          </div>
        </FadeIn>

        <FadeIn delay={0.5}>
          <div className="pt-8 border-t border-white/10 text-gray-500 text-sm">
            © {new Date().getFullYear()} Ahmed Khan. Built with React & Tailwind CSS.
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

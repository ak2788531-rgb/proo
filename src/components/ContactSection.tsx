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
    <section id="contact" className="py-24 bg-[var(--color-brut-bg)] relative z-10 overflow-hidden">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <FadeIn>
          <h2 className="font-heading text-4xl md:text-6xl font-black text-[var(--color-brut-dark)] uppercase mb-6">Let's Work Together</h2>
          <p className="text-[var(--color-brut-dark)] font-medium text-lg mb-16">
            Looking to elevate your brand with advanced AI content strategies or run high-converting ad campaigns? Get in touch!
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-6">
          <FadeIn delay={0.1}>
            <a href="mailto:ahmed@toqx.in" className="brutalist-card flex flex-col items-center p-8 bg-white hover:bg-[var(--color-brut-orange)]">
              <div className="w-14 h-14 bg-[var(--color-brut-yellow)] border-2 border-[var(--color-brut-dark)] shadow-[3px_3px_0px_#1A1A1A] flex items-center justify-center mb-4">
                <Mail className="w-6 h-6 text-[var(--color-brut-dark)]" />
              </div>
              <h3 className="text-[var(--color-brut-dark)] font-black uppercase text-xl mb-1">Email</h3>
              <p className="text-[var(--color-brut-dark)] font-bold text-sm">ahmed@toqx.in</p>
            </a>
          </FadeIn>

          <FadeIn delay={0.2}>
            <a href="https://wa.me/919972004203" target="_blank" rel="noreferrer" className="brutalist-card flex flex-col items-center p-8 bg-white hover:bg-[var(--color-brut-green)]">
              <div className="w-14 h-14 bg-[var(--color-brut-yellow)] border-2 border-[var(--color-brut-dark)] shadow-[3px_3px_0px_#1A1A1A] flex items-center justify-center mb-4 text-[var(--color-brut-dark)]">
                <SiWhatsapp size={24} />
              </div>
              <h3 className="text-[var(--color-brut-dark)] font-black uppercase text-xl mb-1">WhatsApp</h3>
              <p className="text-[var(--color-brut-dark)] font-bold text-sm">+91 9972004203</p>
            </a>
          </FadeIn>

          <FadeIn delay={0.3}>
            <a href="https://www.instagram.com/mr.ahmxd?igsh=MXdmNHE2ZmRzamNrYQ==" target="_blank" rel="noreferrer" className="brutalist-card flex flex-col items-center p-8 bg-white hover:bg-[#FF90E8]">
              <div className="w-14 h-14 bg-[var(--color-brut-yellow)] border-2 border-[var(--color-brut-dark)] shadow-[3px_3px_0px_#1A1A1A] flex items-center justify-center mb-4 text-[var(--color-brut-dark)]">
                <SiInstagram size={24} />
              </div>
              <h3 className="text-[var(--color-brut-dark)] font-black uppercase text-xl mb-1">Instagram</h3>
              <p className="text-[var(--color-brut-dark)] font-bold text-sm">@mr.ahmxd</p>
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
              fadeOutColor="#F4F4F0"
              ariaLabel="Technology stack"
              className="text-[var(--color-brut-dark)]"
            />
          </div>
        </FadeIn>

        <FadeIn delay={0.5}>
          <div className="pt-8 border-t-4 border-[var(--color-brut-dark)] text-[var(--color-brut-dark)] font-bold text-sm uppercase mt-12">
            © {new Date().getFullYear()} Ahmed Khan. Built with Brutalist Design.
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

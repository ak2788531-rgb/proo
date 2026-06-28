import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { useState } from "react";

export default function Header() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [lastY, setLastY] = useState(0);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > lastY && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setLastY(latest);
  });

  return (
    <motion.header
      variants={{
        visible: { y: 0, opacity: 1 },
        hidden: { y: "-100%", opacity: 0 }
      }}
      initial="visible"
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="fixed top-0 left-0 right-0 z-50 bg-[var(--color-brut-bg)] border-b-4 border-[var(--color-brut-dark)]"
    >
      <nav className="container mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#" className="font-heading text-3xl font-black text-[var(--color-brut-dark)] tracking-tighter">
          AHMED<span className="text-[var(--color-brut-orange)]">.</span>
        </a>
        <div className="hidden md:flex gap-4 text-sm font-bold text-[var(--color-brut-dark)] uppercase">
          <a href="#about" className="hover:bg-[var(--color-brut-yellow)] px-3 py-1 border-2 border-transparent hover:border-[var(--color-brut-dark)] transition-colors">About</a>
          <a href="#services" className="hover:bg-[var(--color-brut-yellow)] px-3 py-1 border-2 border-transparent hover:border-[var(--color-brut-dark)] transition-colors">Services</a>
          <a href="#experience" className="hover:bg-[var(--color-brut-yellow)] px-3 py-1 border-2 border-transparent hover:border-[var(--color-brut-dark)] transition-colors">Experience</a>
          <a href="#contact" className="hover:bg-[var(--color-brut-yellow)] px-3 py-1 border-2 border-transparent hover:border-[var(--color-brut-dark)] transition-colors">Contact</a>
        </div>
      </nav>
    </motion.header>
  );
}

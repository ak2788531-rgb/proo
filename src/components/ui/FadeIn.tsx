import { motion } from "motion/react";
import { ReactNode } from "react";

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "down" | "left" | "right" | "scale" | "none";
  key?: string | number;
}

export function FadeIn({ children, delay = 0, className = "", direction = "up" }: FadeInProps) {
  let initial = {};
  
  switch (direction) {
    case "up": initial = { opacity: 0, y: 40 }; break;
    case "down": initial = { opacity: 0, y: -40 }; break;
    case "left": initial = { opacity: 0, x: 40 }; break;
    case "right": initial = { opacity: 0, x: -40 }; break;
    case "scale": initial = { opacity: 0, scale: 0.5 }; break;
    case "none": initial = { opacity: 0 }; break;
  }

  return (
    <motion.div
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

import { motion } from "motion/react";
import { ReactNode, useEffect, useState } from "react";
import { cn } from "@/src/lib/utils";

interface HeroProps {
  title: ReactNode;
  subtitle: string;
  leftActions?: ReactNode;
  rightElement: ReactNode;
}

export default function Hero({ title, subtitle, leftActions, rightElement }: HeroProps) {
  return (
    <section className="relative min-h-[70vh] flex items-start pt-12 pb-8 overflow-hidden">
      <div className="container max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-2xl md:text-5xl font-bold leading-tight tracking-tight mb-6">
            {title}
          </h1>
          <p className="text-xl text-gray-400 mb-8 max-w-xl leading-relaxed">
            {subtitle}
          </p>
          <div className="flex flex-wrap gap-4">
            {leftActions}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="relative flex justify-center lg:justify-end"
        >
          {rightElement}
        </motion.div>
      </div>
    </section>
  );
}

export function AnimatedWord({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [words.length]);

  return (
    <span className="relative inline-block min-w-[120px]">
      <motion.span
        key={index}
        initial={{ opacity: 0, scale: 0.8, width: 0 }}
        animate={{ 
          opacity: 1, 
          scale: 1, 
          width: 'auto'
        }}
        exit={{ opacity: 0, scale: 0.8, width: 0 }}
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 30,
          mass: 0.5
        }}
        className="glow-text inline-block relative"
      >
        {words[index]}
      </motion.span>
    </span>
  );
}

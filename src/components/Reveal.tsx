import { animate } from "animejs";
import { useEffect, useRef, type PropsWithChildren } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { motion } from "../lib/animations";

interface RevealProps extends PropsWithChildren {
  className?: string;
  delay?: number;
}

export function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (reduced) {
      element.style.opacity = "1";
      return;
    }

    element.style.opacity = "0";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const animation = animate(element, {
          opacity: [0, 1],
          y: [28, 0],
          duration: motion.duration.slow,
          delay,
          ease: motion.easing.emphasized,
        });
        observer.disconnect();
        return () => animation.cancel();
      },
      { threshold: 0.16 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [delay, reduced]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

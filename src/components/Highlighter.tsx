import { useEffect, useRef, useState, type PropsWithChildren } from "react";

interface HighlighterProps extends PropsWithChildren {
  tone?: "lime" | "blue";
}

export function Highlighter({ children, tone = "lime" }: HighlighterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={ref} className={`highlighter highlighter--${tone} ${visible ? "is-visible" : ""}`}>
      {children}
      <svg viewBox="0 0 200 16" preserveAspectRatio="none" aria-hidden="true">
        <path d="M3 11C42 5 76 15 111 9C145 3 170 12 197 6" pathLength="1" />
      </svg>
    </span>
  );
}

"use client";

import { useEffect, useRef } from "react";

export default function FadeIn({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.animationName = "fadeSlideUp";
          el.style.animationDuration = "0.65s";
          el.style.animationTimingFunction = "cubic-bezier(0.16, 1, 0.3, 1)";
          el.style.animationDelay = `${delay}ms`;
          el.style.animationFillMode = "both";
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -30px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

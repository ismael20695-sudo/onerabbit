"use client";

import { useEffect, useRef, useState } from "react";

type MotorsportTextRevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

export default function MotorsportTextReveal({
  children,
  className = "",
  delay = 0,
}: MotorsportTextRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.01,
        rootMargin: "0px 0px -5% 0px",
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`${className} ${
        visible
          ? "motorsport-text-visible"
          : "motorsport-text-hidden"
      }`}
      style={
        {
          "--motorsport-delay": `${delay}s`,
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
}
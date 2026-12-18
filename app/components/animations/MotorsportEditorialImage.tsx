"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type MotorsportEditorialImageProps = {
  src: string;
  alt: string;
  type: "portrait" | "landscape";
  index: number;
  label?: string;
};

export default function MotorsportEditorialImage({
  src,
  alt,
  type,
  index,
  label = "",
}: MotorsportEditorialImageProps) {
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
        threshold: 0.12,
        rootMargin: "0px 0px -6% 0px",
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  if (!src) {
    return (
      <div
        ref={ref}
        className={`motorsportEditorialImage motorsportEditorialImage--${type} motorsportEmptyImage`}
      >
        <span>
          {String(index + 1).padStart(2, "0")}
          <br />
          ADD IMAGE
        </span>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={`motorsportEditorialImage motorsportEditorialImage--${type} ${
        visible ? "is-visible" : ""
      }`}
    >
      <div className="motorsportEditorialImageInner">
        <Image
          src={src}
          alt={alt}
          width={type === "portrait" ? 1200 : 1800}
          height={type === "portrait" ? 1500 : 1200}
          sizes={
            type === "portrait"
              ? "(max-width: 800px) 90vw, 30vw"
              : "(max-width: 800px) 94vw, 48vw"
          }
          className="motorsportEditorialPhoto"
          priority={index < 3}
          unoptimized={src.includes("_MG_7907.jpg")}
        />
      </div>

      <div className="motorsportImageMeta">
        <span>
          {String(index + 1).padStart(2, "0")} / 20
        </span>

        <span>{label}</span>
      </div>
    </div>
  );
}

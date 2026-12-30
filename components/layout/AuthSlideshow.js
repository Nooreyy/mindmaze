"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const slides = [
  "/images/auth-haveli.jpg",
  "/images/auth-campus.jpg",
  "/images/auth-street.jpg",
];

export default function AuthSlideshow() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((old) => (old + 1) % slides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {slides.map((src, index) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          loading="eager"
          sizes="100vw"
          className={`object-cover transition-all duration-[2000ms] ease-in-out motion-reduce:transition-none ${
            index === current ? "scale-100 opacity-100" : "scale-110 opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-linear-to-r from-ink/20 via-ink/40 to-ink/85" />
      <div className="absolute inset-0 bg-linear-to-t from-ink via-transparent to-ink/40" />
    </div>
  );
}

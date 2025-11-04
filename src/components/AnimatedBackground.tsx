"use client";

import { useEffect, useRef } from "react";

export function AnimatedBackground() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 8;
      const y = (e.clientY / innerHeight - 0.5) * 8;
      el.style.setProperty("--parallax-x", `${x}deg`);
      el.style.setProperty("--parallax-y", `${-y}deg`);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden perspective-[1000px] transform-3d"
      style={{
        transform: `rotateX(var(--parallax-y, 0)) rotateY(var(--parallax-x, 0))`,
      }}
    >
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.07]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="grid"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      <div className="absolute -top-40 left-1/2 h-[90vmin] w-[90vmin] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(99,102,241,.35),transparent_60%),radial-gradient(circle_at_70%_70%,rgba(236,72,153,.35),transparent_60%)] blur-3xl animate-slow-pulse" />

      <div className="blob absolute left-10 top-20 h-64 w-64 bg-pink-500/30" />
      <div className="blob absolute right-16 top-36 h-52 w-52 bg-indigo-500/30 animation-delay-700" />
      <div className="blob absolute bottom-10 left-1/3 h-72 w-72 bg-cyan-500/30 animation-delay-1000" />

      <ul className="absolute inset-0 m-0 list-none p-0">
        {Array.from({ length: 24 }).map((_, i) => (
          <li
            key={i}
            className="shape"
            style={{
              left: `${(i * 7) % 100}%`,
              animationDelay: `${i * 0.6}s`,
              background:
                i % 3 === 0
                  ? "linear-gradient(135deg, #60a5fa40, #a78bfa40)"
                  : i % 3 === 1
                    ? "linear-gradient(135deg, #34d39940, #22d3ee40)"
                    : "linear-gradient(135deg, #f472b640, #fb718540)",
            }}
          />
        ))}
      </ul>

      <div className="pointer-events-none absolute left-[10%] top-[30%] h-36 w-36 rounded-full border border-indigo-400/30" />
      <div className="pointer-events-none absolute right-[12%] bottom-[12%] h-20 w-20 rounded-2xl border border-pink-400/30" />
    </div>
  );
}

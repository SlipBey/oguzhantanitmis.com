"use client";

import { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";

export function Section({
  id,
  kicker,
  title,
  subtitle,
  children,
}: {
  id?: string;
  kicker?: string;
  title: string | ReactNode;
  subtitle?: string | ReactNode;
  children?: ReactNode;
}) {
  return (
    <section id={id} className="relative mx-auto w-full max-w-6xl px-6 py-20">
      {kicker ? (
        <Reveal y={6}>
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-zinc-500">
            {kicker}
          </p>
        </Reveal>
      ) : null}
      <Reveal>
        <h2 className="text-balance text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
          {title}
        </h2>
      </Reveal>
      {subtitle ? (
        <Reveal delay={0.05}>
          <p className="mt-3 max-w-2xl text-pretty text-zinc-600 dark:text-zinc-400">
            {subtitle}
          </p>
        </Reveal>
      ) : null}
      {children ? <div className="mt-10">{children}</div> : null}
    </section>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";

export type Project = {
  title: string;
  description: string;
  href?: string;
  tags?: string[];
  image?: string;
};

export function ProjectCard({
  p,
  children,
}: {
  p: Project;
  children?: React.ReactNode;
}) {
  return (
    <Reveal>
      <Link
        href={p.href || "#"}
        target={p.href?.startsWith("http") ? "_blank" : undefined}
        rel={p.href?.startsWith("http") ? "noreferrer" : undefined}
        className="group relative block overflow-hidden rounded-2xl border border-zinc-200/60 bg-white/70 p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] backdrop-blur hover:shadow-[0_12px_50px_rgb(0,0,0,0.08)] dark:border-white/10 dark:bg-zinc-900/40"
      >
        {children}
      </Link>
    </Reveal>
  );
}

export function ProjectCardInner({ p }: { p: Project }) {
  return (
    <div>
      <div className="relative aspect-video overflow-hidden rounded-xl">
        <div className="absolute inset-0 bg-linear-to-br from-indigo-500/20 via-transparent to-pink-500/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        {p.image ? (
          <Image
            src={p.image}
            alt={p.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(120deg,rgba(99,102,241,.15),transparent),linear-gradient(240deg,rgba(236,72,153,.15),transparent)]">
            <span className="text-sm text-zinc-500">Görsel Yok</span>
          </div>
        )}
      </div>

      <h3 className="mt-4 text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
        {p.title}
      </h3>
      <p className="mt-1  text-sm text-zinc-600 dark:text-zinc-400">
        {p.description}
      </p>
      {p.tags && p.tags.length > 0 ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-zinc-200/70 bg-white/60 px-3 py-1 text-xs text-zinc-600 backdrop-blur dark:border-white/10 dark:bg-zinc-800/60 dark:text-zinc-300"
            >
              {t}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}

"use client";

import { useI18n } from "@/lib/i18n";
import Link from "next/link";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="border-t border-zinc-200/70 bg-white/60 py-10 text-sm text-zinc-600 backdrop-blur dark:border-white/10 dark:bg-black/40 dark:text-zinc-400">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Oğuzhan Tanıtmış. {t("footer.rights")}
          </p>
          <p>
            {t("footer.madeby")}{" "}
            <Link
              href="https://slip.slipyme.com"
              target="_blank"
              rel="noreferrer"
              className="underline-offset-2 hover:underline text-zinc-900 dark:text-zinc-300"
            >
              SlipBey
            </Link>{" "}
            {t("footer.by")}
          </p>
        </div>
      </div>
    </footer>
  );
}

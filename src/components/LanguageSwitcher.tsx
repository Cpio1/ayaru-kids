"use client";

import { motion } from "motion/react";
import type { Locale } from "@/config/kindergarten";
import { useI18n } from "@/i18n/LanguageProvider";

const OPTIONS: { value: Locale; label: string; full: string }[] = [
  { value: "kz", label: "KZ", full: "Қазақша" },
  { value: "ru", label: "RU", full: "Русский" },
];

export function LanguageSwitcher({ className = "", idSuffix = "" }: { className?: string; idSuffix?: string }) {
  const { locale, setLocale, t } = useI18n();
  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className={`relative inline-flex items-center rounded-full bg-white/90 p-1 shadow-[inset_0_0_0_2px_#ECE5FF] ${className}`}
    >
      {OPTIONS.map((o) => {
        const active = o.value === locale;
        return (
          <button
            key={o.value}
            type="button"
            lang={o.value === "kz" ? "kk" : "ru"}
            aria-pressed={active}
            aria-label={o.full}
            onClick={() => setLocale(o.value)}
            className={`relative z-10 min-h-9 min-w-11 rounded-full px-3 text-sm font-extrabold tracking-wide transition-colors ${
              active ? "text-plum" : "text-plum/55 hover:text-plum"
            }`}
          >
            {active && (
              <motion.span
                layoutId={`lang-pill${idSuffix}`}
                className="absolute inset-0 -z-10 rounded-full bg-butter shadow-[0_3px_0_#F5C94C]"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
              />
            )}
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

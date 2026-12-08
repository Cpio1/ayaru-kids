"use client";

import { motion } from "motion/react";
import { Download, ExternalLink, FileText, Cloud as CloudIcon, HardDrive, Link2 } from "lucide-react";
import { useI18n } from "@/i18n/LanguageProvider";
import type { ResolvedDocument } from "@/lib/documents";
import { DocsScene } from "../decor/illustrations";
import { Sparkle } from "../decor/shapes";
import { SectionHeading } from "../ui/SectionHeading";

const ICONS = {
  pdf: { Icon: FileText, bg: "bg-blush" },
  gdrive: { Icon: HardDrive, bg: "bg-mint" },
  mailru: { Icon: CloudIcon, bg: "bg-sky" },
  link: { Icon: Link2, bg: "bg-butter" },
} as const;
const RADII = [
  "rounded-[2.4rem_1.6rem_2.2rem_1.8rem]",
  "rounded-[1.6rem_2.4rem_1.8rem_2.2rem]",
  "rounded-[2.2rem_2rem_1.6rem_2.6rem]",
];

export function Documents({ docs }: { docs: ResolvedDocument[] }) {
  const { t, locale } = useI18n();

  return (
    <section id="documents" aria-labelledby="documents-title" className="relative overflow-hidden bg-sky-soft py-20 sm:py-24">
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute left-0 top-0 h-8 w-full sm:h-12" aria-hidden>
        <path d="M0 0 H1440 V26 C1240 50 1060 20 880 28 C700 36 520 54 340 38 C200 26 90 20 0 32Z" fill="#FFFAF0" />
      </svg>

      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading id="documents-title" eyebrow={t.documents.eyebrow} title={t.documents.title} tone="#C6E9FF" />

        {docs.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto mt-10 flex max-w-xl flex-col items-center gap-4 rounded-[3rem_2.2rem_3.2rem_2.4rem] bg-white px-6 py-8 text-center shadow-[0_8px_0_rgba(57,46,88,0.05)] sm:flex-row sm:text-left"
          >
            <Sparkle className="absolute -right-2 -top-3 w-8 animate-twinkle" color="#FFE78A" />
            <DocsScene className="w-36 shrink-0 animate-float-slow sm:w-40" />
            <p className="font-display text-xl font-extrabold leading-snug text-plum" role="status">
              {t.documents.empty}
            </p>
          </motion.div>
        ) : (
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {docs.map((d, i) => {
              const { Icon, bg } = ICONS[d.kind];
              return (
                <motion.li
                  key={`${d.viewUrl}-${i}`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
                  className={`flex flex-col bg-white p-6 shadow-[0_8px_0_rgba(57,46,88,0.05)] transition-transform hover:-translate-y-1 ${RADII[i % RADII.length]}`}
                >
                  <span className={`grid h-14 w-14 place-items-center rounded-[46%_54%_42%_58%/55%_45%_55%_45%] ${bg}`} aria-hidden>
                    <Icon className="h-7 w-7 text-plum" />
                  </span>
                  <h3 className="mt-4 flex-1 font-display text-lg font-extrabold leading-snug text-plum">{d.title[locale]}</h3>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <a
                      href={d.viewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-plum px-5 font-extrabold text-white shadow-[0_4px_0_#221a38]"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden />
                      {t.documents.view}
                      <span className="sr-only">{t.documents.opensNew}</span>
                    </a>
                    {d.downloadUrl && (
                      <a
                        href={d.downloadUrl}
                        {...(d.external ? { target: "_blank", rel: "noopener noreferrer" } : { download: "" })}
                        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-sky px-5 font-extrabold text-plum"
                      >
                        <Download className="h-4 w-4" aria-hidden />
                        {t.documents.download}
                      </a>
                    )}
                  </div>
                </motion.li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}

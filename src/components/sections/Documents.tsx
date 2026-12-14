"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Download, ExternalLink, FileText, Cloud as CloudIcon, FolderOpen, HardDrive, Link2 } from "lucide-react";
import { useI18n } from "@/i18n/LanguageProvider";
import type { ResolvedDocument } from "@/lib/documents";
import { DocsScene } from "../decor/illustrations";
import { Heart, Sparkle, Star3D } from "../decor/shapes";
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

export function Documents({ docs, folderUrl }: { docs: ResolvedDocument[]; folderUrl: string }) {
  const { t, locale } = useI18n();

  return (
    <section id="documents" aria-labelledby="documents-title" className="relative overflow-hidden bg-sky-soft py-16 sm:py-20">
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute left-0 top-0 h-8 w-full sm:h-12" aria-hidden>
        <path d="M0 0 H1440 V26 C1240 50 1060 20 880 28 C700 36 520 54 340 38 C200 26 90 20 0 32Z" fill="#FFFAF0" />
      </svg>

      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading id="documents-title" eyebrow={t.documents.eyebrow} title={t.documents.title} tone="#C6E9FF" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto mt-10 max-w-3xl"
        >
          <Star3D className="absolute -left-3 -top-5 z-10 w-10 animate-float-slow sm:-left-6 sm:w-12" />
          <Heart className="absolute -bottom-3 -right-2 z-10 w-8 animate-twinkle sm:-right-4 sm:w-10" color="#B9F0D0" />
          <Sparkle className="absolute -right-1 -top-3 z-10 w-7 animate-twinkle" color="#FFE78A" />

          <div className="group relative flex flex-col items-center gap-5 overflow-hidden rounded-[3rem_2.2rem_3.2rem_2.4rem] bg-white px-6 py-7 text-center shadow-[0_8px_0_rgba(57,46,88,0.06)] transition-transform duration-300 hover:-translate-y-1 sm:flex-row sm:gap-7 sm:px-8 sm:text-left">
            <span className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-butter-soft" aria-hidden />
            <span className="pointer-events-none absolute -bottom-14 -left-10 h-36 w-36 rounded-full bg-mint-soft" aria-hidden />

            <div className="relative shrink-0 rounded-[46%_54%_42%_58%/55%_45%_55%_45%] bg-lavender-soft p-3 transition-transform duration-300 group-hover:rotate-[-3deg]">
              <DocsScene className="w-28 animate-float-slow sm:w-32" />
            </div>

            <div className="relative flex-1">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3 py-1 text-sm font-extrabold text-plum">
                <FolderOpen className="h-4 w-4" aria-hidden />
                {t.documents.folderSource}
              </span>
              <h3 className="mt-3 font-display text-2xl font-black leading-tight text-plum">{t.documents.folderTitle}</h3>
              <p className="mt-1.5 font-semibold leading-relaxed text-plum-soft">{t.documents.folderText}</p>
              <a
                href={folderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-butter px-6 font-extrabold text-plum shadow-[0_4px_0_#F5C94C] transition-all hover:-translate-y-0.5 hover:bg-butter-deep hover:shadow-[0_6px_0_#d9a92e] active:translate-y-0.5 active:shadow-[0_2px_0_#F5C94C]"
              >
                {t.documents.folderCta}
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                <span className="sr-only">{t.documents.opensNew}</span>
              </a>
            </div>
          </div>
        </motion.div>

        {docs.length > 0 && (
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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

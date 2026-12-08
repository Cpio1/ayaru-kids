"use client";

import { motion } from "motion/react";
import { kindergarten } from "@/config/kindergarten";
import { useI18n } from "@/i18n/LanguageProvider";
import { Bunny, Chick, Cloud, FlowerFace, Frog, Heart, Sparkle, Star3D } from "../decor/shapes";
import { PhotoFrame, type FrameShape } from "../ui/PhotoFrame";
import { SectionHeading } from "../ui/SectionHeading";

const THEMES = {
  yellow: {
    card: "bg-butter rounded-[3.2rem_5.5rem_3.4rem_6rem/4.2rem_3.2rem_5.4rem_3.6rem]",
    shape: "arch" as FrameShape,
    photoBg: "#FFF4C4",
    Character: Chick,
    charPos: "-top-10 right-6 w-24 sm:w-28",
    extra: <Sparkle className="absolute left-6 top-6 w-6 animate-twinkle" color="#fff" />,
    offset: "",
  },
  lavender: {
    card: "bg-lavender rounded-[5.5rem_3.2rem_6rem_3.4rem/3.6rem_5rem_3.4rem_5.6rem]",
    shape: "cloud" as FrameShape,
    photoBg: "#ECE5FF",
    Character: Bunny,
    charPos: "-top-14 left-6 w-24 sm:w-28",
    extra: <Star3D className="absolute right-7 top-7 w-9 animate-twinkle" />,
    offset: "lg:mt-14",
  },
  mint: {
    card: "bg-mint rounded-[3.6rem_6rem_3rem_5rem/5.6rem_3.6rem_5.2rem_3.2rem]",
    shape: "blob-2" as FrameShape,
    photoBg: "#E2F9EC",
    Character: Frog,
    charPos: "-top-10 right-8 w-24 sm:w-28",
    extra: <Heart className="absolute left-7 top-8 w-7 animate-float" color="#FFC9DF" />,
    offset: "lg:mt-4",
  },
} as const;

export function Groups({ photos }: { photos: (string | null)[] }) {
  const { t, locale } = useI18n();

  return (
    <section id="groups" aria-labelledby="groups-title" className="relative overflow-hidden bg-cream py-20 sm:py-24 lg:py-28">
      {/* top wave from white */}
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute left-0 top-0 h-8 w-full sm:h-12" aria-hidden>
        <path d="M0 0 H1440 V22 C1200 58 980 8 720 30 C460 52 240 10 0 36Z" fill="#ffffff" />
      </svg>
      <Cloud className="pointer-events-none absolute -left-10 top-28 hidden w-36 opacity-80 animate-float-slow md:block" />
      <FlowerFace className="pointer-events-none absolute -right-4 bottom-16 hidden w-20 animate-sway md:block" petal="#C6E9FF" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading id="groups-title" eyebrow={t.groups.eyebrow} title={t.groups.title} lead={t.groups.lead} tone="#FFE78A" />

        <ul className="mt-20 grid gap-x-8 gap-y-20 md:grid-cols-2 lg:mt-24 lg:grid-cols-3">
          {kindergarten.groups.map((g, i) => {
            const th = THEMES[g.color];
            const C = th.Character;
            return (
              <motion.li
                key={g.id}
                initial={{ opacity: 0, y: 40, rotate: i === 1 ? 2 : -2 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, margin: "-8%" }}
                transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className={`${th.offset} ${i === 2 ? "md:col-span-2 md:mx-auto md:w-[calc(50%-1rem)] lg:col-span-1 lg:w-auto" : ""}`}
              >
                <article
                  aria-labelledby={`${g.id}-title`}
                  className={`group relative px-6 pb-8 pt-8 shadow-[0_10px_0_rgba(57,46,88,0.06)] transition-transform duration-500 hover:-translate-y-2 sm:px-8 ${th.card}`}
                >
                  <C className={`absolute ${th.charPos} animate-float transition-transform duration-500 group-hover:-rotate-6`} />
                  {th.extra}

                  <div className="relative mx-auto aspect-[5/4] w-full max-w-[320px]">
                    <PhotoFrame
                      shape={th.shape}
                      src={photos[i]}
                      alt={`${g.name[locale]} — ${t.groups.photoAlt}`}
                      fill={th.photoBg}
                      className="h-full w-full"
                      placeholder={
                        <div className="flex flex-col items-center gap-2 pt-4 text-plum/60">
                          <C className="w-20 opacity-90" />
                          <span className="font-hand text-xl">{t.groups.photoSoon}</span>
                        </div>
                      }
                    />
                  </div>

                  <h3 id={`${g.id}-title`} className="mt-5 inline-flex items-center gap-2 font-display text-3xl font-black text-plum">
                    <span className={`h-3 w-3 rounded-full bg-white ring-4 ring-white/50`} aria-hidden />
                    {g.name[locale]}
                  </h3>
                  <p className="mt-2 text-[1.05rem] font-semibold leading-relaxed text-plum/80">{t.groups.texts[i]}</p>
                </article>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

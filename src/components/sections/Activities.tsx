"use client";

import { motion } from "motion/react";
import { kindergarten, type Activity } from "@/config/kindergarten";
import { useI18n } from "@/i18n/LanguageProvider";
import { CreativeScene, HeartScene, SandScene, SpeechScene } from "../decor/illustrations";
import { Rainbow, Sparkle, Squiggle, Star3D } from "../decor/shapes";
import { SectionHeading } from "../ui/SectionHeading";

type Look = {
  Scene: (p: { className?: string }) => React.ReactNode;
  wrap: string;
  shape: string;
  extra?: React.ReactNode;
  tag: string;
};

const LOOKS: Record<Activity["id"], Look> = {
  // speech bubble with a tail
  speech: {
    Scene: SpeechScene,
    wrap: "",
    shape: "bg-blush-soft rounded-[3rem_3rem_3rem_0.8rem]",
    tag: "bg-blush",
    extra: (
      <svg viewBox="0 0 60 40" className="absolute -bottom-[30px] left-0 h-10 w-16" aria-hidden>
        <path d="M0 0 H44 C30 8 18 22 4 38 C2 26 2 12 0 0Z" fill="#FFE6F0" />
      </svg>
    ),
  },
  // palette blob
  creative: {
    Scene: CreativeScene,
    wrap: "md:mt-16",
    shape: "bg-butter-soft rounded-[4.5rem_2.4rem_5rem_2.8rem/3.4rem_4.6rem_3rem_5rem]",
    tag: "bg-butter",
    extra: <Sparkle className="absolute -right-2 -top-3 w-9 animate-twinkle" color="#FFD45E" />,
  },
  // arch top, sandy wave bottom
  sand: {
    Scene: SandScene,
    wrap: "",
    shape: "bg-sky-soft rounded-t-[10rem] rounded-b-[2.4rem] pt-10",
    tag: "bg-sky",
    extra: <Star3D className="absolute -left-3 top-10 w-10 animate-twinkle" color="#FFE78A" />,
  },
  // soft cloud-ish heart card
  psychologist: {
    Scene: HeartScene,
    wrap: "md:mt-16",
    shape: "bg-lavender-soft rounded-[2.6rem_5.6rem_2.6rem_5.6rem]",
    tag: "bg-lavender",
    extra: <Rainbow className="absolute -right-3 -top-7 w-24 rotate-12" />,
  },
};

export function Activities() {
  const { t, locale } = useI18n();

  return (
    <section id="activities" aria-labelledby="activities-title" className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute left-0 top-0 h-8 w-full sm:h-12" aria-hidden>
        <path d="M0 0 H1440 V18 C1300 46 1120 54 940 34 C760 14 600 10 420 30 C260 48 120 44 0 24Z" fill="#E2F9EC" />
      </svg>
      <Squiggle className="pointer-events-none absolute right-[8%] top-24 hidden w-28 lg:block" color="#FFC9DF" />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading id="activities-title" eyebrow={t.activities.eyebrow} title={t.activities.title} lead={t.activities.lead} tone="#FFC9DF" />

        <ul className="mt-14 grid items-start gap-x-10 gap-y-14 md:grid-cols-2 lg:mt-16">
          {kindergarten.activities.map((a, i) => {
            const L = LOOKS[a.id];
            return (
              <motion.li
                key={a.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8%" }}
                transition={{ duration: 0.75, delay: (i % 2) * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className={L.wrap}
              >
                <motion.article
                  whileHover={{ y: -8, rotate: i % 2 ? 0.8 : -0.8 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  aria-labelledby={`act-${a.id}`}
                  className={`group relative px-6 pb-8 pt-6 sm:px-8 ${L.shape}`}
                >
                  {L.extra}
                  <motion.div
                    initial={{ scale: 0.85, rotate: -4 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 160, damping: 12 }}
                    className="mx-auto w-full max-w-[300px] transition-transform duration-500 group-hover:scale-[1.04]"
                  >
                    <L.Scene className="h-auto w-full" />
                  </motion.div>
                  <h3 id={`act-${a.id}`} className="mt-4 font-display text-[1.65rem] font-black leading-tight text-plum">
                    <span className={`mr-2 inline-block h-3.5 w-3.5 rounded-full align-middle ${L.tag}`} aria-hidden />
                    {a.title[locale]}
                  </h3>
                  <p className="mt-2 text-[1.05rem] leading-relaxed text-plum/80">{a.text[locale]}</p>
                </motion.article>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

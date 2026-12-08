"use client";

import { motion } from "motion/react";
import { Clock3 } from "lucide-react";
import { kindergarten } from "@/config/kindergarten";
import { useI18n } from "@/i18n/LanguageProvider";
import { Apple, Bee, Cloud, Dots, FlowerFace, Sparkle, Star3D } from "../decor/shapes";
import { PhotoFrame } from "../ui/PhotoFrame";
import { SectionHeading } from "../ui/SectionHeading";

const FEATURE_STYLE = [
  { bg: "bg-lavender", radius: "rounded-[46%_54%_42%_58%/55%_45%_55%_45%]", icon: <span className="font-display text-xl font-black text-plum">Әә</span> },
  { bg: "bg-blush", radius: "rounded-[58%_42%_55%_45%/45%_58%_42%_55%]", icon: <span className="font-display text-lg font-black text-plum">2–5</span> },
  { bg: "bg-butter", radius: "rounded-[50%_50%_40%_60%/60%_40%_60%_40%]", icon: <span className="font-display text-2xl font-black text-plum">3</span> },
  { bg: "bg-mint", radius: "rounded-[42%_58%_60%_40%/50%_50%_50%_50%]", icon: <Apple className="h-8 w-8" /> },
  { bg: "bg-sky", radius: "rounded-[55%_45%_48%_52%/42%_56%_44%_58%]", icon: <Star3D className="h-8 w-8" /> },
];

function AboutPlaceholder() {
  return (
    <div className="absolute inset-0 bg-gradient-to-br from-butter-soft via-blush-soft to-lavender-soft">
      <Cloud className="absolute left-[12%] top-[18%] w-[38%] animate-float-slow" face />
      <FlowerFace className="absolute bottom-[16%] left-[18%] w-[28%] animate-sway" petal="#FFC9DF" />
      <FlowerFace className="absolute bottom-[22%] right-[16%] w-[24%] animate-sway [animation-delay:-2s]" petal="#CDBBFF" />
      <Star3D className="absolute right-[22%] top-[24%] w-[16%] animate-twinkle" />
    </div>
  );
}

export function About({ photo }: { photo: string | null }) {
  const { t } = useI18n();
  const { open, close } = kindergarten.schedule;

  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
      <Dots className="pointer-events-none absolute right-6 top-10 hidden w-16 text-lavender/70 md:block" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {/* photo in flower shape */}
        <motion.div
          initial={{ opacity: 0, rotate: -8, scale: 0.92 }}
          whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[300px] sm:max-w-[400px] lg:max-w-[460px]"
        >
          <div className="absolute inset-[-5%] rounded-full bg-[conic-gradient(from_20deg,#FFE78A,#FFC9DF,#CDBBFF,#C6E9FF,#B9F0D0,#FFE78A)] opacity-40 blur-2xl" aria-hidden />
          <div className="relative aspect-square">
            <div className="absolute inset-0 animate-[spin_70s_linear_infinite] bg-white" style={{ clipPath: "url(#clip-flower)" }} aria-hidden />
            <PhotoFrame
              shape="flower"
              src={photo}
              alt={t.about.photoAlt}
              className="absolute inset-[4%]"
              placeholder={<AboutPlaceholder />}
            />
          </div>
          <Bee className="absolute -right-2 top-4 w-16 animate-float sm:w-20" />
          <Sparkle className="absolute -left-1 top-1/3 w-7 animate-twinkle" color="#FFE78A" />
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2">
            <p className="inline-flex -rotate-2 items-center gap-2 whitespace-nowrap rounded-[1.4rem_2rem_1.6rem_2rem] bg-plum px-4 py-2 text-sm font-extrabold text-white shadow-[0_5px_0_#221a38] sm:text-base">
              <Clock3 className="h-4 w-4 text-butter" aria-hidden />
              <span>
                {t.about.hours}: {open}–{close}
              </span>
            </p>
          </div>
        </motion.div>

        {/* text */}
        <div>
          <SectionHeading id="about-title" eyebrow={t.about.eyebrow} title={t.about.title} align="left" tone="#FFC9DF" />
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-5 max-w-2xl text-[1.06rem] leading-relaxed text-plum/80 sm:text-lg text-pretty"
          >
            {t.about.text}
          </motion.p>

          <ul className="mt-9 grid gap-x-6 gap-y-4 sm:grid-cols-2">
            {t.about.features.map((f, i) => {
              const s = FEATURE_STYLE[i % FEATURE_STYLE.length];
              return (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: 0.1 + i * 0.08 }}
                  className={`group flex items-center gap-4 ${i === 4 ? "sm:col-span-2" : ""} ${i % 2 ? "sm:translate-y-3" : ""}`}
                >
                  <span
                    className={`grid h-14 w-14 shrink-0 place-items-center ${s.bg} ${s.radius} shadow-[0_4px_0_rgba(57,46,88,0.08)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110`}
                    aria-hidden
                  >
                    {s.icon}
                  </span>
                  <span className="text-[1.05rem] font-bold leading-snug text-plum">{f}</span>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

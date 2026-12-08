"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { kindergarten } from "@/config/kindergarten";
import { useI18n } from "@/i18n/LanguageProvider";
import { Apple, Banana, Broccoli, Carrot, Cherry, Pear, Sparkle, Strawberry } from "../decor/shapes";
import { Plate } from "../decor/illustrations";
import { SectionHeading } from "../ui/SectionHeading";

/* Food items orbiting the plate (positions in % of the plate box) */
const FOODS = [
  { C: Apple, pos: "left-[2%] top-[10%] w-[15%]", delay: 0.1 },
  { C: Carrot, pos: "right-[4%] top-[4%] w-[11%] rotate-[24deg]", delay: 0.25 },
  { C: Strawberry, pos: "right-[-2%] top-[46%] w-[13%]", delay: 0.4 },
  { C: Broccoli, pos: "left-[-3%] top-[52%] w-[14%]", delay: 0.55 },
  { C: Banana, pos: "bottom-[2%] left-[14%] w-[18%] -rotate-12", delay: 0.7 },
  { C: Pear, pos: "bottom-[0%] right-[14%] w-[12%]", delay: 0.85 },
] as const;

/* The five meal "dots" on the plate rim */
const MEAL_COLORS = ["#FFE78A", "#FFC9DF", "#B9F0D0", "#C6E9FF", "#CDBBFF"];

export function Nutrition() {
  const { t, locale } = useI18n();
  const meals = kindergarten.facts.mealsPerDay;
  const menu = kindergarten.menu;
  const [day, setDay] = useState(0);

  return (
    <section id="nutrition" aria-labelledby="nutrition-title" className="relative overflow-hidden bg-mint-soft py-20 sm:py-24 lg:py-28">
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute left-0 top-0 h-8 w-full sm:h-12" aria-hidden>
        <path d="M0 0 H1440 V30 C1260 6 1080 50 900 34 C720 18 560 52 380 40 C220 30 100 12 0 26Z" fill="#FFFAF0" />
      </svg>
      {/* soft circles */}
      <div className="pointer-events-none absolute -right-20 top-20 h-72 w-72 rounded-full border-[18px] border-white/60" aria-hidden />
      <div className="pointer-events-none absolute -left-16 bottom-10 h-52 w-52 rounded-full bg-butter/40" aria-hidden />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
        <div className="lg:order-2">
          <SectionHeading id="nutrition-title" eyebrow={t.nutrition.eyebrow} title={t.nutrition.title} align="left" tone="#7FD3A6" />

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 inline-flex items-center gap-4 rounded-[2.4rem_1.6rem_2.6rem_1.8rem] bg-white py-3 pl-3 pr-6 shadow-[0_8px_0_rgba(57,46,88,0.06)]"
          >
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-[48%_52%_44%_56%/56%_44%_56%_44%] bg-butter font-display text-4xl font-black text-plum">
              {meals}
            </span>
            <span className="font-display text-[clamp(1.2rem,2.4vw,1.6rem)] font-black leading-tight text-plum">{t.nutrition.accent}</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-6 max-w-xl text-[1.06rem] leading-relaxed text-plum/80 sm:text-lg text-pretty"
          >
            {t.nutrition.text}
          </motion.p>

          {/* 5 meals infographic */}
          <ol className="mt-8 flex flex-wrap gap-3" aria-label={t.nutrition.accent}>
            {Array.from({ length: meals }).map((_, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, y: 16, scale: 0.6 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.35 + i * 0.14, type: "spring", stiffness: 220, damping: 16 }}
                className="grid h-14 w-14 place-items-center rounded-full font-display text-xl font-black text-plum shadow-[0_4px_0_rgba(57,46,88,0.1)]"
                style={{ background: MEAL_COLORS[i % MEAL_COLORS.length] }}
              >
                <span className="sr-only">{`${i + 1} ${t.nutrition.mealLabel}`}</span>
                <span aria-hidden>{i + 1}</span>
              </motion.li>
            ))}
          </ol>
        </div>

        {/* plate visual */}
        <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[440px] lg:order-1 lg:max-w-[520px]">
          <span className="sr-only">{t.nutrition.plateLabel}</span>
          <div className="relative aspect-square" aria-hidden>
            <motion.div
              initial={{ opacity: 0, rotate: -30, scale: 0.8 }}
              whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-[8%]"
            >
              <Plate className="h-full w-full" />
              {/* rim dots */}
              {MEAL_COLORS.map((c, i) => {
                const a = (i / MEAL_COLORS.length) * Math.PI * 2 - Math.PI / 2;
                const r = 34.3; // % of box: plate rim radius (103 of 300 viewBox units)
                return (
                  <motion.span
                    key={c}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 + i * 0.15, type: "spring", stiffness: 260, damping: 14 }}
                    className="absolute h-[9%] w-[9%] -translate-x-1/2 -translate-y-1/2 rounded-full ring-4 ring-white"
                    style={{ left: `${50 + r * Math.cos(a)}%`, top: `${50 + r * Math.sin(a)}%`, background: c }}
                  />
                );
              })}
              {/* the big 5 */}
              <div className="absolute inset-0 grid place-items-center">
                <div className="flex flex-col items-center">
                  <motion.span
                    initial={{ scale: 0.4, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, type: "spring", stiffness: 180, damping: 12 }}
                    className="bg-gradient-to-b from-[#FFB35C] to-blush-deep bg-clip-text font-display text-[clamp(6rem,22vw,10rem)] font-black leading-none text-transparent"
                  >
                    {meals}
                  </motion.span>
                  <span className="-mt-2 font-hand text-[clamp(1.4rem,4vw,2rem)] font-bold text-plum-soft">
                    {t.nutrition.plateCaption}
                  </span>
                </div>
              </div>
            </motion.div>

            {FOODS.map(({ C, pos, delay }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30, scale: 0.5 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + delay, type: "spring", stiffness: 160, damping: 14 }}
                className={`absolute ${pos}`}
              >
                <C className={`w-full paper ${i % 2 ? "animate-float" : "animate-float-slow"}`} style={{ animationDelay: `${-i * 0.9}s` }} />
              </motion.div>
            ))}
            <Cherry className="absolute left-[42%] top-[-2%] w-[11%] animate-sway" />
            <Sparkle className="absolute right-[24%] top-[18%] w-[5%] animate-twinkle" color="#fff" />
          </div>
        </div>
      </div>

      {/* Weekly menu — rendered only when a real menu is added to config */}
      <div className="relative mx-auto mt-14 max-w-4xl px-5 sm:px-8">
        {menu.length > 0 ? (
          <div className="rounded-[2.6rem_2rem_2.8rem_2.2rem] bg-white p-6 shadow-[0_8px_0_rgba(57,46,88,0.05)] sm:p-8">
            <h3 className="font-display text-2xl font-black text-plum">{t.nutrition.menuTitle}</h3>
            <div role="tablist" aria-label={t.nutrition.menuTitle} className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1">
              {menu.map((d, i) => (
                <button
                  key={i}
                  role="tab"
                  type="button"
                  aria-selected={day === i}
                  aria-controls={`menu-panel-${i}`}
                  id={`menu-tab-${i}`}
                  onClick={() => setDay(i)}
                  className={`min-h-11 shrink-0 rounded-full px-4 font-bold transition-colors ${day === i ? "bg-mint text-plum" : "bg-mint-soft text-plum/70 hover:text-plum"}`}
                >
                  {d.day[locale]}
                </button>
              ))}
            </div>
            {menu[day] && (
              <ul id={`menu-panel-${day}`} role="tabpanel" aria-labelledby={`menu-tab-${day}`} className="mt-5 grid gap-3 sm:grid-cols-2">
                {menu[day].meals.map((m, i) => (
                  <li key={i} className="rounded-[1.4rem] bg-mint-soft px-4 py-3">
                    <p className="font-extrabold text-plum">{m.title[locale]}</p>
                    <p className="text-plum/75">{m.items[locale]}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : (
          <p className="mx-auto w-fit max-w-full rounded-full bg-white/80 px-5 py-2.5 text-center text-[0.98rem] font-semibold text-plum/70">
            {t.nutrition.menuSoon}
          </p>
        )}
      </div>
    </section>
  );
}

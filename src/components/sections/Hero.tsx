"use client";

import { motion } from "motion/react";
import { ArrowDown, Sparkles } from "lucide-react";
import { kindergarten, whatsappLink, whatsappMessage } from "@/config/kindergarten";
import { useI18n } from "@/i18n/LanguageProvider";
import { scrollToId } from "@/lib/useActiveSection";
import { Bird, Bunny, Chick, Cloud, FlowerFace, Frog, LogoMark, Rainbow, Sparkle, Star3D, Sun } from "../decor/shapes";
import { PhotoFrame } from "../ui/PhotoFrame";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";

const ease = [0.22, 1, 0.36, 1] as const;

/* ───── fairy-tale chips ───── */
type ChipKind = "age" | "groups" | "meals";
function ChipIcon({ kind }: { kind: ChipKind }) {
  if (kind === "age")
    return (
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-blush">
        <svg viewBox="0 0 32 40" className="h-7 w-6" aria-hidden>
          <ellipse cx="16" cy="14" rx="11" ry="13" fill="#FF8FA8" />
          <path d="M16 27 L13 31 H19Z" fill="#FF8FA8" />
          <path d="M16 31 C14 34 18 36 16 40" stroke="#392E58" strokeWidth="1.4" fill="none" />
          <path d="M10 9 Q12 6 15 6" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      </span>
    );
  if (kind === "groups")
    return (
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-mint">
        <svg viewBox="0 0 36 32" className="h-6 w-7" aria-hidden>
          <path d="M4 16 L18 4 L32 16 V29 H4Z" fill="#fff" />
          <path d="M2 17 L18 3 L34 17" stroke="#5DBF8A" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="14" y="19" width="8" height="10" rx="3" fill="#FFC9DF" />
          <circle cx="18" cy="12.5" r="2.6" fill="#FFE78A" />
        </svg>
      </span>
    );
  return (
    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-butter">
      <svg viewBox="0 0 36 30" className="h-6 w-7" aria-hidden>
        <path d="M3 13 H33 C33 22 26 28 18 28 C10 28 3 22 3 13Z" fill="#fff" />
        <path d="M10 12 C10 7 14 5 16 8 C17 3 24 4 23 9 C26 7 29 10 27 12Z" fill="#7FD3A6" />
        <circle cx="14" cy="11" r="3.4" fill="#FF8FA8" />
      </svg>
    </span>
  );
}

const CHIP_STYLE: Record<ChipKind, string> = {
  age: "rounded-[2rem_1.4rem_2.2rem_1.6rem] -rotate-3",
  groups: "rounded-[1.4rem_2.2rem_1.5rem_2.4rem] rotate-2",
  meals: "rounded-[2.2rem_1.8rem_1.4rem_2.2rem] -rotate-1",
};

function Chip({ kind, label, className = "" }: { kind: ChipKind; label: string; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 bg-white py-2 pl-2 pr-4 text-[0.98rem] font-extrabold leading-tight text-plum shadow-[0_6px_0_rgba(57,46,88,0.08),0_16px_30px_-16px_rgba(57,46,88,0.35)] ${CHIP_STYLE[kind]} ${className}`}
    >
      <ChipIcon kind={kind} />
      {label}
    </span>
  );
}

/* ───── placeholder scene shown inside the hero arch until a real photo is added ───── */
function HeroScene() {
  return (
    <div className="absolute inset-0 bg-gradient-to-b from-sky via-sky-soft to-cream">
      <LogoMark className="absolute left-1/2 top-[13%] w-[30%] -translate-x-1/2 animate-float" />
      <Cloud className="absolute left-[6%] top-[42%] w-[30%] animate-float-slow" />
      <Cloud className="absolute right-[4%] top-[34%] w-[24%] animate-float" />
      <svg viewBox="0 0 200 80" preserveAspectRatio="none" className="absolute bottom-0 h-[34%] w-full" aria-hidden>
        <path d="M0 40 C40 10 80 20 110 34 C140 46 170 22 200 30 V80 H0Z" fill="#B9F0D0" />
        <path d="M0 58 C50 40 90 60 130 52 C160 46 180 50 200 56 V80 H0Z" fill="#9BE3BB" />
      </svg>
      <Chick className="absolute bottom-[12%] left-[10%] w-[24%]" />
      <Bunny className="absolute bottom-[14%] left-[38%] w-[25%]" />
      <Frog className="absolute bottom-[10%] right-[8%] w-[26%]" />
    </div>
  );
}

export function Hero({ photo }: { photo: string | null }) {
  const { t, locale } = useI18n();
  const waHref = whatsappLink(kindergarten.phones.main.e164, whatsappMessage[locale]);

  const nameLine = (
    <span className="block bg-gradient-to-r from-lavender-deep via-[#b86fd8] to-blush-deep bg-clip-text pb-[0.08em] text-[clamp(3.6rem,13vw,7.6rem)] font-black leading-[1.02] tracking-tight text-transparent lg:text-[clamp(4.6rem,7.4vw,7.6rem)]">
      «Айару»
    </span>
  );
  const wordLine = (
    <span className="block text-[clamp(1.9rem,6.6vw,3.4rem)] font-black leading-[1.1] text-plum lg:text-[clamp(2.2rem,3.3vw,3.4rem)]">
      {locale === "kz" ? "балабақшасы" : "Детский сад"}
    </span>
  );

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-gradient-to-b from-sky-soft via-cream to-cream pt-[calc(env(safe-area-inset-top)+92px)] sm:pt-[110px]"
    >
      {/* ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-lavender/40 blur-3xl" />
        <div className="absolute -right-16 bottom-10 h-80 w-80 rounded-full bg-blush/40 blur-3xl" />
        <div className="absolute left-1/3 top-1/2 h-64 w-64 rounded-full bg-butter/30 blur-3xl" />
        <div className="absolute left-0 top-[88px] w-full overflow-hidden">
          <Cloud className="w-28 opacity-80 animate-drift sm:w-40" />
        </div>
        <div className="absolute left-0 top-[52%] hidden w-full overflow-hidden lg:block">
          <Cloud className="ml-[42%] w-24 opacity-70 animate-drift-slow" />
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-x-8 px-5 pb-16 sm:px-8 lg:min-h-[calc(100svh-110px)] lg:grid-cols-[1.02fr_1fr] lg:pb-24 xl:gap-x-14">
        {/* ── text ── */}
        <div className="relative z-10 text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 14, rotate: -6 }}
            animate={{ opacity: 1, y: 0, rotate: -3 }}
            transition={{ duration: 0.6, ease }}
            className="inline-flex items-center gap-2 rounded-[1.4rem_2rem_1.6rem_2rem] bg-butter px-4 py-1.5 font-hand text-[1.45rem] font-bold leading-tight text-plum shadow-[0_4px_0_#F5C94C] sm:text-2xl"
          >
            <Sparkles className="h-4 w-4" aria-hidden />
            {t.hero.badge}
          </motion.p>

          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="mt-4 font-display"
          >
            {locale === "kz" ? (
              <>
                {nameLine}{" "}
                {wordLine}
              </>
            ) : (
              <>
                {wordLine}{" "}
                {nameLine}
              </>
            )}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease }}
            className="mx-auto mt-4 max-w-xl text-[clamp(1.15rem,2.6vw,1.6rem)] font-extrabold leading-snug text-plum-soft text-balance lg:mx-0"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease }}
            className="mx-auto mt-4 hidden max-w-lg text-lg leading-relaxed text-plum/75 text-pretty sm:block lg:mx-0"
          >
            {t.hero.text}
          </motion.p>

          {/* desktop / tablet CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease }}
            className="mt-8 hidden flex-wrap items-center gap-4 sm:flex sm:justify-center lg:justify-start"
          >
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-14 items-center gap-3 rounded-[2rem_1.6rem_2rem_1.6rem] bg-wa-deep px-7 text-lg font-extrabold text-white shadow-[0_6px_0_#0d6b38] transition-transform hover:-translate-y-1 active:translate-y-1 active:shadow-none"
            >
              <WhatsAppIcon className="h-6 w-6 transition-transform group-hover:rotate-12" />
              {t.hero.ctaContact}
            </a>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("about");
              }}
              className="group inline-flex min-h-14 items-center gap-2 rounded-[1.6rem_2rem_1.6rem_2rem] bg-white px-7 text-lg font-extrabold text-plum shadow-[inset_0_0_0_3px_#CDBBFF,0_6px_0_#CDBBFF] transition-transform hover:-translate-y-1 active:translate-y-1"
            >
              {t.hero.ctaAbout}
              <ArrowDown className="h-5 w-5 transition-transform group-hover:translate-y-0.5" aria-hidden />
            </a>
          </motion.div>
        </div>

        {/* ── composition ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease }}
          className="relative mx-auto mt-8 w-full max-w-[min(88vw,380px)] sm:max-w-[460px] lg:mt-0 lg:max-w-[580px]"
        >
          <span className="sr-only">{t.hero.artLabel}</span>
          <div className="relative aspect-[1/1.02]">
            {/* backdrop blob */}
            <svg viewBox="0 0 200 200" className="absolute inset-[4%] h-[92%] w-[92%]" aria-hidden>
              <path
                d="M100 8 C140 4 182 26 190 70 C198 112 186 158 146 182 C112 202 62 196 34 168 C6 140 2 92 16 58 C30 24 62 10 100 8Z"
                fill="#ECE5FF"
              />
              <path
                d="M100 8 C140 4 182 26 190 70 C198 112 186 158 146 182 C112 202 62 196 34 168 C6 140 2 92 16 58 C30 24 62 10 100 8Z"
                fill="none"
                stroke="#CDBBFF"
                strokeWidth="1.6"
                strokeDasharray="3 6"
                strokeLinecap="round"
                transform="translate(100 100) scale(1.05) translate(-100 -100)"
              />
            </svg>

            <Rainbow className="absolute left-[2%] top-[6%] w-[44%] -rotate-12 paper" />
            <Sun className="absolute right-[2%] top-[0%] w-[23%] animate-spin-slow paper" />

            {/* arch photo with white frame */}
            <div className="absolute left-1/2 top-[14%] w-[60%] -translate-x-1/2">
              <div
                className="relative aspect-[4/5] bg-white p-[3.5%] shadow-soft"
                style={{ clipPath: "url(#clip-arch)", WebkitClipPath: "url(#clip-arch)" }}
              >
                <PhotoFrame shape="arch" src={photo} alt={t.hero.photoAlt} priority className="h-full w-full" placeholder={<HeroScene />} />
              </div>
            </div>

            <Cloud className="absolute -left-[2%] top-[46%] w-[30%] animate-float-slow paper" face />
            <Cloud className="absolute right-[-3%] top-[30%] w-[24%] animate-float paper" />
            <FlowerFace stem className="absolute bottom-[-1%] left-[8%] w-[17%] origin-bottom animate-sway" petal="#FFC9DF" />
            <FlowerFace stem className="absolute bottom-[-2%] right-[10%] w-[15%] origin-bottom animate-sway [animation-delay:-2s]" petal="#CDBBFF" center="#FFE78A" />
            <Star3D className="absolute left-[18%] top-[2%] w-[9%] animate-twinkle" />
            <Star3D className="absolute right-[24%] bottom-[18%] w-[8%] animate-twinkle [animation-delay:-1.4s]" color="#FFC9DF" shade="#F5A3C4" />
            <Sparkle className="absolute left-[30%] bottom-[10%] w-[5%] animate-twinkle" color="#FFE78A" />
            <Bird className="absolute right-[18%] top-[16%] w-[13%] animate-float" color="#C6E9FF" />

            {/* desktop chips on the composition */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7, duration: 0.6, ease }}
              className="absolute left-[-2%] top-[64%] hidden lg:block xl:left-[-6%]"
            >
              <Chip kind="age" label={t.hero.chipAge} className="animate-float [animation-delay:-1s]" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.85, duration: 0.6, ease }}
              className="absolute right-[-1%] top-[50%] hidden lg:block xl:right-[-6%]"
            >
              <Chip kind="groups" label={t.hero.chipGroups} className="animate-float-slow" />
            </motion.div>
            <div className="absolute bottom-[3%] left-1/2 hidden -translate-x-1/2 lg:block">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.6, ease }}>
                <Chip kind="meals" label={t.hero.chipMeals} className="animate-float [animation-delay:-3s] whitespace-nowrap" />
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* ── mobile CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6, ease }}
          className="mt-8 sm:hidden"
        >
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-14 w-full items-center justify-center gap-3 rounded-[2rem_1.6rem_2rem_1.6rem] bg-wa-deep px-6 text-[1.1rem] font-extrabold text-white shadow-[0_6px_0_#0d6b38] active:translate-y-1 active:shadow-none"
          >
            <WhatsAppIcon className="h-6 w-6" />
            {t.hero.ctaContact}
          </a>
        </motion.div>

        {/* ── mobile / tablet chips ── */}
        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65, duration: 0.6 }}
          className="mt-7 flex flex-wrap justify-center gap-x-3 gap-y-4 lg:hidden"
        >
          <li><Chip kind="age" label={t.hero.chipAge} /></li>
          <li><Chip kind="groups" label={t.hero.chipGroups} /></li>
          <li><Chip kind="meals" label={t.hero.chipMeals} /></li>
        </motion.ul>
      </div>

      {/* wavy divider */}
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-10 w-full sm:h-16" aria-hidden>
        <path d="M0 50 C180 10 360 10 540 40 C720 70 900 76 1080 46 C1260 16 1360 22 1440 36 V80 H0Z" fill="#ffffff" />
      </svg>
    </section>
  );
}

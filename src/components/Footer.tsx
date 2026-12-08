"use client";

import { useSyncExternalStore } from "react";
import { ArrowUp, Clock3, MapPin, Phone } from "lucide-react";
import { kindergarten, telLink } from "@/config/kindergarten";
import { useI18n } from "@/i18n/LanguageProvider";
import { SECTION_IDS } from "@/i18n/translations";
import { scrollToId } from "@/lib/useActiveSection";
import { Logo } from "./Header";
import { Cloud, Star3D } from "./decor/shapes";

const BUILD_YEAR = new Date().getFullYear();
const noop = () => () => {};

/** Current year on the client (the static HTML holds the build year until hydration). */
function useYear() {
  return useSyncExternalStore(noop, () => new Date().getFullYear(), () => BUILD_YEAR);
}

export function Footer() {
  const { t, locale } = useI18n();
  const year = useYear();
  const { main, extra } = kindergarten.phones;
  const a = kindergarten.address;

  return (
    <footer className="relative overflow-hidden bg-lavender-soft pb-28 pt-20 sm:pb-32">
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute left-0 top-0 h-8 w-full sm:h-12" aria-hidden>
        <path d="M0 0 H1440 V22 C1300 48 1140 48 980 30 C820 12 640 14 480 34 C320 54 160 46 0 26Z" fill="#FFFAF0" />
      </svg>
      <Cloud className="pointer-events-none absolute -right-6 bottom-10 w-28 opacity-90 animate-float-slow" />
      <Star3D className="pointer-events-none absolute left-[46%] top-14 hidden w-8 animate-twinkle md:block" />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Logo
            onClick={(e) => {
              e.preventDefault();
              scrollToId("top");
            }}
          />
          <p className="mt-4 max-w-sm leading-relaxed text-plum/75">{t.footer.about}</p>
        </div>

        <nav aria-label={t.footer.nav}>
          <h2 className="font-display text-lg font-black text-plum">{t.footer.nav}</h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 md:grid-cols-1">
            {SECTION_IDS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId(id);
                  }}
                  className="inline-block py-1 font-semibold text-plum/75 transition-colors hover:text-plum"
                >
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-lg font-black text-plum">{t.footer.contacts}</h2>
          <ul className="mt-3 space-y-3 text-plum/80">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-lavender-deep" aria-hidden />
              <span>
                {a.city[locale]}, {a.district[locale]}, {a.microdistrict[locale]}
              </span>
            </li>
            <li className="flex gap-2.5">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-lavender-deep" aria-hidden />
              <span className="flex flex-col">
                <a href={telLink(main.e164)} className="font-bold text-plum hover:underline">
                  {main.display}
                </a>
                <a href={telLink(extra.e164)} className="hover:underline">
                  {extra.person?.[locale]}: {extra.display}
                </a>
              </span>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-lg font-black text-plum">{t.footer.hours}</h2>
          <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-extrabold text-plum">
            <Clock3 className="h-5 w-5 text-lavender-deep" aria-hidden />
            {kindergarten.schedule.open}–{kindergarten.schedule.close}
          </p>
        </div>
      </div>

      <div className="relative mx-auto mt-12 flex max-w-7xl flex-col items-center justify-between gap-4 border-t-2 border-dashed border-lavender px-5 pt-6 text-center text-sm text-plum/65 sm:flex-row sm:px-8 sm:text-left">
        <p>
          © {year} {kindergarten.name[locale]}. {t.footer.rights}
        </p>
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            scrollToId("top");
          }}
          className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 font-bold text-plum hover:-translate-y-0.5 transition-transform"
        >
          <ArrowUp className="h-4 w-4" aria-hidden />
          {t.footer.up}
        </a>
      </div>
    </footer>
  );
}

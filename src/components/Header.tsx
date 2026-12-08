"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MessageCircleHeart, Phone } from "lucide-react";
import { kindergarten, telLink, whatsappLink, whatsappMessage } from "@/config/kindergarten";
import { useI18n } from "@/i18n/LanguageProvider";
import { SECTION_IDS, type SectionId } from "@/i18n/translations";
import { scrollToId, useActiveSection } from "@/lib/useActiveSection";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Cloud, LogoMark, Star3D } from "./decor/shapes";
import { WhatsAppIcon } from "./ui/WhatsAppIcon";

const PILL_COLORS: Record<SectionId, string> = {
  about: "bg-lavender",
  groups: "bg-butter",
  nutrition: "bg-mint",
  activities: "bg-blush",
  gallery: "bg-sky",
  documents: "bg-butter-soft",
  contacts: "bg-lavender-soft",
};
const PILL_TILT = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "-rotate-2", "rotate-1", "-rotate-1"];

export function Logo({ onClick }: { onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void }) {
  const { t, locale } = useI18n();
  return (
    <a href="#top" onClick={onClick} aria-label={`${kindergarten.name[locale]} — ${t.nav.home}`} className="group flex items-center gap-2.5 rounded-full">
      <LogoMark className="h-11 w-11 shrink-0 transition-transform duration-500 group-hover:-rotate-12 sm:h-12 sm:w-12" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.45rem] font-black tracking-tight text-plum sm:text-[1.6rem]">Айару</span>
        <span className="font-hand text-[0.95rem] leading-none text-plum-soft">
          {locale === "kz" ? "балабақшасы" : "детский сад"}
        </span>
      </span>
    </a>
  );
}

export function Header() {
  const { t, locale } = useI18n();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(SECTION_IDS);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu: lock scroll, make page inert, close on Escape, close when resized to desktop.
  useEffect(() => {
    if (!open) return;
    const main = document.getElementById("page-content");
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    main?.setAttribute("inert", "");
    document.body.dataset.menuOpen = "true";
    const first = panelRef.current?.querySelector<HTMLElement>("a,button");
    first?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        burgerRef.current?.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 1280px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = prevOverflow;
      main?.removeAttribute("inert");
      delete document.body.dataset.menuOpen;
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setOpen(false);
    // wait one frame so the scroll lock is released before scrolling
    requestAnimationFrame(() => requestAnimationFrame(() => scrollToId(id)));
  };

  const waHref = whatsappLink(kindergarten.phones.main.e164, whatsappMessage[locale]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-[max(0.5rem,env(safe-area-inset-top))] sm:px-5 sm:pt-3">
      <a
        href="#main"
        className="sr-only rounded-full bg-plum px-4 py-2 font-bold text-white focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60]"
      >
        {t.meta.skip}
      </a>

      <div
        className={`relative z-50 mx-auto flex h-[60px] max-w-7xl items-center justify-between gap-3 rounded-[2rem] px-3 transition-all duration-500 sm:h-[64px] sm:px-5 ${
          scrolled || open ? "bg-white/85 shadow-soft backdrop-blur-md" : "bg-white/55 backdrop-blur-sm"
        }`}
      >
        <Logo onClick={go("top")} />

        <nav aria-label={t.nav.mainNav} className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {SECTION_IDS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={go(id)}
                  aria-current={active === id ? "true" : undefined}
                  className="relative block rounded-full px-3.5 py-2 text-[0.95rem] font-bold text-plum/80 transition-colors hover:text-plum"
                >
                  {active === id && (
                    <motion.span
                      layoutId="nav-blob"
                      className={`absolute inset-0 -z-10 rounded-[999px_999px_999px_999px/70%_80%_70%_80%] ${PILL_COLORS[id]}`}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden min-[400px]:block">
            <LanguageSwitcher idSuffix="-header" />
          </div>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-plum px-5 py-2.5 text-[0.95rem] font-extrabold text-white shadow-[0_4px_0_#221a38] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none md:inline-flex"
          >
            <MessageCircleHeart className="h-[18px] w-[18px]" aria-hidden />
            {t.nav.contactBtn}
          </a>

          <button
            ref={burgerRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            className="relative grid h-12 w-12 place-items-center rounded-[46%_54%_50%_50%/55%_45%_55%_45%] bg-lavender text-plum shadow-[0_4px_0_#b3a0f0] transition-transform active:translate-y-0.5 active:shadow-none xl:hidden"
          >
            <span className="relative block h-4 w-5" aria-hidden>
              <span className={`absolute left-0 h-[3px] w-5 rounded-full bg-plum transition-all duration-300 ${open ? "top-[6.5px] rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-[6.5px] h-[3px] w-3.5 rounded-full bg-plum transition-all duration-300 ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-[3px] w-5 rounded-full bg-plum transition-all duration-300 ${open ? "top-[6.5px] -rotate-45" : "top-[13px]"}`} />
            </span>
          </button>
        </div>
      </div>

      {/* ───── Mobile menu ───── */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              className="fixed inset-0 z-40 bg-plum/25 backdrop-blur-[3px] xl:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              aria-hidden
            />
            <motion.div
              key="panel"
              id="mobile-menu"
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label={t.nav.menu}
              className="fixed inset-x-0 top-0 z-40 max-h-dvh overflow-y-auto overscroll-contain xl:hidden"
              initial={{ y: "-100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-105%" }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
            >
              <div className="relative bg-gradient-to-b from-lavender-soft via-[#f4efff] to-cream px-5 pb-6 pt-[calc(env(safe-area-inset-top)+88px)]">
                <Cloud className="pointer-events-none absolute -left-6 top-24 w-24 opacity-90 animate-float-slow" aria-hidden />
                <Star3D className="pointer-events-none absolute right-6 top-[100px] w-9 animate-twinkle" aria-hidden />

                <nav aria-label={t.nav.mainNav} className="relative mx-auto max-w-md">
                  <ul className="grid grid-cols-2 gap-3">
                    {SECTION_IDS.map((id, i) => (
                      <motion.li
                        key={id}
                        initial={{ opacity: 0, y: 18, scale: 0.92 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ delay: 0.08 + i * 0.045, type: "spring", stiffness: 300, damping: 22 }}
                        className={i === SECTION_IDS.length - 1 ? "col-span-2" : ""}
                      >
                        <a
                          href={`#${id}`}
                          onClick={go(id)}
                          aria-current={active === id ? "true" : undefined}
                          className={`flex min-h-14 items-center justify-center rounded-[1.6rem_2.2rem_1.8rem_2.4rem] px-4 py-3 text-center text-[1.05rem] font-extrabold text-plum shadow-[0_4px_0_rgba(57,46,88,0.1)] transition-transform active:scale-95 ${PILL_COLORS[id]} ${PILL_TILT[i]} ${
                            active === id ? "ring-[3px] ring-plum/70 ring-offset-2 ring-offset-lavender-soft" : ""
                          }`}
                        >
                          {t.nav[id]}
                        </a>
                      </motion.li>
                    ))}
                  </ul>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="mt-6 flex flex-col items-center gap-4"
                  >
                    <LanguageSwitcher idSuffix="-menu" />
                    <div className="grid w-full grid-cols-2 gap-3">
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-wa-deep px-3 text-[0.95rem] font-extrabold text-white shadow-[0_4px_0_#0d6b38]"
                      >
                        <WhatsAppIcon className="h-5 w-5" />
                        WhatsApp
                      </a>
                      <a
                        href={telLink(kindergarten.phones.main.e164)}
                        className="flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-plum px-3 text-[0.95rem] font-extrabold text-white shadow-[0_4px_0_#221a38]"
                      >
                        <Phone className="h-[18px] w-[18px]" aria-hidden />
                        {t.contacts.call}
                      </a>
                    </div>
                  </motion.div>
                </nav>
              </div>
              {/* wavy bottom edge instead of a hard rectangle */}
              <svg viewBox="0 0 400 40" preserveAspectRatio="none" className="-mt-px block h-8 w-full" aria-hidden>
                <path d="M0 0 H400 V14 C360 38 320 38 280 20 C240 2 200 4 160 22 C120 40 80 38 40 20 C24 13 10 12 0 16Z" fill="#FFFAF0" />
              </svg>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

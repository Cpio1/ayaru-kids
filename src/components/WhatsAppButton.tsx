"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { kindergarten, whatsappLink, whatsappMessage } from "@/config/kindergarten";
import { useI18n } from "@/i18n/LanguageProvider";
import { WhatsAppIcon } from "./ui/WhatsAppIcon";

/**
 * Floating cloud-shaped WhatsApp button.
 * - appears after the hero (the hero already has its own WhatsApp CTA)
 * - hides while the mobile menu or the photo viewer is open
 * - no blinking / pulsing
 */
export function WhatsAppButton() {
  const { t, locale } = useI18n();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const update = () => {
      const pastHero = hero ? hero.getBoundingClientRect().bottom < 80 : window.scrollY > 400;
      const blocked = document.body.dataset.menuOpen === "true" || document.body.dataset.lightboxOpen === "true";
      setVisible(pastHero && !blocked);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const mo = new MutationObserver(update);
    mo.observe(document.body, { attributes: true, attributeFilter: ["data-menu-open", "data-lightbox-open"] });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      mo.disconnect();
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={whatsappLink(kindergarten.phones.main.e164, whatsappMessage[locale])}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.whatsapp.float}
          initial={{ opacity: 0, y: 30, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.8 }}
          whileHover={{ y: -4, rotate: -4 }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: "spring", stiffness: 320, damping: 22 }}
          className="group fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 sm:bottom-6 sm:right-6"
        >
          <span className="relative grid h-[60px] w-[72px] place-items-center sm:h-[68px] sm:w-[82px]">
            <svg viewBox="0 0 120 100" className="absolute inset-0 h-full w-full drop-shadow-[0_8px_14px_rgba(18,140,74,0.35)]" aria-hidden>
              <path
                d="M30 86 C12 86 2 74 5 60 C7 49 17 44 26 46 C25 28 40 14 58 16 C70 6 92 10 96 26 C110 26 118 40 114 54 C122 62 118 86 100 86 Z"
                fill="#128C4A"
              />
              <path d="M30 86 C12 86 2 74 5 60" stroke="#fff" strokeOpacity="0.25" strokeWidth="3" fill="none" />
            </svg>
            <WhatsAppIcon className="relative mt-2 h-7 w-7 text-white sm:h-8 sm:w-8" />
          </span>
          <span className="pointer-events-none absolute right-full top-1/2 mr-2 hidden -translate-y-1/2 whitespace-nowrap rounded-full bg-white px-4 py-2 text-sm font-extrabold text-plum opacity-0 shadow-soft transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 md:block">
            {t.whatsapp.float}
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}

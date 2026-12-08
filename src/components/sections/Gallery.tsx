"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Expand, ImagePlus, X } from "lucide-react";
import { useI18n } from "@/i18n/LanguageProvider";
import { asset } from "@/lib/asset";
import { Bird, Cloud, FlowerFace, Heart, Sparkle, Star3D } from "../decor/shapes";
import { PhotoFrame, type FrameShape } from "../ui/PhotoFrame";
import { SectionHeading } from "../ui/SectionHeading";

/* Repeating asymmetric desktop layout: span classes + frame shape */
const TILES: { span: string; shape: FrameShape }[] = [
  { span: "md:col-span-5 md:row-span-4", shape: "arch" },
  { span: "md:col-span-4 md:row-span-3", shape: "blob-1" },
  { span: "md:col-span-3 md:row-span-3", shape: "flower" },
  { span: "md:col-span-3 md:row-span-3", shape: "blob-3" },
  { span: "md:col-span-4 md:row-span-3", shape: "ticket" },
  { span: "md:col-span-4 md:row-span-4", shape: "cloud" },
  { span: "md:col-span-4 md:row-span-3", shape: "blob-2" },
  { span: "md:col-span-4 md:row-span-3", shape: "arch" },
  { span: "md:col-span-4 md:row-span-3", shape: "blob-1" },
];
const MOBILE_SHAPES: FrameShape[] = ["arch", "blob-1", "cloud", "blob-3", "ticket", "blob-2"];
const INITIAL_DESKTOP = 9;

function Lightbox({
  photos,
  index,
  onClose,
  onIndex,
}: {
  photos: string[];
  index: number;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const { t } = useI18n();
  const closeRef = useRef<HTMLButtonElement>(null);
  const [dir, setDir] = useState(0);
  const count = photos.length;

  const go = useCallback(
    (d: number) => {
      setDir(d);
      onIndex((index + d + count) % count);
    },
    [index, count, onIndex],
  );

  useEffect(() => {
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.dataset.lightboxOpen = "true";
    return () => {
      document.body.style.overflow = prev;
      delete document.body.dataset.lightboxOpen;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab") {
        // simple focus trap
        const nodes = document.querySelectorAll<HTMLElement>("#lightbox button");
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  return (
    <motion.div
      id="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={t.gallery.viewer}
      className="fixed inset-0 z-[80] flex flex-col bg-cream/95 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="flex items-center justify-between px-4 pt-[max(1rem,env(safe-area-inset-top))] sm:px-6">
        <p className="rounded-full bg-white px-4 py-2 font-extrabold text-plum shadow-soft" aria-live="polite">
          {index + 1} {t.gallery.of} {count}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t.gallery.close}
          className="grid h-12 w-12 place-items-center rounded-full bg-plum text-white shadow-[0_4px_0_#221a38] transition-transform hover:rotate-90"
        >
          <X className="h-6 w-6" aria-hidden />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 py-4 sm:px-20">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.img
            key={photos[index]}
            src={asset(photos[index])}
            alt={`${t.gallery.photo} ${index + 1}`}
            custom={dir}
            initial={{ opacity: 0, x: dir * 80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -80 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            drag={count > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.6}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60 || info.velocity.x < -400) go(1);
              else if (info.offset.x > 60 || info.velocity.x > 400) go(-1);
            }}
            className="max-h-full max-w-full touch-pan-y select-none rounded-[1.6rem] object-contain shadow-soft"
            style={{ maxHeight: "calc(100dvh - 180px)" }}
            draggable={false}
          />
        </AnimatePresence>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={t.gallery.prev}
              className="absolute left-2 top-1/2 hidden h-14 w-14 -translate-y-1/2 place-items-center rounded-full bg-white text-plum shadow-soft transition-transform hover:scale-110 sm:grid"
            >
              <ChevronLeft className="h-7 w-7" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={t.gallery.next}
              className="absolute right-2 top-1/2 hidden h-14 w-14 -translate-y-1/2 place-items-center rounded-full bg-white text-plum shadow-soft transition-transform hover:scale-110 sm:grid"
            >
              <ChevronRight className="h-7 w-7" aria-hidden />
            </button>
          </>
        )}
      </div>

      {count > 1 && (
        <div className="flex items-center justify-center gap-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:hidden">
          <button type="button" onClick={() => go(-1)} aria-label={t.gallery.prev} className="grid h-12 w-12 place-items-center rounded-full bg-white text-plum shadow-soft">
            <ChevronLeft className="h-6 w-6" aria-hidden />
          </button>
          <button type="button" onClick={() => go(1)} aria-label={t.gallery.next} className="grid h-12 w-12 place-items-center rounded-full bg-white text-plum shadow-soft">
            <ChevronRight className="h-6 w-6" aria-hidden />
          </button>
        </div>
      )}
    </motion.div>
  );
}

function EmptyGallery() {
  const { t } = useI18n();
  const frames: { shape: FrameShape; bg: string; art: React.ReactNode; cls: string }[] = [
    { shape: "arch", bg: "#ECE5FF", art: <Cloud className="w-3/5 animate-float-slow" face />, cls: "-rotate-3" },
    { shape: "flower", bg: "#FFF4C4", art: <Star3D className="w-2/5 animate-twinkle" />, cls: "mt-8 rotate-2" },
    { shape: "blob-1", bg: "#E2F9EC", art: <FlowerFace className="w-2/5 animate-sway" petal="#FFC9DF" />, cls: "-rotate-2" },
  ];
  return (
    <div className="mt-12 flex flex-col items-center">
      <div className="grid w-full max-w-3xl grid-cols-3 gap-3 sm:gap-6">
        {frames.map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12, duration: 0.6 }}
            className={f.cls}
          >
            <PhotoFrame shape={f.shape} alt="" fill={f.bg} className="aspect-[4/5] w-full" placeholder={f.art} />
          </motion.div>
        ))}
      </div>
      <p className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-center font-bold text-plum/75 shadow-soft" role="status">
        <ImagePlus className="h-5 w-5 shrink-0 text-lavender-deep" aria-hidden />
        {t.gallery.empty}
      </p>
    </div>
  );
}

export function Gallery({ photos }: { photos: string[] }) {
  const { t } = useI18n();
  const [open, setOpen] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false);
  const lastTrigger = useRef<HTMLElement | null>(null);

  const openAt = (i: number) => (e: React.MouseEvent<HTMLButtonElement>) => {
    lastTrigger.current = e.currentTarget;
    setOpen(i);
  };
  const close = useCallback(() => {
    setOpen(null);
    requestAnimationFrame(() => lastTrigger.current?.focus());
  }, []);

  const desktop = expanded ? photos : photos.slice(0, INITIAL_DESKTOP);

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="relative overflow-hidden bg-cream py-20 sm:py-24 lg:py-28">
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute left-0 top-0 h-8 w-full sm:h-12" aria-hidden>
        <path d="M0 0 H1440 V34 C1240 10 1040 12 860 30 C680 48 480 50 300 30 C180 18 80 20 0 30Z" fill="#ffffff" />
      </svg>
      <Bird className="pointer-events-none absolute left-[6%] top-24 hidden w-16 animate-float md:block" color="#FFC9DF" />
      <Heart className="pointer-events-none absolute right-[7%] top-32 hidden w-10 animate-float-slow md:block" color="#CDBBFF" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading id="gallery-title" eyebrow={t.gallery.eyebrow} title={t.gallery.title} lead={t.gallery.subtitle} tone="#C6E9FF" />

        {photos.length === 0 ? (
          <EmptyGallery />
        ) : (
          <>
            {/* mobile carousel */}
            <div className="mt-10 md:hidden">
              <ul className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4" aria-label={t.gallery.title}>
                {photos.map((src, i) => (
                  <li key={src} className="w-[72%] max-w-[300px] shrink-0 snap-center">
                    <button type="button" onClick={openAt(i)} aria-label={`${t.gallery.open}: ${i + 1}`} className="block w-full rounded-[2rem]">
                      <PhotoFrame
                        shape={MOBILE_SHAPES[i % MOBILE_SHAPES.length]}
                        src={src}
                        alt={`${t.gallery.photo} ${i + 1}`}
                        className="aspect-[4/5] w-full"
                        fill="#ECE5FF"
                      />
                    </button>
                  </li>
                ))}
              </ul>
              {photos.length > 1 && (
                <p className="mt-1 text-center font-hand text-xl text-plum-soft" aria-hidden>
                  ← {t.gallery.swipeHint} →
                </p>
              )}
            </div>

            {/* desktop asymmetric grid */}
            <ul className="mt-14 hidden grid-flow-row-dense auto-rows-[72px] grid-cols-12 gap-5 md:grid lg:auto-rows-[88px]">
              {desktop.map((src, i) => {
                const tile = TILES[i % TILES.length];
                return (
                  <motion.li
                    key={src}
                    initial={{ opacity: 0, y: 30, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-6%" }}
                    transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
                    className={`relative ${tile.span}`}
                  >
                    <button
                      type="button"
                      onClick={openAt(i)}
                      aria-label={`${t.gallery.open}: ${i + 1}`}
                      className="group relative block h-full w-full rounded-[2rem]"
                    >
                      <PhotoFrame
                        shape={tile.shape}
                        src={src}
                        alt={`${t.gallery.photo} ${i + 1}`}
                        className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
                        fill="#ECE5FF"
                      />
                      <span className="absolute bottom-4 right-4 grid h-11 w-11 scale-75 place-items-center rounded-full bg-white/90 text-plum opacity-0 shadow-soft transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100">
                        <Expand className="h-5 w-5" aria-hidden />
                      </span>
                    </button>
                    {i % 4 === 1 && <Sparkle className="pointer-events-none absolute -left-3 -top-3 w-8 animate-twinkle" color="#FFE78A" />}
                  </motion.li>
                );
              })}
            </ul>
            {photos.length > INITIAL_DESKTOP && (
              <div className="mt-10 hidden justify-center md:flex">
                <button
                  type="button"
                  onClick={() => setExpanded((v) => !v)}
                  aria-expanded={expanded}
                  className="min-h-12 rounded-full bg-white px-7 font-extrabold text-plum shadow-[inset_0_0_0_3px_#CDBBFF,0_5px_0_#CDBBFF] transition-transform hover:-translate-y-0.5"
                >
                  {expanded ? t.gallery.showLess : `${t.gallery.showMore} (${photos.length - INITIAL_DESKTOP})`}
                </button>
              </div>
            )}
          </>
        )}
      </div>

      <AnimatePresence>
        {open !== null && photos.length > 0 && <Lightbox photos={photos} index={open} onClose={close} onIndex={setOpen} />}
      </AnimatePresence>
    </section>
  );
}

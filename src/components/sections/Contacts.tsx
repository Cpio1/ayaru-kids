"use client";

import { motion } from "motion/react";
import { Clock3, MapPin, MapPinned, Phone, UserRound } from "lucide-react";
import { kindergarten, telLink, twoGisLink, whatsappLink, whatsappMessage } from "@/config/kindergarten";
import { useI18n } from "@/i18n/LanguageProvider";
import { DistrictMap } from "../decor/illustrations";
import { Cloud, FlowerFace, Heart, Star3D } from "../decor/shapes";
import { SectionHeading } from "../ui/SectionHeading";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";

function Row({ icon, label, children, bg }: { icon: React.ReactNode; label: string; children: React.ReactNode; bg: string }) {
  return (
    <div className="flex gap-4">
      <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-[46%_54%_42%_58%/55%_45%_55%_45%] ${bg}`} aria-hidden>
        {icon}
      </span>
      <div className="min-w-0">
        <dt className="text-sm font-bold uppercase tracking-wide text-plum/55">{label}</dt>
        <dd className="mt-0.5 text-[1.08rem] font-bold leading-snug text-plum">{children}</dd>
      </div>
    </div>
  );
}

export function Contacts() {
  const { t, locale } = useI18n();
  const { main, extra } = kindergarten.phones;
  const a = kindergarten.address;
  const msg = whatsappMessage[locale];

  return (
    <section id="contacts" aria-labelledby="contacts-title" className="relative overflow-hidden bg-gradient-to-b from-lavender-soft to-cream py-20 sm:py-24 lg:py-28">
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute left-0 top-0 h-8 w-full sm:h-12" aria-hidden>
        <path d="M0 0 H1440 V30 C1260 52 1080 46 900 28 C720 10 540 14 360 32 C220 46 100 44 0 30Z" fill="#E8F6FF" />
      </svg>
      <Cloud className="pointer-events-none absolute -right-8 top-24 hidden w-32 animate-float-slow md:block" />
      <FlowerFace stem className="pointer-events-none absolute bottom-6 left-4 hidden w-16 origin-bottom animate-sway lg:block" petal="#FFE78A" center="#FFC9DF" />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading id="contacts-title" eyebrow={t.contacts.eyebrow} title={t.contacts.title} lead={t.contacts.lead} tone="#CDBBFF" />

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1.1fr_1fr]">
          {/* info card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative rounded-[3.4rem_2.4rem_3.6rem_2.6rem] bg-white px-6 pb-8 pt-9 shadow-[0_10px_0_rgba(57,46,88,0.05)] sm:px-10"
          >
            <Heart className="absolute -top-4 right-10 w-10 animate-float" color="#FFC9DF" />
            <h3 className="font-display text-2xl font-black text-plum sm:text-[1.7rem]">{kindergarten.name[locale]}</h3>

            <dl className="mt-6 space-y-5">
              <Row label={t.contacts.address} bg="bg-blush" icon={<MapPin className="h-6 w-6 text-plum" />}>
                {a.city[locale]}, {a.district[locale]}, {a.microdistrict[locale]}
                {a.building ? `, ${a.building[locale]}` : ""}
              </Row>
              <Row label={t.contacts.phone} bg="bg-butter" icon={<Phone className="h-6 w-6 text-plum" />}>
                <a href={telLink(main.e164)} className="underline decoration-lavender decoration-[3px] underline-offset-4 hover:decoration-lavender-deep">
                  {main.display}
                </a>
              </Row>
              <Row label={t.contacts.extra} bg="bg-mint" icon={<UserRound className="h-6 w-6 text-plum" />}>
                {extra.person?.[locale]} —{" "}
                <a href={telLink(extra.e164)} className="whitespace-nowrap underline decoration-mint-deep decoration-[3px] underline-offset-4">
                  {extra.display}
                </a>
                {extra.note && <span className="block text-[0.95rem] font-semibold text-plum/60">({extra.note[locale]})</span>}
                <a
                  href={whatsappLink(extra.e164, msg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-1.5 text-[0.95rem] font-extrabold text-wa-deep hover:underline"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp
                </a>
              </Row>
              <Row label={t.contacts.hours} bg="bg-sky" icon={<Clock3 className="h-6 w-6 text-plum" />}>
                {kindergarten.schedule.open}–{kindergarten.schedule.close}
              </Row>
            </dl>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <a
                href={whatsappLink(main.e164, msg)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-14 items-center justify-center gap-2.5 rounded-[1.8rem_1.4rem_1.8rem_1.4rem] bg-wa-deep px-5 text-lg font-extrabold text-white shadow-[0_5px_0_#0d6b38] transition-transform hover:-translate-y-0.5 active:translate-y-1 active:shadow-none"
              >
                <WhatsAppIcon className="h-6 w-6" />
                {t.contacts.whatsapp}
              </a>
              <a
                href={telLink(main.e164)}
                className="flex min-h-14 items-center justify-center gap-2.5 rounded-[1.4rem_1.8rem_1.4rem_1.8rem] bg-plum px-5 text-lg font-extrabold text-white shadow-[0_5px_0_#221a38] transition-transform hover:-translate-y-0.5 active:translate-y-1 active:shadow-none"
              >
                <Phone className="h-5 w-5" aria-hidden />
                {t.contacts.call}
              </a>
            </div>
          </motion.div>

          {/* map card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="relative"
          >
            <Star3D className="absolute -left-4 -top-5 z-10 w-12 animate-twinkle" />
            <div className="overflow-hidden rounded-[45%_55%_40%_60%/14%_12%_16%_14%] bg-white p-3 shadow-[0_10px_0_rgba(57,46,88,0.05)]">
              <div className="relative overflow-hidden rounded-[42%_52%_38%_56%/12%_10%_14%_12%]">
                <DistrictMap className="block h-auto w-full" label={t.contacts.mapLabel} />
                <span className="absolute left-1/2 top-[49%] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-white px-4 py-2 font-display text-base font-black text-plum shadow-soft sm:text-lg">
                  {a.microdistrict[locale]}
                </span>
              </div>
            </div>
            <div className="mt-5 flex flex-col items-center gap-3 text-center">
              <a
                href={twoGisLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-14 items-center gap-2.5 rounded-full bg-mint px-7 text-lg font-extrabold text-plum shadow-[0_5px_0_#7FD3A6] transition-transform hover:-translate-y-0.5 active:translate-y-1 active:shadow-none"
              >
                <MapPinned className="h-5 w-5" aria-hidden />
                {t.contacts.map}
                <span className="sr-only">({t.common.newTab})</span>
              </a>
              {!kindergarten.map.coordinates && <p className="text-[0.95rem] font-semibold text-plum/65">{t.contacts.mapNote}</p>}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

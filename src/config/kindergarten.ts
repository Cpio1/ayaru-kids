/**
 * ─────────────────────────────────────────────────────────────
 *  «Айару» балабақшасы — single source of truth for site data.
 *  Edit this file to change contacts, groups, documents, map, etc.
 *  Do NOT add data that has not been confirmed by the kindergarten.
 * ─────────────────────────────────────────────────────────────
 */

export type Locale = "kz" | "ru";
export type Localized = Record<Locale, string>;

export type Phone = {
  /** Shown to visitors */
  display: string;
  /** E.164 without "+", used for tel: and wa.me links */
  e164: string;
  /** Optional contact person */
  person?: Localized;
  /** Optional note (e.g. district mentioned for this contact) */
  note?: Localized;
};

export type Group = {
  id: string;
  name: Localized;
  /** Folder inside /public with the group's photo (first image file found is used). */
  photoDir: string;
  color: "yellow" | "lavender" | "mint";
};

export type Activity = {
  id: "speech" | "creative" | "sand" | "psychologist";
  title: Localized;
  text: Localized;
};

/**
 * A document can be:
 *  - a local file:      { source: "local",  file: "/documents/charter.pdf" }   (put the file in /public/documents)
 *  - Google Drive link: { source: "gdrive", url: "https://drive.google.com/file/d/<ID>/view" }
 *  - Mail.ru Cloud:     { source: "mailru", url: "https://cloud.mail.ru/public/..." }
 *  - any other link:    { source: "link",   url: "https://..." , downloadUrl?: "https://.../file.pdf" }
 */
export type DocumentItem =
  | { title: Localized; source: "local"; file: string }
  | { title: Localized; source: "gdrive"; url: string }
  | { title: Localized; source: "mailru"; url: string }
  | { title: Localized; source: "link"; url: string; downloadUrl?: string };

/** Future weekly menu. Leave empty until the real menu is provided. */
export type MenuDay = {
  day: Localized;
  meals: { title: Localized; items: Localized }[];
};

export const kindergarten = {
  name: {
    kz: "«Айару» балабақшасы",
    ru: "Детский сад «Айару»",
  } satisfies Localized,
  shortName: "Айару",

  address: {
    country: { kz: "Қазақстан", ru: "Казахстан" },
    city: { kz: "Алматы қаласы", ru: "г. Алматы" },
    district: { kz: "Наурызбай ауданы", ru: "Наурызбайский район" },
    microdistrict: { kz: "Шұғыла шағын ауданы", ru: "мкр. Шугыла" },
    /** Exact building number is not confirmed yet — keep null until provided. */
    building: null as Localized | null,
  },

  phones: {
    main: { display: "+7 705 794 5094", e164: "77057945094" } as Phone,
    extra: {
      display: "+7 707 798 4648",
      e164: "77077984648",
      person: { kz: "Гүлсара", ru: "Гүлсара" },
      note: { kz: "Әуезов ауданы", ru: "Ауэзовский район" },
    } as Phone,
  },

  schedule: { open: "08:00", close: "18:00" },

  facts: {
    groupsCount: 3,
    ageFrom: 2,
    ageTo: 5,
    mealsPerDay: 5,
  },

  groups: [
    { id: "group-1", name: { kz: "1-топ", ru: "Группа 1" }, photoDir: "/images/groups/group-1", color: "yellow" },
    { id: "group-2", name: { kz: "2-топ", ru: "Группа 2" }, photoDir: "/images/groups/group-2", color: "lavender" },
    { id: "group-3", name: { kz: "3-топ", ru: "Группа 3" }, photoDir: "/images/groups/group-3", color: "mint" },
  ] satisfies Group[],

  activities: [
    {
      id: "speech",
      title: { kz: "Логопед", ru: "Логопед" },
      text: {
        kz: "Балалардың сөйлеу дағдыларын дамытуға бағытталған сабақтар.",
        ru: "Занятия, направленные на развитие речевых навыков детей.",
      },
    },
    {
      id: "creative",
      title: { kz: "Шығармашылық жұмыстар", ru: "Творческая мастерская" },
      text: {
        kz: "Сурет салу, шығармашылық әрекеттер арқылы қиял мен ұсақ моториканы дамыту.",
        ru: "Развитие воображения и мелкой моторики через рисование и творческие занятия.",
      },
    },
    {
      id: "sand",
      title: { kz: "Құм терапиясы", ru: "Песочная терапия" },
      text: {
        kz: "Құммен ойындар арқылы сенсорлық тәжірибе мен шығармашылық қабілеттерді дамыту.",
        ru: "Развитие сенсорного опыта и творческих способностей через игры с песком.",
      },
    },
    {
      id: "psychologist",
      title: { kz: "Психолог", ru: "Психолог" },
      text: {
        kz: "Баланың эмоциялық және әлеуметтік дамуын қолдауға бағытталған жұмыстар.",
        ru: "Работа, направленная на поддержку эмоционального и социального развития ребёнка.",
      },
    },
  ] satisfies Activity[],

  /** Photo folders (any .jpg/.jpeg/.png/.webp/.avif dropped there is picked up at build time). */
  photos: {
    heroDir: "/images/hero",
    aboutDir: "/images/about",
    galleryDir: "/images/gallery",
  },

  /** Public Mail.ru Cloud folder with the kindergarten's documents ("Құжаттарды қарау" button). */
  documentsFolderUrl: "https://cloud.mail.ru/public/1iCq/UKbo2kHAG",

  /** Add confirmed individual documents here (shown as separate cards under the folder card). */
  documents: [] as DocumentItem[],

  /** Add the real weekly menu here when it is provided. Empty → menu block is hidden. */
  menu: [] as MenuDay[],

  map: {
    city: "almaty",
    /** 2GIS search query used while the exact address is unknown. */
    searchQuery: "Шугыла, Наурызбайский район, Алматы",
    /**
     * Set exact coordinates when they are confirmed, e.g. { lat: 43.20, lon: 76.80 }.
     * Then the 2GIS button will open the exact point instead of the district search.
     */
    coordinates: null as { lat: number; lon: number } | null,
  },
} as const;

export const whatsappMessage: Localized = {
  kz: "Сәлеметсіз бе! «Айару» балабақшасы туралы ақпарат алғым келеді.",
  ru: "Здравствуйте! Хочу узнать информацию о детском саде «Айару».",
};

export function whatsappLink(e164: string, message?: string): string {
  const base = `https://wa.me/${e164}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function telLink(e164: string): string {
  return `tel:+${e164}`;
}

export function twoGisLink(): string {
  const { city, searchQuery, coordinates } = kindergarten.map;
  if (coordinates) {
    const p = `${coordinates.lon},${coordinates.lat}`;
    return `https://2gis.kz/${city}/geo/${encodeURIComponent(p)}?m=${encodeURIComponent(`${p}/17`)}`;
  }
  return `https://2gis.kz/${city}/search/${encodeURIComponent(searchQuery)}`;
}

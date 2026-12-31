export interface HeroPhoto {
  src: string;
  caption: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  caption: string;
  category: string;
}

export interface MemoryItem {
  id: string;
  dateLabel: string;
  title: string;
  location: string;
  story: string;
  src: string;
  tag: string;
}

export interface StatItem {
  id: string;
  label: string;
  value: number;
  suffix: string;
  note: string;
}

export interface DeedItem {
  id: string;
  text: string;
  detail: string;
}

export interface OpenWhenNote {
  id: string;
  label: string;
  message: string;
}

export interface PromiseItem {
  id: string;
  title: string;
  text: string;
}

export interface LetterContent {
  heading: string;
  subheading: string;
  salutation: string;
  paragraphs: string[];
  signature: string;
  signerName: string;
  postscript: string;
  sealNote: string;
}

/** The full content shape used internally by components (IDs included). */
export interface LoveSiteContent {
  herName: string;
  hisName: string;
  monogram: string;
  targetYear: number;

  introTitle: string;
  introSubtitle: string;

  heroEyebrow: string;
  heroTitleTop: string;
  heroSubtitle: string;
  heroPhotos: HeroPhoto[];

  letter: LetterContent;

  galleryHeading: string;
  gallerySubheading: string;
  gallery: GalleryPhoto[];

  memoriesHeading: string;
  memoriesSubheading: string;
  memories: MemoryItem[];

  stats: StatItem[];
  deedsHeading: string;
  deedsSubheading: string;
  deeds: DeedItem[];

  openWhenHeading: string;
  openWhenSubheading: string;
  openWhenNotes: OpenWhenNote[];

  promisesHeading: string;
  promisesSubheading: string;
  promises: PromiseItem[];

  wishHeading: string;
  wishSubheading: string;
  wishConfirmation: string;

  finaleTitle: string;
  finaleSubtitle: string;
  finaleMessage: string;

  secretMessageTitle: string;
  secretMessage: string;
}

/**
 * What you write in data/contenttttt.ts — identical to LoveSiteContent except list items
 * do NOT need an `id` field (IDs are generated automatically by position).
 */
export type SiteContentConfig = Omit<
  LoveSiteContent,
  "gallery" | "memories" | "stats" | "deeds" | "openWhenNotes" | "promises"
> & {
  gallery: Array<Omit<GalleryPhoto, "id">>;
  memories: Array<Omit<MemoryItem, "id">>;
  stats: Array<Omit<StatItem, "id">>;
  deeds: Array<Omit<DeedItem, "id">>;
  openWhenNotes: Array<Omit<OpenWhenNote, "id">>;
  promises: Array<Omit<PromiseItem, "id">>;
};

/** Small things she does on the page (remembered in her browser only). */
export interface Keepsakes {
  likedPhotos: string[];
  openedNotes: string[];
  stampedDeeds: string[];
  foundHearts: string[];
  releasedWishes: string[];
  letterSealOpened: boolean;
}

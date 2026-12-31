import type { Keepsakes } from "./types";

const KEEPSAKES_KEY = "ny_love_keepsakes_v1";

export const EMPTY_KEEPSAKES: Keepsakes = {
  likedPhotos: [],
  openedNotes: [],
  stampedDeeds: [],
  foundHearts: [],
  releasedWishes: [],
  letterSealOpened: false,
};

/** Her interactions on the gift (likes, opened envelopes, stamps, wishes, hearts). */
export function loadKeepsakes(): Keepsakes {
  if (typeof window === "undefined") return EMPTY_KEEPSAKES;
  try {
    const raw = window.localStorage.getItem(KEEPSAKES_KEY);
    if (!raw) return EMPTY_KEEPSAKES;
    const parsed = JSON.parse(raw) as Partial<Keepsakes>;
    return {
      likedPhotos: Array.isArray(parsed.likedPhotos) ? parsed.likedPhotos.filter((x): x is string => typeof x === "string") : [],
      openedNotes: Array.isArray(parsed.openedNotes) ? parsed.openedNotes.filter((x): x is string => typeof x === "string") : [],
      stampedDeeds: Array.isArray(parsed.stampedDeeds) ? parsed.stampedDeeds.filter((x): x is string => typeof x === "string") : [],
      foundHearts: Array.isArray(parsed.foundHearts) ? parsed.foundHearts.filter((x): x is string => typeof x === "string") : [],
      releasedWishes: Array.isArray(parsed.releasedWishes) ? parsed.releasedWishes.filter((x): x is string => typeof x === "string") : [],
      letterSealOpened: Boolean(parsed.letterSealOpened),
    };
  } catch {
    return EMPTY_KEEPSAKES;
  }
}

export function saveKeepsakes(keepsakes: Keepsakes): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEEPSAKES_KEY, JSON.stringify(keepsakes));
  } catch {
    // Ignore storage quota or private-mode errors.
  }
}

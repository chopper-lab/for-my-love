import type { LoveSiteContent, SiteContentConfig } from "./types";

/**
 * Turns your editable `data/contenttttt.ts` config into the shape the page uses,
 * attaching simple stable IDs (g1, g2, m1, d1...) by position so you never
 * have to write or maintain IDs yourself.
 */
export function buildContent(input: SiteContentConfig): LoveSiteContent {
  const cleanSrc = (src: string) => src.trim();

  return {
    ...input,
    heroPhotos: input.heroPhotos.map((p) => ({ src: cleanSrc(p.src), caption: p.caption })),
    gallery: input.gallery.map((g, i) => ({
      id: `g${i + 1}`,
      src: cleanSrc(g.src),
      caption: g.caption,
      category: g.category.trim(),
    })),
    memories: input.memories.map((m, i) => ({
      ...m,
      id: `m${i + 1}`,
      src: cleanSrc(m.src),
    })),
    stats: input.stats.map((s, i) => ({ ...s, id: `s${i + 1}` })),
    deeds: input.deeds.map((d, i) => ({ ...d, id: `d${i + 1}` })),
    openWhenNotes: input.openWhenNotes.map((n, i) => ({ ...n, id: `n${i + 1}` })),
    promises: input.promises.map((p, i) => ({ ...p, id: `p${i + 1}` })),
  };
}

/**
 * Replaces {herName}, {hisName}, {year}, and {prevYear} in any text with the
 * values from data/contenttttt.ts.
 */
export function interpolate(text: string, content: LoveSiteContent): string {
  const map: Record<string, string> = {
    herName: content.herName,
    hisName: content.hisName,
    year: String(content.targetYear),
    prevYear: String(content.targetYear - 1),
  };
  return text.replace(/\{(herName|hisName|year|prevYear)\}/g, (_, key: string) => map[key] ?? _);
}

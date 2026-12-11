import { SHOT_META } from "./shotMeta";

// Caption kata demi kata (1-2 kata per tampilan). Algoritma sama dengan file .ass/.srt.
export interface CaptionEvent {
  start: number; // detik
  end: number;
  words: { text: string; key: boolean }[];
}

export const KEYWORDS = new Set([
  "ratusan", "ton", "kerikil", "beton", "amblas", "ambles", "beban", "air", "bulat",
  "bersudut", "mengunci", "panas", "memuai", "melengkung", "terlempar", "semen",
  "hujan", "menggenang", "pengunci", "penyebar", "penyalur",
]);

const plain = (w: string) => w.replace(/\W/g, "");

export function buildCaptions(): CaptionEvent[] {
  const events: CaptionEvent[] = [];
  for (const shot of SHOT_META) {
    const raw = shot.text.split(/\s+/).filter(Boolean);
    if (raw.length === 0) continue;
    const clean = raw.map((w) => w.replace(/[,:]/g, ""));
    const groups: string[][] = [];
    let i = 0;
    while (i < clean.length) {
      const w = clean[i];
      if (
        plain(w).length <= 3 &&
        i + 1 < clean.length &&
        !(w.endsWith(".") || w.endsWith("?"))
      ) {
        groups.push([w, clean[i + 1]]);
        i += 2;
      } else {
        groups.push([w]);
        i += 1;
      }
    }
    if (
      groups.length > 1 &&
      groups[groups.length - 1].length === 1 &&
      plain(groups[groups.length - 1][0]).length <= 3 &&
      groups[groups.length - 2].length === 1
    ) {
      groups[groups.length - 2].push(groups[groups.length - 1][0]);
      groups.pop();
    }
    const weights = groups.map((g) => g.reduce((a, x) => a + x.length, 0) + 1);
    const total = weights.reduce((a, b) => a + b, 0);
    const dur = shot.end - shot.start;
    const span = dur - 0.2;
    let st = shot.start + 0.08;
    groups.forEach((g, gi) => {
      const d = (span * weights[gi]) / total;
      events.push({
        start: st,
        end: st + d,
        words: g.map((w) => ({ text: w, key: KEYWORDS.has(plain(w).toLowerCase()) })),
      });
      st += d;
    });
  }
  return events;
}

export const CAPTIONS = buildCaptions();

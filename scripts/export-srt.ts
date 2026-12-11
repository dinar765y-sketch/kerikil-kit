import { CAPTIONS } from "../src/data/captions";

const fmt = (x: number) => {
  const ms = Math.round(x * 1000);
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const r = ms % 1000;
  const p = (n: number, l = 2) => String(n).padStart(l, "0");
  return `${p(h)}:${p(m)}:${p(s)},${p(r, 3)}`;
};

CAPTIONS.forEach((e, i) => {
  console.log(`${i + 1}\n${fmt(e.start)} --> ${fmt(e.end)}\n${e.words.map((w) => w.text).join(" ")}\n`);
});

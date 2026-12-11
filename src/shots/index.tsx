import React from "react";
import { SHOT_META } from "../data/shotMeta";
import { FPS } from "../config";
import type { TransitionSpec } from "../ui/Transition";
import { BigLabel, WoodSign, IlustrasiTag, PressureBar, SideLabels, ThreeSigns, SpeedLines } from "../ui/Overlays";
import * as A from "./a";
import * as B from "./b";
import * as Cc from "./c";

export interface ShotDef {
  id: number;
  from: number; // frame mulai
  n: number; // durasi (frame)
  Scene: React.FC<{ n: number }>;
  Overlay?: React.FC<{ n: number }>;
  tr?: TransitionSpec;
}

const scenes: Record<number, React.FC<{ n: number }>> = {
  1: A.Shot01, 2: A.Shot02, 3: A.Shot03, 4: A.Shot04, 5: A.Shot05, 6: A.Shot06, 7: A.Shot07, 8: A.Shot08, 9: A.Shot09,
  10: B.Shot10, 11: B.Shot11, 12: B.Shot12, 13: B.Shot13, 14: B.Shot14, 15: B.Shot15, 16: B.Shot16, 17: B.Shot17, 18: B.Shot18, 19: B.Shot19,
  20: Cc.Shot20, 21: Cc.Shot21, 22: Cc.Shot22, 23: Cc.Shot23, 24: Cc.Shot24, 25: Cc.Shot25, 26: Cc.Shot26,
};

// Overlay 2D per shot (teks, papan, label). Teks dibuat di sini agar tajam di 1080x1920.
const overlays: Record<number, React.FC<{ n: number }>> = {
  1: () => <BigLabel text="RATUSAN TON" from={7} />,
  2: () => <SpeedLines />,
  7: () => <BigLabel text="TANPA KERIKIL" from={10} color="#FFFFFF" rotate={2} />,
  10: () => <WoodSign text="RAHASIA 1" from={4} />,
  11: () => (
    <>
      <IlustrasiTag from={2} />
      <PressureBar from={22} to={84} />
    </>
  ),
  12: () => <WoodSign text="RAHASIA 2" from={4} />,
  13: () => <SideLabels left="SALURAN" right="GENANGAN" from={14} />,
  14: () => <WoodSign text="RAHASIA 3" from={3} />,
  17: () => <WoodSign text="RAHASIA 4" from={3} />,
  18: () => (
    <>
      <IlustrasiTag from={2} />
      <BigLabel text="MEMUAI" from={8} color="#FF7A5A" top={380} />
    </>
  ),
  20: () => <SpeedLines count={18} />,
  22: () => <SpeedLines count={10} />,
  24: () => <ThreeSigns start={4} gap={26} />,
};

const transitions: Record<number, TransitionSpec> = {
  2: { kind: "streak", frames: 6 },
  7: { kind: "dip", frames: 6 },
  9: { kind: "flash", frames: 5 },
  11: { kind: "dip", frames: 7 },
  12: { kind: "flash", frames: 6 },
  13: { kind: "wipe", frames: 12, color: "#2E86C1" },
  20: { kind: "streak", frames: 6 },
};

export const SHOTS: ShotDef[] = SHOT_META.map((m, i) => {
  const from = Math.round(m.start * FPS);
  const to = i === SHOT_META.length - 1 ? Math.round(m.end * FPS) : Math.round(SHOT_META[i + 1].start * FPS);
  return {
    id: m.id,
    from,
    n: Math.max(1, to - from),
    Scene: scenes[m.id],
    Overlay: overlays[m.id],
    tr: transitions[m.id],
  };
});

export const TOTAL_FRAMES = SHOTS[SHOTS.length - 1].from + SHOTS[SHOTS.length - 1].n;

import React from "react";
import { useCurrentFrame } from "remotion";
import { CameraRig } from "../three/Rig";
import { World, Lights } from "../three/Env";
import { Cam, V3, clamp } from "../three/math";
import type { MoodName } from "../theme";
import type { FaceState } from "../three/Face";

export const Stage: React.FC<{
  cam: Cam;
  mood: MoodName;
  flash?: number;
  noStation?: boolean;
  world?: boolean; // false = adegan interior/penampang (tanpa sawah)
  focus?: V3;
  children?: React.ReactNode;
}> = ({ cam, mood, flash = 0, noStation = false, world = true, focus = [0, 0, 0], children }) => (
  <>
    <CameraRig cam={cam} />
    {world ? <World mood={mood} flash={flash} focus={focus} noStation={noStation} /> : <Lights mood={mood} flash={flash} focus={focus} />}
    {children}
  </>
);

// Frame lokal shot + progres 0..1
export const useShot = (n: number) => {
  const lf = useCurrentFrame();
  return { lf, u: clamp(lf / Math.max(1, n - 1)) };
};

export const FACES: Record<string, FaceState> = {
  smug: { eyes: "half", brows: "smug", mouth: "smirk" },
  deadpan: { eyes: "half", brows: "flat", mouth: "flat" },
  proud: { eyes: "half", brows: "up", mouth: "smile" },
  grin: { eyes: "happy", brows: "up", mouth: "grin" },
  curious: { eyes: "round", brows: "up", mouth: "o" },
  puzzled: { eyes: "round", brows: "worry", mouth: "flat" },
  shock: { eyes: "shock", brows: "up", mouth: "scream", sweat: true },
  worry: { eyes: "round", brows: "worry", mouth: "worry", sweat: true },
  wide: { eyes: "wide", brows: "up", mouth: "o", sweat: true },
  happy: { eyes: "happy", brows: "up", mouth: "smile", blush: true },
  tired: { eyes: "half", brows: "worry", mouth: "flat", sweat: true },
  angry: { eyes: "squint", brows: "angry", mouth: "smirk" },
};

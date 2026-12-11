import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

export interface TransitionSpec {
  kind: "flash" | "dip" | "wipe" | "streak";
  frames: number;
  color?: string;
}

// Dipasang di dalam <Sequence> berdurasi spec.frames, sehingga frame = frame lokal.
export const Transition: React.FC<{ spec: TransitionSpec }> = ({ spec }) => {
  const frame = useCurrentFrame();
  const p = Math.min(1, frame / spec.frames);
  if (spec.kind === "flash" || spec.kind === "dip") {
    return <AbsoluteFill style={{ background: spec.kind === "flash" ? "#FFFFFF" : "#111111", opacity: 1 - p, pointerEvents: "none" }} />;
  }
  if (spec.kind === "wipe") {
    return (
      <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, right: 0, height: "100%", top: `${-100 + 200 * p}%`, background: spec.color ?? "#2E86C1" }} />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden", opacity: 1 - p }}>
      {Array.from({ length: 9 }, (_, i) => (
        <div key={i} style={{ position: "absolute", top: 160 + i * 190, left: -400 + p * 1700, width: 900, height: 10 + (i % 3) * 8, background: "#FFFFFF", borderRadius: 6 }} />
      ))}
    </AbsoluteFill>
  );
};

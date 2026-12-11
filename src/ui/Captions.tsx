import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CAPTIONS } from "../data/captions";
import { CAPTION_OFFSET } from "../config";
import { fontFamily } from "./fonts";
import { C } from "../theme";

// Caption kata demi kata: putih tebal berkontur hitam, kata kunci kuning, di sekitar 67% tinggi layar.
export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps - CAPTION_OFFSET;
  const ev = CAPTIONS.find((e) => t >= e.start && t < e.end);
  if (!ev) return null;
  const local = (t - ev.start) * fps;
  const scale = interpolate(local, [0, 4], [0.8, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.8)),
  });
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          left: 40,
          right: 40,
          top: "67%",
          transform: `translateY(-50%) scale(${scale})`,
          textAlign: "center",
          fontFamily,
          fontWeight: 800,
          fontSize: 112,
          lineHeight: 1.05,
          letterSpacing: -1,
          color: "#FFFFFF",
          WebkitTextStroke: "12px #111111",
          paintOrder: "stroke fill",
          textShadow: "0 8px 0 rgba(0,0,0,0.35)",
          whiteSpace: "nowrap",
        }}
      >
        {ev.words.map((w, i) => (
          <span key={i} style={{ color: w.key ? C.yellow : "#FFFFFF", marginRight: i < ev.words.length - 1 ? "0.28em" : 0 }}>
            {w.text}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};

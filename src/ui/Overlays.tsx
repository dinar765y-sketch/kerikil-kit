import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { fontFamily } from "./fonts";
import { C } from "../theme";

const usePop = (from: number) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - from, fps, config: { damping: 11, stiffness: 170, mass: 0.7 } });
  return { frame, s: frame < from ? 0 : s };
};

const outline = { WebkitTextStroke: "9px #111111", paintOrder: "stroke fill" } as React.CSSProperties;

// Label besar bergaya stempel (mis. RATUSAN TON)
export const BigLabel: React.FC<{ text: string; from?: number; color?: string; top?: number; rotate?: number }> = ({
  text,
  from = 6,
  color = C.yellow,
  top = 380,
  rotate = -3,
}) => {
  const { s } = usePop(from);
  if (s <= 0.01) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily,
          fontWeight: 900,
          fontSize: 124,
          color,
          transform: `scale(${s}) rotate(${rotate}deg)`,
          textShadow: "0 10px 0 rgba(0,0,0,0.35)",
          ...outline,
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};

// Papan kayu "RAHASIA n"
export const WoodSign: React.FC<{ text: string; from?: number }> = ({ text, from = 4 }) => {
  const { s } = usePop(from);
  if (s <= 0.01) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", alignItems: "center" }}>
      <div style={{ position: "absolute", top: 330, transform: `scale(${s})`, transformOrigin: "50% 0%" }}>
        <div style={{ position: "absolute", left: 90, top: 100, width: 26, height: 150, background: "#5A3C1E", border: "6px solid #111", borderRadius: 6 }} />
        <div style={{ position: "absolute", right: 90, top: 100, width: 26, height: 150, background: "#5A3C1E", border: "6px solid #111", borderRadius: 6 }} />
        <div
          style={{
            position: "relative",
            padding: "26px 64px",
            background: "linear-gradient(#D9AE6C,#B98343)",
            border: "10px solid #111",
            borderRadius: 22,
            boxShadow: "0 12px 0 rgba(0,0,0,0.3)",
            fontFamily,
            fontWeight: 900,
            fontSize: 92,
            color: "#FFFFFF",
            letterSpacing: 2,
            ...outline,
            WebkitTextStroke: "8px #3B2410",
          }}
        >
          {text}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Kapsul kecil "ILUSTRASI" di kiri atas, seperti di video acuan.
export const IlustrasiTag: React.FC<{ from?: number }> = ({ from = 2 }) => {
  const { s } = usePop(from);
  if (s <= 0.01) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 54,
        top: 290,
        transform: `scale(${s})`,
        transformOrigin: "0 0",
        padding: "10px 28px",
        background: "#F5E9CF",
        border: "6px solid #111",
        borderRadius: 12,
        fontFamily,
        fontWeight: 800,
        fontSize: 40,
        letterSpacing: 3,
        color: "#111",
      }}
    >
      ILUSTRASI
    </div>
  );
};

// Bar TEKANAN turun dari penuh ke rendah saat beban menyebar.
export const PressureBar: React.FC<{ from?: number; to?: number }> = ({ from = 18, to = 78 }) => {
  const frame = useCurrentFrame();
  const v = interpolate(frame, [from, to], [1, 0.16], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: 54, top: 380, width: 470, fontFamily }}>
      <div style={{ fontWeight: 800, fontSize: 40, color: "#fff", letterSpacing: 2, ...outline, WebkitTextStroke: "7px #111", marginBottom: 8 }}>TEKANAN KE TANAH</div>
      <div style={{ height: 46, background: "#fff", border: "7px solid #111", borderRadius: 14, overflow: "hidden" }}>
        <div style={{ width: `${v * 100}%`, height: "100%", background: v > 0.5 ? C.red : "#4CAF50" }} />
      </div>
    </div>
  );
};

export const SideLabels: React.FC<{ left: string; right: string; from?: number }> = ({ left, right, from = 10 }) => {
  const { s } = usePop(from);
  if (s <= 0.01) return null;
  const box = (bg: string): React.CSSProperties => ({
    padding: "8px 24px",
    background: bg,
    border: "6px solid #111",
    borderRadius: 12,
    fontFamily,
    fontWeight: 800,
    fontSize: 46,
    color: "#fff",
    letterSpacing: 2,
    transform: `scale(${s})`,
    ...outline,
    WebkitTextStroke: "6px #111",
  });
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 50, top: 520, ...box("#2E86C1") }}>{left}</div>
      <div style={{ position: "absolute", right: 50, top: 520, ...box("#8A5A33") }}>{right}</div>
    </AbsoluteFill>
  );
};

const Icon: React.FC<{ kind: "cone" | "drop" | "key" }> = ({ kind }) => (
  <svg width="120" height="120" viewBox="0 0 120 120">
    {kind === "cone" ? (
      <g>
        <polygon points="60,18 14,104 106,104" fill={C.orange} stroke="#111" strokeWidth="7" strokeLinejoin="round" />
        <circle cx="60" cy="18" r="9" fill={C.red} stroke="#111" strokeWidth="5" />
      </g>
    ) : null}
    {kind === "drop" ? <path d="M60 12 C 94 54 100 70 100 80 A 40 40 0 0 1 20 80 C 20 70 26 54 60 12 Z" fill="#7EC4F0" stroke="#111" strokeWidth="7" strokeLinejoin="round" /> : null}
    {kind === "key" ? (
      <g>
        <circle cx="38" cy="60" r="26" fill={C.yellow} stroke="#111" strokeWidth="7" />
        <rect x="58" y="52" width="52" height="16" fill={C.yellow} stroke="#111" strokeWidth="7" />
        <rect x="88" y="66" width="12" height="20" fill={C.yellow} stroke="#111" strokeWidth="6" />
      </g>
    ) : null}
  </svg>
);

// Tiga papan: PENYEBAR BEBAN, PENYALUR AIR, PENGUNCI REL (muncul berurutan)
export const ThreeSigns: React.FC<{ start?: number; gap?: number }> = ({ start = 6, gap = 22 }) => {
  const items: { t: string; k: "cone" | "drop" | "key" }[] = [
    { t: "PENYEBAR BEBAN", k: "cone" },
    { t: "PENYALUR AIR", k: "drop" },
    { t: "PENGUNCI REL", k: "key" },
  ];
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ pointerEvents: "none", alignItems: "center" }}>
      {items.map((it, i) => {
        const s = frame < start + i * gap ? 0 : spring({ frame: frame - start - i * gap, fps, config: { damping: 10, stiffness: 180, mass: 0.7 } });
        if (s <= 0.01) return null;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              top: 300 + i * 250,
              width: 880,
              display: "flex",
              alignItems: "center",
              gap: 26,
              padding: "18px 30px",
              background: "linear-gradient(#D9AE6C,#B98343)",
              border: "10px solid #111",
              borderRadius: 24,
              boxShadow: "0 12px 0 rgba(0,0,0,0.3)",
              transform: `scale(${s}) rotate(${(i - 1) * 1.4}deg)`,
              fontFamily,
              fontWeight: 900,
              fontSize: 68,
              color: "#fff",
              ...outline,
              WebkitTextStroke: "8px #3B2410",
            }}
          >
            <Icon kind={it.k} />
            <span>{it.t}</span>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// Garis kecepatan horizontal putih
export const SpeedLines: React.FC<{ count?: number }> = ({ count = 14 }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      {Array.from({ length: count }, (_, i) => {
        const seed = (i * 9301 + 49297) % 233280;
        const y = ((seed / 233280) * 1500 + 100) | 0;
        const w = 260 + (seed % 400);
        const x = (((frame * (60 + (i % 5) * 18) + seed) % 1700) - 300) | 0;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: w, height: 5, background: "rgba(255,255,255,0.55)", borderRadius: 3 }} />;
      })}
    </AbsoluteFill>
  );
};

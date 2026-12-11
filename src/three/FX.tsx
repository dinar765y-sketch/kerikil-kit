import React from "react";
import { Instances, Inst } from "./Env";
import { Part } from "./Part";
import { mulberry32, V3, clamp } from "./math";

// Hujan: batang tipis jatuh miring, posisi deterministik dari frame.
export const Rain: React.FC<{ frame: number; center?: V3; count?: number; spread?: V3 }> = ({
  frame,
  center = [0, 0, 0],
  count = 520,
  spread = [26, 16, 30],
}) => {
  const r = mulberry32(99);
  const items: Inst[] = [];
  for (let i = 0; i < count; i++) {
    const x = (r() - 0.5) * spread[0];
    const y0 = r() * spread[1];
    const z = (r() - 0.5) * spread[2];
    const sp = 0.55 + r() * 0.3;
    const y = ((((y0 - frame * sp) % spread[1]) + spread[1]) % spread[1]);
    items.push({ p: [center[0] + x + (spread[1] - y) * 0.12, center[1] + y, center[2] + z], r: [0, 0, 0.12], s: [0.025, 0.75, 0.025] });
  }
  return <Instances items={items} geo="box" toon={false} color="#D6E8FF" cast={false} receive={false} opacity={0.75} />;
};

// Debu: bola krem yang naik, membesar lalu mengecil.
export const Dust: React.FC<{ frame: number; origin: V3; count?: number; spread?: V3; start?: number; life?: number; color?: string; size?: number }> = ({
  frame,
  origin,
  count = 26,
  spread = [3, 0.2, 6],
  start = 0,
  life = 26,
  color = "#D9C7A8",
  size = 0.5,
}) => {
  const r = mulberry32(31);
  const items: Inst[] = [];
  for (let i = 0; i < count; i++) {
    const off = Math.floor(r() * life);
    const t = (((frame - start + off) % life) + life) % life;
    const u = t / life;
    const grow = Math.sin(Math.PI * clamp(u)) * (0.5 + r() * 0.8) * size;
    items.push({
      p: [origin[0] + (r() - 0.5) * spread[0], origin[1] + u * 1.6 + spread[1] * r(), origin[2] + (r() - 0.5) * spread[2]],
      s: Math.max(0.001, grow),
    });
  }
  return <Instances items={items} geo="sphere" color={color} toon={false} cast={false} receive={false} opacity={0.85} />;
};

// Kerikil terlempar dengan lintasan parabola (slow-motion lewat parameter "slow").
export const FlyingGravel: React.FC<{ frame: number; origin: V3; count?: number; start?: number; slow?: number }> = ({
  frame,
  origin,
  count = 70,
  start = 0,
  slow = 0.5,
}) => {
  const r = mulberry32(77);
  const items: Inst[] = [];
  const t = Math.max(0, (frame - start) * slow);
  for (let i = 0; i < count; i++) {
    const vx = (r() - 0.5) * 1.1;
    const vy = 0.5 + r() * 1.1;
    const vz = (r() - 0.35) * 1.4;
    const px = origin[0] + (r() - 0.5) * 2.0;
    const pz = origin[2] + (r() - 0.5) * 8;
    const y = Math.max(0.5, origin[1] + vy * t - 0.045 * t * t);
    const sz = 0.09 + r() * 0.1;
    items.push({
      p: [px + vx * t, y, pz + vz * t],
      r: [t * (r() + 0.5), t * (r() + 0.3), 0],
      s: sz,
      c: ["#8E8E93", "#7F95AD", "#A6A9B0", "#6E7380"][i % 4],
    });
  }
  return <Instances items={items} geo="dodeca" outline={1.18} />;
};

export const Steam: React.FC<{ frame: number; origin: V3; start?: number }> = ({ frame, origin, start = 0 }) => {
  const items: Inst[] = [];
  for (let i = 0; i < 6; i++) {
    const t = clamp((frame - start - i * 3) / 22);
    if (t <= 0) continue;
    items.push({ p: [origin[0] + i * 0.05, origin[1] + t * 1.6, origin[2] + t * 0.4], s: 0.15 + t * 0.55 * (1 - t * 0.4) });
  }
  if (!items.length) return null;
  return <Instances items={items} geo="sphere" color="#FFFFFF" toon={false} cast={false} receive={false} opacity={0.9} />;
};

// Kilau bintang empat arah.
export const Sparkle: React.FC<{ position: V3; frame: number; start?: number; size?: number }> = ({ position, frame, start = 0, size = 0.5 }) => {
  const t = clamp((frame - start) / 14);
  const s = size * Math.sin(Math.PI * t);
  if (s <= 0.001) return null;
  return (
    <group position={position} rotation={[0, 0, t * 1.2]}>
      <mesh scale={[s, s * 0.14, 0.02]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>
      <mesh scale={[s * 0.14, s, 0.02]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>
    </group>
  );
};

export const SpeedStreaks: React.FC<{ frame: number; center: V3; dir?: "z" | "x"; count?: number; spread?: V3; speed?: number }> = ({
  frame,
  center,
  dir = "z",
  count = 30,
  spread = [10, 6, 30],
  speed = 2.6,
}) => {
  const r = mulberry32(5);
  const items: Inst[] = [];
  for (let i = 0; i < count; i++) {
    const a = (r() - 0.5) * spread[0];
    const b = r() * spread[1];
    const c0 = r() * spread[2];
    const c = (((c0 + frame * speed * (0.6 + r() * 0.8)) % spread[2]) + spread[2]) % spread[2] - spread[2] / 2;
    items.push({
      p: dir === "z" ? [center[0] + a, center[1] + b, center[2] + c] : [center[0] + c, center[1] + b, center[2] + a],
      s: dir === "z" ? [0.03, 0.03, 3.5] : [3.5, 0.03, 0.03],
    });
  }
  return <Instances items={items} geo="box" toon={false} color="#FFFFFF" cast={false} receive={false} opacity={0.7} />;
};

export const WoodBoard3D: React.FC<{ position: V3; rotation?: V3; w?: number; h?: number }> = ({ position, rotation = [0, 0, 0], w = 3, h = 1.6 }) => (
  <group position={position} rotation={rotation}>
    <Part shape="box" size={[0.18, h + 1.0, 0.18]} color="#7A5C3E" position={[-w / 2 + 0.3, -0.5, 0]} outline={0.025} />
    <Part shape="box" size={[0.18, h + 1.0, 0.18]} color="#7A5C3E" position={[w / 2 - 0.3, -0.5, 0]} outline={0.025} />
    <Part shape="box" size={[w, h, 0.16]} color="#C79A5E" position={[0, 0, 0.1]} outline={0.03} />
  </group>
);

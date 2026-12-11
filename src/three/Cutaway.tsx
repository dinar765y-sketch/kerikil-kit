import React, { useMemo } from "react";
import * as THREE from "three";
import { Part } from "./Part";
import { Instances, Inst } from "./Env";
import { mulberry32, V3 } from "./math";
import { C } from "../theme";

// Penampang melintang tanah + rel (tampak depan, rel menembus layar).
export const SEC = { W: 11, D: 1.4, BAL_H: 0.9 };

export const Section: React.FC<{
  gravel?: boolean;
  sink?: number; // 0..1
  tilt?: number;
  showWheel?: boolean;
  bgColor?: string;
  children?: React.ReactNode;
  stoneSeed?: number;
  halfGravel?: boolean; // kerikil hanya di setengah kiri (untuk adegan drainase)
}> = ({ gravel = true, sink = 0, tilt = 0, showWheel = false, bgColor = "#BFD7EA", children, stoneSeed = 3, halfGravel = false }) => {
  const { W, D, BAL_H } = SEC;
  const stones = useMemo<Inst[]>(() => {
    if (!gravel) return [];
    const r = mulberry32(stoneSeed);
    const out: Inst[] = [];
    const x0 = halfGravel ? -W / 2 + 0.1 : -2.8;
    const x1 = halfGravel ? -0.2 : 2.8;
    const n = Math.round((x1 - x0) * 22);
    for (let i = 0; i < n; i++) {
      const sz = 0.14 + r() * 0.1;
      out.push({
        p: [x0 + r() * (x1 - x0), 0.1 + r() * (BAL_H - 0.2), D / 2 + 0.02],
        r: [r() * 3, r() * 3, r() * 3],
        s: [sz, sz * (0.7 + r() * 0.3), sz * 0.6],
        c: ["#8E8E93", "#7F95AD", "#A6A9B0", "#6E7380", "#9AA7B8"][Math.floor(r() * 5)],
      });
    }
    return out;
  }, [gravel, stoneSeed, halfGravel]);

  const topY = gravel ? BAL_H : 0;
  const dy = -sink * 0.55;
  return (
    <group>
      {/* latar langit */}
      <mesh position={[0, 6, -4]}>
        <planeGeometry args={[80, 40]} />
        <meshBasicMaterial color={bgColor} />
      </mesh>
      {/* lapisan tanah */}
      <Part shape="box" size={[W, 1.5, D]} color={C.soilTop} position={[0, -0.75, 0]} outline={0.03} />
      <Part shape="box" size={[W, 1.8, D]} color={C.soilMid} position={[0, -2.4, 0]} outline={0.03} />
      <Part shape="box" size={[W, 2.4, D]} color={C.soilDeep} position={[0, -4.5, 0]} outline={0.03} />
      {/* rumput di kiri-kanan */}
      <Part shape="box" size={[W / 2 - 2.9, 0.18, D]} color="#7BA05B" position={[-(W / 2 + 2.9) / 2, 0.09, 0]} outline={0.025} />
      <Part shape="box" size={[W / 2 - 2.9, 0.18, D]} color="#7BA05B" position={[(W / 2 + 2.9) / 2, 0.09, 0]} outline={0.025} />
      {gravel && !halfGravel ? (
        <Part shape="box" size={[5.8, BAL_H, D]} color="#8E8E93" position={[0, BAL_H / 2, 0]} outline={0.03} />
      ) : null}
      {halfGravel ? <Part shape="box" size={[5.0, BAL_H, D]} color="#8E8E93" position={[-2.95, BAL_H / 2, 0]} outline={0.03} /> : null}
      {gravel && !halfGravel ? <Instances items={stones} geo="dodeca" outline={1.15} /> : null}
      {halfGravel ? <Instances items={stones} geo="dodeca" outline={1.15} /> : null}
      {/* rel dan bantalan (penampang) */}
      <group position={[0, dy, 0]} rotation={[0, 0, tilt]}>
        <Part shape="box" size={[2.7, 0.2, 0.5]} color="#7A5A3A" position={[0, topY + 0.1, 0]} outline={0.025} />
        {[-1, 1].map((s) => (
          <group key={s} position={[s * 0.75, topY + 0.2, 0]}>
            <Part shape="box" size={[0.22, 0.3, 0.5]} color="#5B7186" position={[0, 0.15, 0]} outline={0.02} />
            <Part shape="box" size={[0.34, 0.1, 0.5]} color="#9DB1C4" position={[0, 0.34, 0]} outline={0.02} />
          </group>
        ))}
        {showWheel
          ? [-1, 1].map((s) => (
              <group key={s} position={[s * 0.75, topY + 0.2 + 0.39 + 0.7, 0.0]}>
                <Part shape="cyl" size={[0.7, 0.7, 0.18]} color="#2B2F3A" rotation={[Math.PI / 2, 0, 0]} outline={0.03} seg={28} />
                <Part shape="cyl" size={[0.28, 0.28, 0.22]} color="#9DB1C4" rotation={[Math.PI / 2, 0, 0]} outline={0.02} seg={16} />
              </group>
            ))
          : null}
        {showWheel ? <Part shape="box" size={[2.6, 0.5, 1.0]} color={C.orange} position={[0, topY + 0.2 + 0.39 + 1.8, 0]} outline={0.04} /> : null}
      </group>
      {children}
    </group>
  );
};

// Kerucut penyebaran tekanan (segitiga transparan) dari bawah roda.
export const PressureCone: React.FC<{ apex: V3; p: number }> = ({ apex, p }) => {
  const geo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    s.lineTo(-1, -1);
    s.lineTo(1, -1);
    s.closePath();
    return new THREE.ShapeGeometry(s);
  }, []);
  const halfW = 0.25 + p * 3.1;
  const depth = 0.4 + p * 4.9;
  return (
    <group position={apex}>
      <mesh geometry={geo} scale={[halfW, depth, 1]}>
        <meshBasicMaterial color={C.orange} transparent opacity={0.6} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0, 0.02]}>
        <sphereGeometry args={[0.11, 14, 10]} />
        <meshBasicMaterial color={C.red} />
      </mesh>
    </group>
  );
};

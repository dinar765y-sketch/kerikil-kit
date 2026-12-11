import React, { useMemo } from "react";
import { Stage, useShot, FACES } from "./Stage";
import { Track, BED_TOP, SLEEPER_TOP, RAIL_TOP } from "../three/Track";
import { DumpTruck } from "../three/Vehicles";
import { Section, PressureCone, SEC } from "../three/Cutaway";
import { Darmo, Raka, FaceStone } from "../three/characters";
import { Part } from "../three/Part";
import { Instances, Inst } from "../three/Env";
import { Rain, Dust } from "../three/FX";
import { camPath, shake, addV, smooth, clamp, mulberry32, V3 } from "../three/math";
import * as P from "../three/poses";
import { C } from "../theme";

type SP = { n: number };

// ───── Shot 10: truk menuang kerikil, kamera mengorbit lalu menyelam ke tumpukan ─────
export const Shot10: React.FC<SP> = ({ n }) => {
  const { lf, u } = useShot(n);
  const cam = camPath(
    [
      { t: 0, p: [10, 4.6, 10], l: [0.5, 1.3, -1.5], fov: 50 },
      { t: 0.72, p: [6.4, 3.6, 11.6], l: [0.5, 1.0, -1.5], fov: 50 },
      { t: 1, p: [0.5, 0.9, 3.2], l: [0.3, 0.45, -1.4], fov: 64 },
    ],
    u,
  );
  const bed = 0.55 * smooth(lf / 18);
  const reveal = -9 + smooth(lf / 44) * 16;
  const stonesFall = useMemo(() => {
    const r = mulberry32(21);
    return Array.from({ length: 70 }, (_, i) => ({
      s: 5 + i * 0.5,
      jx: (r() - 0.5) * 0.9,
      jz: (r() - 0.5) * 1.6,
      sz: 0.15 + r() * 0.08,
      c: i % 2 ? "#8E8E93" : "#7F95AD",
    }));
  }, []);
  const items: Inst[] = [];
  stonesFall.forEach((st) => {
    const t = lf - st.s;
    if (t < 0 || t > 14) return;
    const y = Math.max(0.55, 2.0 - 0.05 * t * t);
    items.push({ p: [0.25 + st.jx, y, -1.5 + st.jz], r: [t * 0.5, t * 0.3, 0], s: st.sz, c: st.c });
  });
  return (
    <Stage cam={cam} mood="sunset">
      <Track gravelZ={[-9, 7]} density={14} reveal={reveal} />
      <DumpTruck position={[3.0, 0, -1.5]} rotY={Math.PI / 2} bed={bed} />
      {items.length ? <Instances items={items} geo="dodeca" outline={1.18} /> : null}
      <Darmo position={[-3.7, 0, 0.5]} rotY={Math.PI / 2} pose={P.pointAt(lf)} face={FACES.proud} frame={lf} />
      <Raka position={[-3.7, 0, 2.0]} rotY={Math.PI / 2 - 0.3} pose={P.shock(lf)} face={FACES.wide} frame={lf} />
    </Stage>
  );
};

// ───── Shot 11: penampang, kerucut penyebaran beban ─────
export const Shot11: React.FC<SP> = ({ n }) => {
  const { lf, u } = useShot(n);
  const p = smooth((lf - 18) / 60);
  const cam = camPath([{ t: 0, p: [0.4, 0.3, 10.6], l: [0.4, -0.9, 0], fov: 46 }, { t: 1, p: [1.5, 0.1, 9.6], l: [0.5, -1.0, 0], fov: 46 }], u);
  return (
    <Stage cam={cam} mood="noon" world={false}>
      <Section gravel showWheel />
      <PressureCone apex={[0.75, 1.49, SEC.D / 2 + 0.15]} p={p} />
    </Stage>
  );
};

const lightning = (lf: number) => (lf >= 12 && lf < 17 ? Math.max(0, 1 - (lf - 12) / 5) : lf >= 30 && lf < 33 ? 0.6 : 0);

// ───── Shot 12: badai, Raka berteduh di bawah daun pisang ─────
export const Shot12: React.FC<SP> = ({ n }) => {
  const { lf, u } = useShot(n);
  const cam = camPath([{ t: 0, p: [7.5, 2.6, 9.5], l: [1.0, 10, -14], fov: 56 }, { t: 1, p: [7.5, 2.4, 9.5], l: [2.8, 1.5, 0.5], fov: 52 }], u);
  const fl = lightning(lf);
  return (
    <Stage cam={cam} mood="storm" flash={fl} focus={[2, 0, 0]}>
      <Track gravelZ={[-10, 10]} density={10} />
      <Raka position={[3.0, 0, 0.5]} rotY={-0.6} pose={P.raiseHand(lf)} face={FACES.worry} frame={lf} />
      <group position={[3.0, 0, 0.5]} rotation={[0, -0.6, 0]}>
        <Part shape="box" size={[0.05, 1.6, 0.05]} color="#5E8A3A" position={[0.2, 2.15, 0]} rotation={[0, 0, -0.1]} outline={0} />
        <Part shape="sphere" size={[1.1, 0.04, 0.7]} color="#4E8A3A" position={[0.3, 2.95, 0]} rotation={[0, 0, 0.14]} outline={0.035} />
      </group>
      <Rain frame={lf} center={[2, 0, 0]} />
    </Stage>
  );
};

// ───── Shot 13: penampang terbelah, air meresap (kiri) vs menggenang (kanan) ─────
export const Shot13: React.FC<SP> = ({ n }) => {
  const { lf, u } = useShot(n);
  const cam = camPath([{ t: 0, p: [-1.6, 1.3, 9.6], l: [-1.2, -0.1, 0], fov: 46 }, { t: 1, p: [1.3, 1.1, 9.0], l: [1.2, -0.1, 0], fov: 46 }], u);
  const drops = useMemo(() => {
    const r = mulberry32(8);
    return Array.from({ length: 46 }, () => ({ x: r(), y: r(), sp: 0.1 + r() * 0.06 }));
  }, []);
  const items: Inst[] = [];
  drops.forEach((d, i) => {
    const left = i % 2 === 0;
    const x = left ? -5.0 + d.x * 4.4 : 0.3 + d.x * 4.6;
    const span = 6;
    const y = 5.2 - (((lf * d.sp + d.y * span) % span + span) % span);
    const floor = left ? -0.4 : 0.2;
    if (y < floor) return;
    items.push({ p: [x, y, SEC.D / 2 + 0.05], s: [0.05, 0.12, 0.05] });
  });
  const puddle = 0.25 + lf * 0.018;
  return (
    <Stage cam={cam} mood="noon" world={false}>
      <Section gravel halfGravel />
      <Instances items={items} geo="sphere" color="#7EC4F0" toon={false} cast={false} receive={false} />
      <Part shape="box" size={[0.7, 0.2 + lf * 0.008, SEC.D]} color="#5AA8E0" position={[-5.0, -0.3 + (0.2 + lf * 0.008) / 2, 0]} outline={0.015} opacity={0.85} />
      <Part shape="sphere" size={[puddle, 0.07, 0.25]} color="#6B5B3A" position={[2.6, 0.12, SEC.D / 2 + 0.08]} outline={0.02} />
      <Darmo position={[4.1, 0.0, 3.2]} rotY={-0.4} pose={P.proud(lf)} face={FACES.smug} frame={lf} />
    </Stage>
  );
};

// ───── Ruang meja kayu untuk adegan batu berwajah ─────
const TableRoom: React.FC = () => (
  <group>
    <mesh position={[0, 3, -4.2]}>
      <planeGeometry args={[30, 14]} />
      <meshBasicMaterial color="#C98B4A" />
    </mesh>
    <mesh position={[0, -0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[40, 40]} />
      <meshBasicMaterial color="#8A5A33" />
    </mesh>
    <Part shape="box" size={[7, 0.3, 3.2]} color="#B58B5A" position={[0, 0.85, 0]} outline={0.04} />
    {[-3.1, 3.1].map((x) => [-1.3, 1.3].map((z) => <Part key={`${x}${z}`} shape="box" size={[0.3, 0.85, 0.3]} color="#8C6A43" position={[x, 0.4, z]} outline={0.03} />))}
  </group>
);

// ───── Shot 14: Batu Bulat vs Batu Siku ─────
export const Shot14: React.FC<SP> = ({ n }) => {
  const { lf, u } = useShot(n);
  const cam = camPath([{ t: 0, p: [0, 1.35, 6.2], l: [0, 1.85, 0], fov: 40 }, { t: 1, p: [0, 1.5, 5.4], l: [0, 1.85, 0], fov: 38 }], u);
  return (
    <Stage cam={cam} mood="sunset" world={false}>
      <TableRoom />
      <FaceStone kind="round" face={{ eyes: "round", brows: "worry", mouth: "worry", sweat: true }} position={[-1.3, 1.0, 0]} rotY={0.5} frame={lf} />
      <FaceStone kind="angular" face={{ eyes: "squint", brows: "angry", mouth: "smirk" }} position={[1.3, 1.0, 0]} rotY={-0.5} rotZ={Math.sin(lf * 0.2) * 0.02} frame={lf} />
    </Stage>
  );
};

// ───── Shot 15: Batu Bulat terdorong bantalan lalu menggelinding ─────
export const Shot15: React.FC<SP> = ({ n }) => {
  const { lf, u } = useShot(n);
  const sleeperX = 3.4 - 0.1 * lf;
  const hit = Math.max(0, lf - 25.5);
  const bx = -0.2 - hit * 0.14;
  const by = hit > 0 ? Math.abs(Math.sin(hit * 0.5)) * 0.18 : 0;
  const cam = camPath([{ t: 0, p: [0.2, 1.4, 5.2], l: [0, 1.4, 0], fov: 42, roll: 0.18 }, { t: 1, p: [-1.4, 1.4, 5.2], l: [-1.6, 1.4, 0], fov: 42, roll: 0.26 }], u);
  return (
    <Stage cam={cam} mood="sunset" world={false}>
      <TableRoom />
      <FaceStone kind="round" face={{ eyes: hit > 0 ? "shock" : "round", brows: "worry", mouth: hit > 0 ? "scream" : "worry" }} position={[bx, 1.0 + by, 0]} rotZ={-hit * 0.14 * 1.6} frame={lf} />
      <Part shape="box" size={[1.1, 0.5, 2.0]} color="#B9BBBF" position={[Math.max(sleeperX, bx + 1.05), 1.35, 0]} outline={0.04} />
    </Stage>
  );
};

// ───── Shot 16: batu bersudut saling mengunci di bawah bantalan beton ─────
export const Shot16: React.FC<SP> = ({ n }) => {
  const { lf, u } = useShot(n);
  const cam = camPath([{ t: 0, p: [0.5, 1.15, 4.3], l: [0, 0.8, 0], fov: 36 }, { t: 1, p: [1.0, 0.95, 3.3], l: [0, 0.85, 0], fov: 36 }], u);
  const cells = useMemo(() => {
    const r = mulberry32(4);
    const out: { f: V3; to: V3; rot: V3; s: V3; c: string; d: number }[] = [];
    let i = 0;
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 7; col++) {
        const x = -1.56 + col * 0.52 + (row % 2) * 0.22 + (r() - 0.5) * 0.06;
        const y = 0.22 + row * 0.27;
        out.push({
          f: [(r() - 0.5) * 7, 4.5 + r() * 3, (r() - 0.5) * 2],
          to: [x, y, (r() - 0.5) * 0.2],
          rot: [r() * 0.5, r() * 0.8, r() * 0.7],
          s: [0.34 + r() * 0.1, 0.24 + r() * 0.08, 0.34 + r() * 0.1],
          c: ["#7F95AD", "#8E8E93", "#A6A9B0", "#6E7380", "#9AA7B8"][i % 5],
          d: i * 0.9,
        });
        i++;
      }
    }
    return out;
  }, []);
  const items: Inst[] = cells.map((c) => {
    const t = smooth((lf - 4 - c.d) / 12);
    return {
      p: [c.f[0] + (c.to[0] - c.f[0]) * t, c.f[1] + (c.to[1] - c.f[1]) * t, c.f[2] + (c.to[2] - c.f[2]) * t],
      r: [c.rot[0] * t + (1 - t) * 3, c.rot[1] * t, c.rot[2] * t],
      s: c.s,
      c: c.c,
    };
  });
  const glow = clamp((lf - 44) / 10);
  const glows: Inst[] = glow > 0
    ? cells.filter((_, i) => i % 3 === 0).map((c) => ({ p: [c.to[0] + 0.26, c.to[1] + 0.12, 0.2], s: [0.05 + 0.02 * Math.sin(lf * 0.4), 0.28, 0.05] as V3, c: "#FFE680" }))
    : [];
  return (
    <Stage cam={cam} mood="sunset" world={false}>
      <mesh position={[0, 2, -3]}>
        <planeGeometry args={[30, 14]} />
        <meshBasicMaterial color="#C98B4A" />
      </mesh>
      <Part shape="box" size={[30, 0.2, 8]} color="#6B4A2B" position={[0, -0.1, 0]} outline={0} />
      <Instances items={items} geo="box" outline={1.12} />
      <Part shape="box" size={[4.0, 0.55, 1.5]} color="#B9BBBF" position={[0, 1.42, 0]} outline={0.04} />
      {glows.length ? <Instances items={glows} geo="box" toon={false} color="#FFE680" cast={false} receive={false} /> : null}
      <FaceStone kind="angular" face={{ eyes: "happy", brows: "up", mouth: "grin" }} position={[-2.3, 0, 1.7]} scale={0.8} rotZ={Math.sin(lf * 0.3) * 0.06} frame={lf} />
    </Stage>
  );
};

// ───── Shot 17: siang terik, Darmo mengelap keringat ─────
export const Shot17: React.FC<SP> = ({ n }) => {
  const { lf, u } = useShot(n);
  const cam = camPath([{ t: 0, p: [1.0, 2.3, 9.2], l: [0.4, 1.7, 0], fov: 46 }, { t: 1, p: [0.8, 2.2, 8.2], l: [0.4, 1.7, 0], fov: 46 }], u);
  return (
    <Stage cam={cam} mood="noon">
      <Track gravelZ={[-9, 9]} density={9} />
      <Darmo position={[3.4, 0, 0.6]} rotY={-0.4} pose={P.wipeSweat(lf)} face={FACES.tired} frame={lf} />
      <Raka position={[-3.3, 0, 1.0]} rotY={0.4} pose={P.fan(lf)} face={FACES.tired} frame={lf} />
    </Stage>
  );
};

// ───── Shot 18: rel memuai, memanas ─────
export const Shot18: React.FC<SP> = ({ n }) => {
  const { lf, u } = useShot(n);
  const heat = smooth(lf / 40);
  const cam = camPath([{ t: 0, p: [4.8, 1.3, 0.2], l: [0.75, 0.9, 0], fov: 34 }, { t: 1, p: [4.4, 1.25, 0.6], l: [0.75, 0.9, 0.5], fov: 34 }], u);
  const grow = 0.15 + heat * 0.9;
  const pulse = 1 + 0.12 * Math.sin(lf * 0.4);
  return (
    <Stage cam={cam} mood="noon" focus={[0, 0, 0]}>
      <Track z0={-5} z1={4} gravelZ={[-5, 4]} density={20} heat={heat} />
      <Part shape="box" size={[0.2, RAIL_TOP - SLEEPER_TOP + 0.02, grow]} color="#FF5A3A" position={[0.75, SLEEPER_TOP + 0.12, 4 + grow / 2]} emissive="#FF3A1A" emissiveIntensity={heat} outline={0.015} />
      {[0, 1].map((k) => (
        <group key={k} position={[0.75, 1.5 + k * 0.0, 4.9 + grow * 0.5]} scale={[pulse, pulse, pulse]}>
          <Part shape="box" size={[0.07, 0.07, 0.9 + heat * 0.5]} color={C.red} outline={0} />
          <Part shape="cone" size={[0.16, 0.3]} color={C.red} position={[0, 0, (0.9 + heat * 0.5) / 2 + 0.12]} rotation={[Math.PI / 2, 0, 0]} outline={0} />
          <Part shape="cone" size={[0.16, 0.3]} color={C.red} position={[0, 0, -(0.9 + heat * 0.5) / 2 - 0.12]} rotation={[-Math.PI / 2, 0, 0]} outline={0} />
        </group>
      ))}
    </Stage>
  );
};

// ───── Shot 19: tampak atas, rel mencoba melengkung tapi tertahan ─────
export const Shot19: React.FC<SP> = ({ n }) => {
  const { lf, u } = useShot(n);
  const bend = 0.38 * smooth(lf / 16) * Math.sin(lf * 0.42) * (1 - smooth((lf - 34) / 22));
  const cam = camPath([{ t: 0, p: [0.01, 13.5, 0.6], l: [0, 0, 0], fov: 44 }, { t: 1, p: [0.01, 11.5, 0.4], l: [0, 0, 0], fov: 44 }], u);
  const grip = clamp(Math.abs(bend) / 0.2);
  const hands: Inst[] = [];
  for (let k = -5; k <= 5; k++) {
    [-1, 1].forEach((s) => {
      hands.push({ p: [s * (1.62 - grip * 0.05), BED_TOP + 0.2, k * 1.44 + 0.2], r: [0, 0, 0.3 * s], s: [0.34 + grip * 0.08, 0.3, 0.34], c: "#7F95AD" });
    });
  }
  return (
    <Stage cam={cam} mood="noon" focus={[0, 0, 0]}>
      <Track z0={-12} z1={12} gravelZ={[-12, 12]} density={9} bend={bend} />
      <Instances items={hands} geo="dodeca" outline={1.16} />
    </Stage>
  );
};

export { Dust, Rain, shake, addV };

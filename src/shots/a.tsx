import React from "react";
import { Stage, useShot, FACES } from "./Stage";
import { Track, BED_TOP, SLEEPER_TOP } from "../three/Track";
import { Locomotive, Carriage } from "../three/Vehicles";
import { Section, PressureCone, SEC } from "../three/Cutaway";
import { Darmo, Raka, Slamet, workerLook } from "../three/characters";
import { Stickman } from "../three/Stickman";
import { Part } from "../three/Part";
import { Dust, Sparkle } from "../three/FX";
import { camPath, shake, addV, smooth, easeOutBack, clamp } from "../three/math";
import * as P from "../three/poses";
import { C } from "../theme";

type SP = { n: number };

// ───── Shot 1: HOOK. Kamera setinggi rel, lokomotif melintas sangat dekat ─────
export const Shot01: React.FC<SP> = ({ n }) => {
  const { lf, u } = useShot(n);
  const z = -26 + lf * 1.2;
  const cam = camPath([{ t: 0, p: [2.7, 0.95, 2.4], l: [0.4, 1.4, -14], fov: 78 }], u);
  cam.p = addV(cam.p, shake(lf, 0.02, 1.4));
  return (
    <Stage cam={cam} mood="sunset">
      <Track gravelZ={[-16, 16]} />
      <Locomotive z={z} />
      <Carriage z={z - 9.8} travel={z} />
      <Carriage z={z - 19.6} travel={z} />
      <Dust frame={lf} origin={[1.6, 0.5, 2]} start={12} count={18} spread={[1.6, 0.2, 7]} life={20} size={0.38} />
    </Stage>
  );
};

// ───── Shot 2: top-down mengikuti lokomotif ─────
export const Shot02: React.FC<SP> = ({ n }) => {
  const { lf, u } = useShot(n);
  const z = -22 + lf * 1.05;
  const cam = camPath([{ t: 0, p: [1.4, 11.5, z + 5], l: [0, 0, z - 3], fov: 56 }], u);
  cam.p = [1.4, 11.5, z + 5];
  cam.l = [0, 0, z - 3];
  return (
    <Stage cam={cam} mood="sunset" focus={[0, 0, z]}>
      <Track gravelZ={[-36, 36]} density={5} />
      <Locomotive z={z} />
      <Carriage z={z - 9.8} travel={z} />
      <Carriage z={z - 19.6} travel={z} />
    </Stage>
  );
};

// ───── Shot 3: sepatu Darmo menginjak kerikil, tilt ke wajah ─────
export const Shot03: React.FC<SP> = ({ n }) => {
  const { lf, u } = useShot(n);
  const cam = camPath(
    [
      { t: 0, p: [1.5, 0.78, 2.7], l: [1.7, 0.62, 1.0], fov: 46 },
      { t: 0.38, p: [1.55, 0.78, 2.7], l: [1.7, 0.62, 1.0], fov: 46 },
      { t: 1, p: [1.7, 2.3, 3.7], l: [1.7, 2.4, 1.0], fov: 38 },
    ],
    u,
  );
  const pose = P.lerpPose(P.stomp(lf, 12), P.handsOnHips(lf), smooth((lf - 15) / 10));
  return (
    <Stage cam={cam} mood="sunset">
      <Track gravelZ={[-7, 7]} density={30} />
      <Darmo position={[1.7, BED_TOP, 1.0]} pose={pose} face={FACES.smug} frame={lf} />
      <Dust frame={lf} origin={[1.85, 0.55, 1.15]} start={12} count={12} spread={[0.6, 0.1, 0.6]} life={14} size={0.22} />
    </Stage>
  );
};

// ───── Shot 4: dua tokoh, kamera setinggi mata, dolly-in ─────
export const Shot04: React.FC<SP> = ({ n }) => {
  const { lf, u } = useShot(n);
  const cam = camPath([{ t: 0, p: [12.5, 1.9, 0.1], l: [3.6, 1.5, 0.05], fov: 40 }, { t: 1, p: [9.6, 1.8, 0.1], l: [3.6, 1.5, 0.05], fov: 40 }], u);
  const rakaPose = lf < 36 ? P.raiseHand(lf) : P.lerpPose(P.raiseHand(lf), P.scratchHead(lf), smooth((lf - 36) / 8));
  return (
    <Stage cam={cam} mood="sunset">
      <Track gravelZ={[-8, 8]} density={6} />
      <Raka position={[3.6, 0, 0.85]} rotY={Math.PI / 2 + 0.5} pose={rakaPose} face={lf < 36 ? FACES.curious : FACES.puzzled} frame={lf} />
      <Darmo position={[3.6, 0, -0.75]} rotY={Math.PI / 2 - 0.45} pose={P.crossArms(lf)} face={FACES.deadpan} frame={lf} />
    </Stage>
  );
};

// ───── Shot 5: close-up Raka, gelembung pikiran berisi lempengan beton ─────
export const Shot05: React.FC<SP> = ({ n }) => {
  const { lf, u } = useShot(n);
  const cam = camPath([{ t: 0, p: [6.4, 1.46, 0.2], l: [3.6, 1.4, 0.0], fov: 32 }, { t: 1, p: [5.3, 1.44, 0.15], l: [3.6, 1.4, 0.0], fov: 30 }], u);
  const pop = easeOutBack((lf - 14) / 10);
  return (
    <Stage cam={cam} mood="sunset">
      <Track gravelZ={[-8, 8]} density={6} />
      <Raka position={[3.6, 0, 0]} rotY={Math.PI / 2} pose={P.idle(lf)} face={FACES.wide} frame={lf} />
      {pop > 0.01 ? (
        <group position={[3.6, 2.45, -0.75]} scale={[pop, pop, pop]}>
          <Part shape="sphere" size={[0.55, 0.5, 0.2]} color="#FFFFFF" outline={0.03} />
          <Part shape="box" size={[0.2, 0.26, 0.55]} color="#C9CDD2" position={[0.05, 0, 0.12]} outline={0.025} />
          <Part shape="box" size={[0.2, 0.03, 0.55]} color="#E9EBEE" position={[0.05, 0.14, 0.12]} outline={0} />
        </group>
      ) : null}
      {lf > 8 ? <Part shape="sphere" size={[0.07, 0.07, 0.07]} color="#FFFFFF" position={[3.6, 1.95, -0.45]} outline={0.015} /> : null}
      {lf > 10 ? <Part shape="sphere" size={[0.11, 0.11, 0.11]} color="#FFFFFF" position={[3.6, 2.1, -0.58]} outline={0.015} /> : null}
    </Stage>
  );
};

// ───── Shot 6: low-angle Darmo tersenyum miring, helm berkilau ─────
export const Shot06: React.FC<SP> = ({ n }) => {
  const { lf, u } = useShot(n);
  const cam = camPath([{ t: 0, p: [1.5, 0.95, 4.4], l: [1.7, 2.3, 1.0], fov: 40 }, { t: 1, p: [1.7, 1.3, 3.1], l: [1.7, 2.35, 1.0], fov: 38 }], u);
  return (
    <Stage cam={cam} mood="sunset">
      <Track gravelZ={[-7, 7]} density={6} />
      <Darmo position={[1.7, BED_TOP, 1.0]} pose={P.proud(lf)} face={FACES.smug} frame={lf} />
      <Sparkle position={[2.0, 3.0, 1.6]} frame={lf} start={28} size={0.55} />
    </Stage>
  );
};

// ───── Shot 7: wide top-down, pekerja memasang rel di tanah polos ─────
export const Shot07: React.FC<SP> = ({ n }) => {
  const { lf, u } = useShot(n);
  const railEnd = -26 + lf * 0.5;
  const cam = camPath([{ t: 0, p: [10, 10, 11], l: [0, 0.3, -4], fov: 50 }, { t: 1, p: [8, 12, 15], l: [0, 0.3, -4], fov: 50 }], u);
  const looks = [workerLook("#E24B4A", "#FFD23F"), workerLook("#3E7CB1", "#F28C28"), workerLook("#7BA05B", "#FFFFFF"), workerLook("#B05AC0", "#FFD23F")];
  return (
    <Stage cam={cam} mood="sunset" focus={[0, 0, -6]}>
      <Track bare gravel={false} railEnd={railEnd} z0={-40} z1={30} />
      {looks.map((lk, i) => (
        <Stickman
          key={i}
          look={lk}
          position={[i % 2 ? 1.9 : -1.9, BED_TOP, railEnd - 1.2 - Math.floor(i / 2) * 1.6]}
          rotY={i % 2 ? -Math.PI / 2 : Math.PI / 2}
          pose={P.worker(lf, i)}
          face={FACES.deadpan}
          frame={lf}
        />
      ))}
      <Darmo position={[4.6, 0, -2]} rotY={-Math.PI / 2 - 0.3} pose={P.crossArms(lf)} face={FACES.proud} frame={lf} />
      <Raka position={[4.6, 0, 0.6]} rotY={-Math.PI / 2 - 0.5} pose={P.idle(lf)} face={FACES.curious} frame={lf} />
    </Stage>
  );
};

// ───── Shot 8: POV setinggi rel, kereta uji mendekat di atas tanah polos ─────
export const Shot08: React.FC<SP> = ({ n }) => {
  const { lf, u } = useShot(n);
  const z = -46 + lf * 1.05;
  const cam = camPath([{ t: 0, p: [0.9, 0.8, 10], l: [0, 1.9, -10], fov: 62 }], u);
  cam.p = addV(cam.p, shake(lf, 0.01 + lf * 0.0007, 1.8));
  return (
    <Stage cam={cam} mood="sunset">
      <Track bare gravel={false} z0={-60} z1={40} />
      <Locomotive z={z}>
        <Slamet position={[0, 2.2, 2.4]} scale={0.88} pose={P.idle(lf)} face={FACES.proud} frame={lf} />
      </Locomotive>
      <Dust frame={lf} origin={[0, 0.5, z + 4]} count={30} spread={[4.5, 0.3, 9]} life={18} size={0.55} />
    </Stage>
  );
};

// ───── Shot 9: penampang tanah, bantalan amblas, rel miring ─────
export const Shot09: React.FC<SP> = ({ n }) => {
  const { lf, u } = useShot(n);
  const sink = smooth((lf - 10) / 36);
  const tilt = 0.2 * smooth((lf - 12) / 36);
  const cam = camPath([{ t: 0, p: [0.6, 2.3, 9.6], l: [0.3, -0.3, 0], fov: 46, roll: 0.12 }, { t: 1, p: [0.3, 1.7, 8.4], l: [0.3, -0.4, 0], fov: 46, roll: 0.14 }], u);
  cam.p = addV(cam.p, shake(lf, 0.012 * sink, 2));
  const crack = (x: number, y: number, r: number, h: number, k: number) => (
    <Part key={k} shape="box" size={[0.05, h * sink, 0.04]} color="#1A0F08" position={[x, y, SEC.D / 2 + 0.03]} rotation={[0, 0, r]} outline={0} cast={false} />
  );
  return (
    <Stage cam={cam} mood="sunset" world={false}>
      <Section gravel={false} sink={sink} tilt={tilt} showWheel />
      {crack(0.3, -0.7, 0.4, 1.0, 1)}
      {crack(0.0, -1.5, -0.3, 0.9, 2)}
      {crack(0.8, -1.9, 0.25, 0.8, 3)}
      <Raka position={[-4.4, 0.18, 0.4]} rotY={0.5} pose={P.shock(lf)} face={FACES.shock} frame={lf} />
      <Dust frame={lf} origin={[0, 0.15, 0.9]} start={14} count={20} spread={[3.4, 0.2, 0.5]} life={18} size={0.35} />
    </Stage>
  );
};

export { PressureCone, SEC };

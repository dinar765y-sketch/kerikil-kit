import React from "react";
import { Stage, useShot, FACES } from "./Stage";
import { Track, BED_TOP, SLEEPER_TOP } from "../three/Track";
import { Locomotive, HighSpeedTrain } from "../three/Vehicles";
import { Darmo, Raka, Slamet } from "../three/characters";
import { Part } from "../three/Part";
import { FlyingGravel, SpeedStreaks, Steam, Dust } from "../three/FX";
import { camPath, shake, addV, smooth, clamp } from "../three/math";
import * as P from "../three/poses";

type SP = { n: number };

// ───── Shot 20: kereta super cepat di viaduk dengan lantai beton ─────
export const Shot20: React.FC<SP> = ({ n }) => {
  const { lf, u } = useShot(n);
  const z = -70 + lf * 1.55;
  const cam = camPath([{ t: 0, p: [9.8, 8.6, z - 13], l: [0, 7.7, z + 2], fov: 48 }], u);
  cam.p = [9.8, 8.6, z - 13];
  cam.l = [0, 7.7, z + 2];
  const piers: number[] = [];
  for (let k = -140; k <= 100; k += 20) piers.push(k);
  return (
    <Stage cam={cam} mood="morning" focus={[0, 4, z]}>
      <group position={[0, 7, 0]}>
        <Track slab z0={-140} z1={100} />
        <Part shape="box" size={[5.6, 1.2, 240]} color="#C9CBD0" position={[0, -0.6, -20]} outline={0.04} />
        {piers.map((pz) => (
          <Part key={pz} shape="box" size={[1.7, 6.6, 1.7]} color="#B9BBBF" position={[0, -4.5, pz]} outline={0.04} />
        ))}
        <HighSpeedTrain z={z} />
        <SpeedStreaks frame={lf} center={[1.8, 1.5, z]} count={26} spread={[7, 3.5, 40]} speed={2.2} />
      </group>
    </Stage>
  );
};

// ───── Shot 21: sisipan lantai beton mengilap ─────
export const Shot21: React.FC<SP> = ({ n }) => {
  const { lf, u } = useShot(n);
  const cam = camPath([{ t: 0, p: [1.8, 1.7, 3.6], l: [0, 0.75, 0], fov: 38 }, { t: 1, p: [1.4, 1.5, 3.0], l: [0, 0.75, 0], fov: 38 }], u);
  const sx = -2.2 + u * 4.4;
  return (
    <Stage cam={cam} mood="morning">
      <Track slab z0={-8} z1={8} />
      <mesh position={[sx, 0.735, 0]} rotation={[0, 0.5, 0]}>
        <boxGeometry args={[0.5, 0.012, 5]} />
        <meshBasicMaterial color="#FFFFFF" transparent opacity={0.65} />
      </mesh>
    </Stage>
  );
};

// ───── Shot 22: slow-motion, kereta lewat, kerikil beterbangan ─────
export const Shot22: React.FC<SP> = ({ n }) => {
  const { lf, u } = useShot(n);
  const z = lf < 30 ? -48 + lf * 2.0 : 12 + (lf - 30) * 0.8;
  const cam = camPath([{ t: 0, p: [3.7, 0.95, 8.4], l: [-1.6, 1.5, 0], fov: 56 }, { t: 1, p: [3.2, 1.05, 7.2], l: [-1.8, 1.5, 0], fov: 56 }], u);
  const bucket = (
    <group position={[-3.4, 0, 1.0]}>
      <Part shape="cyl" size={[0.42, 0.34, 0.5]} color="#C9CDD2" position={[0, 1.78, 0]} outline={0.03} />
    </group>
  );
  return (
    <Stage cam={cam} mood="morning">
      <Track gravelZ={[-12, 12]} density={9} />
      <HighSpeedTrain z={z} />
      <FlyingGravel frame={lf} origin={[0, 0.6, 0]} start={20} count={80} slow={0.45} />
      <Raka position={[-3.4, 0, 1.0]} rotY={0.7} pose={P.coverHead(lf)} face={FACES.shock} frame={lf} />
      {bucket}
      <Darmo position={[-4.8, 0, -1.4]} rotY={0.7} pose={P.proud(lf)} face={FACES.deadpan} frame={lf} />
    </Stage>
  );
};

// ───── Shot 23: golden hour, dolly-back ─────
export const Shot23: React.FC<SP> = ({ n }) => {
  const { lf, u } = useShot(n);
  const cam = camPath([{ t: 0, p: [0, 1.9, 5.4], l: [0, 1.9, 1.0], fov: 42 }, { t: 1, p: [0, 2.0, 7.4], l: [0, 1.9, 1.0], fov: 42 }], u);
  return (
    <Stage cam={cam} mood="sunset">
      <Track gravelZ={[-10, 10]} density={10} />
      <Darmo position={[-1.9, BED_TOP, 1.0]} rotY={0.25} pose={P.proud(lf)} face={FACES.smug} frame={lf} />
      <Raka position={[1.9, BED_TOP, 1.0]} rotY={-0.25} pose={P.nod(lf)} face={FACES.happy} frame={lf} />
    </Stage>
  );
};

// ───── Shot 24: latar tiga papan (papan digambar di overlay 2D) ─────
export const Shot24: React.FC<SP> = ({ n }) => {
  const { lf, u } = useShot(n);
  const cam = camPath([{ t: 0, p: [0, 1.7, 7.0], l: [0, 1.4, 0], fov: 46 }, { t: 1, p: [0, 1.6, 5.8], l: [0, 1.4, 0], fov: 46 }], u);
  return (
    <Stage cam={cam} mood="sunset">
      <Track gravelZ={[-9, 9]} density={14} />
      <Darmo position={[-3.2, 0, 1.0]} rotY={0.5} pose={P.idle(lf)} face={FACES.proud} frame={lf} />
      <Raka position={[3.2, 0, 1.0]} rotY={-0.5} pose={P.nod(lf)} face={FACES.happy} frame={lf} />
    </Stage>
  );
};

// ───── Shot 25: Pak Slamet menjulur dari jendela lokomotif, meniup peluit ─────
export const Shot25: React.FC<SP> = ({ n }) => {
  const { lf, u } = useShot(n);
  const cam = camPath([{ t: 0, p: [4.6, 3.7, 7.8], l: [0, 3.5, 3.0], fov: 42 }, { t: 1, p: [4.0, 3.6, 7.0], l: [0, 3.6, 3.0], fov: 40 }], u);
  const lean = 0.55 * smooth(lf / 10);
  const pose = { ...P.whistle(lf), lean };
  return (
    <Stage cam={cam} mood="sunset">
      <Track gravelZ={[-8, 10]} density={8} />
      <Locomotive z={0}>
        <Slamet position={[0, 2.2, 2.3]} scale={0.88} pose={pose} face={FACES.grin} frame={lf} />
      </Locomotive>
      <Steam frame={lf} origin={[0.9, 4.9, 2.2]} start={14} />
    </Stage>
  );
};

// ───── Shot 26: penutup, sepatu menginjak kerikil lalu kamera naik ke matahari terbenam ─────
export const Shot26: React.FC<SP> = ({ n }) => {
  const { lf, u } = useShot(n);
  const cam = camPath(
    [
      { t: 0, p: [1.5, 0.78, 2.7], l: [1.7, 0.62, 1.0], fov: 46 },
      { t: 0.34, p: [1.52, 0.8, 2.7], l: [1.7, 0.62, 1.0], fov: 46 },
      { t: 1, p: [1.6, 1.0, 3.4], l: [-30, 10, -80], fov: 56 },
    ],
    u,
  );
  const pose = P.lerpPose(P.stomp(lf, 10), P.proud(lf), smooth((lf - 14) / 10));
  return (
    <Stage cam={cam} mood="sunset">
      <Track gravelZ={[-7, 7]} density={30} />
      <Darmo position={[1.7, BED_TOP, 1.0]} pose={pose} face={FACES.smug} frame={lf} />
      <Dust frame={lf} origin={[1.85, 0.55, 1.15]} start={10} count={12} spread={[0.6, 0.1, 0.6]} life={14} size={0.22} />
    </Stage>
  );
};

export { shake, addV, clamp, SLEEPER_TOP };

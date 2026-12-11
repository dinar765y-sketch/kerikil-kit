import React from "react";
import { Look, Stickman, StickmanProps } from "./Stickman";
import { Part } from "./Part";
import { FaceDecals, FaceState } from "./Face";
import { C } from "../theme";

// ---------- Mandor Darmo: kepala oval tinggi, helm kuning, rompi oranye, tungkai sangat panjang ----------
export const DARMO: Look = {
  head: { rx: 0.3, ry: 0.42, rz: 0.3, color: C.cream },
  hat: { kind: "helm", color: C.yellow, accent: "#E6B800" },
  body: { shape: "tube", color: C.orange, w: 0.56, h: 0.72, d: 0.5 },
  legLen: 0.92,
  legR: 0.04,
  footColor: "#1B1B1B",
  footLen: 0.28,
  armLen: 0.8,
  extras: { mustache: true, browThick: 1.7, eyeSpread: 1 },
  decor: ({ w, h, d }) => (
    <group>
      <Part shape="cyl" size={[w / 2 + 0.012, w / 2 + 0.012, 0.07]} color="#D9DCE0" position={[0, 0.04, 0]} meshScale={[1, 1, d / w]} outline={0} />
      <Part shape="cyl" size={[w / 2 + 0.012, w / 2 + 0.012, 0.07]} color="#D9DCE0" position={[0, -0.16, 0]} meshScale={[1, 1, d / w]} outline={0} />
    </group>
  ),
};

// ---------- Raka: kepala bulat kecil, kupluk biru tua, badan pir tosca, kaki pendek ----------
export const RAKA: Look = {
  head: { rx: 0.34, ry: 0.34, rz: 0.34, color: C.cream },
  hat: { kind: "beanie", color: C.navy, accent: "#2C4F82" },
  body: { shape: "pear", color: C.teal, w: 0.62, h: 0.62, d: 0.55 },
  legLen: 0.5,
  legR: 0.04,
  footColor: "#1B1B1B",
  footLen: 0.2,
  armLen: 0.62,
  extras: { eyeSpread: 1 },
  decor: () => (
    <group>
      <Part shape="box" size={[0.05, 0.9, 0.04]} color="#7A5C3E" position={[0.02, 0.0, 0.27]} rotation={[0, 0, -0.75]} outline={0} />
      <Part shape="box" size={[0.2, 0.16, 0.1]} color="#7A5C3E" position={[-0.3, -0.22, 0.12]} outline={0.012} />
    </group>
  ),
};

// ---------- Pak Slamet: kepala pil (kotak membulat), topi pet masinis, seragam navy ----------
export const SLAMET: Look = {
  head: { rx: 0.4, ry: 0.32, rz: 0.32, color: C.cream, pill: true },
  hat: { kind: "cap", color: C.navy, accent: "#0F2540" },
  body: { shape: "trap", color: C.navy, w: 0.74, h: 0.7, d: 0.55 },
  legLen: 0.7,
  legR: 0.04,
  footColor: "#1B1B1B",
  footLen: 0.24,
  armLen: 0.72,
  extras: { glasses: true, eyeSpread: 0.9 },
  decor: ({ h, d }) => (
    <group>
      {[0.2, 0.02, -0.16].map((y, i) => (
        <Part key={i} shape="sphere" size={[0.035, 0.035, 0.035]} color={C.yellow} position={[0, y, d * 0.5 - 0.02]} outline={0} />
      ))}
    </group>
  ),
};

// ---------- Figuran pekerja: variasi warna ----------
export const workerLook = (shirt: string, hat: string, headScale = 1): Look => ({
  head: { rx: 0.3 * headScale, ry: 0.31 * headScale, rz: 0.3 * headScale, color: C.cream },
  hat: { kind: "helm", color: hat, accent: hat },
  body: { shape: "pear", color: shirt, w: 0.54, h: 0.58, d: 0.46 },
  legLen: 0.6,
  legR: 0.037,
  footColor: "#1B1B1B",
  footLen: 0.2,
  armLen: 0.62,
  extras: {},
});

export const Darmo: React.FC<Omit<StickmanProps, "look">> = (p) => <Stickman look={DARMO} {...p} />;
export const Raka: React.FC<Omit<StickmanProps, "look">> = (p) => <Stickman look={RAKA} {...p} />;
export const Slamet: React.FC<Omit<StickmanProps, "look">> = (p) => <Stickman look={SLAMET} {...p} />;

// ---------- Objek berwajah: Batu Bulat dan Batu Siku ----------
export const FaceStone: React.FC<{
  kind: "round" | "angular";
  face: FaceState;
  position?: [number, number, number];
  rotY?: number;
  rotZ?: number;
  scale?: number;
  frame?: number;
}> = ({ kind, face, position = [0, 0, 0], rotY = 0, rotZ = 0, scale = 1, frame = 0 }) => (
  <group position={position} rotation={[0, rotY, rotZ]} scale={[scale, scale, scale]}>
    {kind === "round" ? (
      <group>
        <Part shape="sphere" size={[0.5, 0.47, 0.5]} color="#F3E3C3" position={[0, 0.47, 0]} outline={0.03} />
        <group position={[0, 0.47, 0]}>
          <FaceDecals rx={0.5} ry={0.47} rz={0.5} face={face} frame={frame} extras={{ eyeSpread: 1 }} />
        </group>
      </group>
    ) : (
      <group>
        <Part shape="box" size={[0.95, 0.85, 0.7]} color={C.gravelBlue} position={[0, 0.43, 0]} rotation={[0, 0, -0.03]} outline={0.03} />
        <Part shape="box" size={[0.7, 0.42, 0.55]} color="#8CA2BA" position={[0.06, 0.95, -0.02]} rotation={[0.25, 0.5, 0.15]} outline={0.03} />
        <group position={[0, 0.43, 0]}>
          <FaceDecals rx={0.4} ry={0.34} rz={0.35} face={face} frame={frame} extras={{ eyeSpread: 1, browThick: 1.5 }} flat />
        </group>
      </group>
    )}
  </group>
);

import React from "react";
import * as THREE from "three";
import { Flat } from "./Part";

export type EyeKind = "dot" | "round" | "half" | "happy" | "wide" | "squint" | "closed" | "shock";
export type BrowKind = "none" | "flat" | "up" | "angry" | "worry" | "smug";
export type MouthKind = "smile" | "smirk" | "open" | "o" | "flat" | "grin" | "worry" | "scream";

export interface FaceState {
  eyes: EyeKind;
  brows: BrowKind;
  mouth: MouthKind;
  blush?: boolean;
  sweat?: boolean;
  look?: [number, number]; // arah pandang pupil -1..1
}

export interface FaceExtras {
  mustache?: boolean;
  glasses?: boolean;
  browThick?: number;
  eyeSpread?: number;
}

const INK = "#111111";

// Dekal wajah datar di depan kepala (+z), meniru gaya wajah acuan.
export const FaceDecals: React.FC<{
  rx: number;
  ry: number;
  rz: number;
  face: FaceState;
  extras?: FaceExtras;
  frame?: number;
  flat?: boolean; // permukaan datar (batu bersudut)
}> = ({ rx, ry, rz, face, extras = {}, frame = 0, flat = false }) => {
  const surf = (x: number, y: number) =>
    flat ? rz + 0.004 : rz * Math.sqrt(Math.max(0.06, 1 - (x / rx) ** 2 - (y / ry) ** 2)) + 0.004;
  const ex = rx * 0.4 * (extras.eyeSpread ?? 1);
  const ey = ry * 0.12;
  const er = Math.min(rx, ry) * 0.16;
  const gx = (face.look?.[0] ?? 0) * er * 0.35;
  const gy = (face.look?.[1] ?? 0) * er * 0.35;
  const thick = extras.browThick ?? 1;
  const els: React.ReactNode[] = [];

  [-1, 1].forEach((s) => {
    const x = s * ex;
    const z = surf(x, ey);
    switch (face.eyes) {
      case "dot":
        els.push(<Flat key={`e${s}`} position={[x, ey, z]} color={INK} args={[er * 0.55, 16]} />);
        break;
      case "round":
      case "wide":
      case "shock": {
        const R = face.eyes === "round" ? er * 1.15 : er * 1.5;
        const P = face.eyes === "shock" ? er * 0.28 : face.eyes === "wide" ? er * 0.42 : er * 0.5;
        els.push(
          <group key={`e${s}`} position={[x, ey, z]}>
            <Flat color="#FFFFFF" args={[R, 24]} />
            <mesh position={[0, 0, 0.003]}>
              <ringGeometry args={[R * 0.84, R, 28]} />
              <meshBasicMaterial color={INK} />
            </mesh>
            <Flat color={INK} position={[gx, gy, 0.005]} args={[P, 16]} />
          </group>,
        );
        break;
      }
      case "half":
        els.push(<Flat key={`e${s}`} position={[x, ey - er * 0.1, z]} shape="plane" color={INK} args={[er * 2.1, er * 0.55]} />);
        break;
      case "squint":
        els.push(
          <Flat key={`e${s}`} position={[x, ey, z]} rotation={[0, 0, -s * 0.28]} shape="plane" color={INK} args={[er * 2, er * 0.42]} />,
        );
        break;
      case "closed":
        els.push(<Flat key={`e${s}`} position={[x, ey, z]} shape="plane" color={INK} args={[er * 2, er * 0.3]} />);
        break;
      case "happy":
        els.push(
          <mesh key={`e${s}`} position={[x, ey - er * 0.25, z]}>
            <torusGeometry args={[er * 0.9, er * 0.2, 6, 20, Math.PI]} />
            <meshBasicMaterial color={INK} />
          </mesh>,
        );
        break;
    }
  });

  // Alis
  if (face.brows !== "none") {
    const by = ry * 0.46;
    const bw = er * 2.4;
    const bh = er * 0.4 * thick;
    [-1, 1].forEach((s) => {
      const x = s * ex;
      let rot = 0;
      let dy = 0;
      if (face.brows === "angry") rot = s * 0.38;
      if (face.brows === "worry") rot = -s * 0.38;
      if (face.brows === "up") {
        dy = ry * 0.08;
        rot = s * 0.1;
      }
      if (face.brows === "smug") {
        if (s === 1) {
          dy = ry * 0.1;
          rot = 0.12;
        } else {
          dy = -ry * 0.02;
          rot = -0.18;
        }
      }
      els.push(
        <Flat key={`b${s}`} position={[x, by + dy, surf(x, by + dy)]} rotation={[0, 0, rot]} shape="plane" color={INK} args={[bw, bh]} />,
      );
    });
  }

  // Mulut
  const my = -ry * 0.42;
  const mw = rx * 0.42;
  const mz = surf(0, my);
  switch (face.mouth) {
    case "smile":
      els.push(
        <mesh key="m" position={[0, my + mw * 0.3, mz]} rotation={[0, 0, Math.PI]}>
          <torusGeometry args={[mw * 0.5, er * 0.2, 6, 20, Math.PI]} />
          <meshBasicMaterial color={INK} />
        </mesh>,
      );
      break;
    case "smirk":
      els.push(
        <mesh key="m" position={[mw * 0.22, my + mw * 0.2, mz]} rotation={[0, 0, Math.PI + 0.3]}>
          <torusGeometry args={[mw * 0.4, er * 0.2, 6, 20, Math.PI * 0.85]} />
          <meshBasicMaterial color={INK} />
        </mesh>,
      );
      break;
    case "open":
      els.push(
        <group key="m" position={[0, my, mz]}>
          <Flat color={INK} scale={[mw * 0.45, mw * 0.5, 1]} args={[1, 20]} />
          <Flat color="#E24B4A" position={[0, -mw * 0.18, 0.002]} scale={[mw * 0.3, mw * 0.22, 1]} args={[1, 16]} />
        </group>,
      );
      break;
    case "scream":
      els.push(
        <group key="m" position={[0, my - mw * 0.1, mz]}>
          <Flat color={INK} scale={[mw * 0.5, mw * 0.85, 1]} args={[1, 20]} />
          <Flat color="#E24B4A" position={[0, -mw * 0.3, 0.002]} scale={[mw * 0.34, mw * 0.3, 1]} args={[1, 16]} />
        </group>,
      );
      break;
    case "o":
      els.push(<Flat key="m" position={[0, my, mz]} color={INK} args={[mw * 0.22, 16]} />);
      break;
    case "flat":
      els.push(<Flat key="m" position={[0, my, mz]} shape="plane" color={INK} args={[mw * 0.9, er * 0.3]} />);
      break;
    case "grin":
      els.push(
        <group key="m" position={[0, my + mw * 0.2, mz]}>
          <mesh>
            <circleGeometry args={[mw * 0.62, 24, Math.PI, Math.PI]} />
            <meshBasicMaterial color={INK} />
          </mesh>
          <Flat color="#FFFFFF" shape="plane" position={[0, -mw * 0.1, 0.002]} args={[mw * 1.0, mw * 0.2]} />
        </group>,
      );
      break;
    case "worry":
      els.push(
        <mesh key="m" position={[0, my - mw * 0.1, mz]}>
          <torusGeometry args={[mw * 0.4, er * 0.2, 6, 20, Math.PI]} />
          <meshBasicMaterial color={INK} />
        </mesh>,
      );
      break;
  }

  if (face.blush) {
    [-1, 1].forEach((s) => {
      const x = s * rx * 0.64;
      const y = -ry * 0.1;
      els.push(<Flat key={`c${s}`} position={[x, y, surf(x, y) - 0.001]} color="#F4A6A6" args={[er * 0.9, 16]} opacity={0.9} />);
    });
  }

  if (extras.mustache) {
    [-1, 1].forEach((s) => {
      const x = s * rx * 0.2;
      const y = -ry * 0.24;
      els.push(
        <mesh key={`mu${s}`} position={[x, y, surf(x, y) + 0.004]} rotation={[0, 0, -s * 0.18]} scale={[rx * 0.27, ry * 0.085, 0.03]}>
          <sphereGeometry args={[1, 14, 10]} />
          <meshBasicMaterial color={INK} />
        </mesh>,
      );
    });
  }

  if (extras.glasses) {
    [-1, 1].forEach((s) => {
      const x = s * ex;
      els.push(
        <mesh key={`g${s}`} position={[x, ey, surf(x, ey) + 0.01]}>
          <ringGeometry args={[er * 1.55, er * 1.9, 28]} />
          <meshBasicMaterial color={INK} />
        </mesh>,
      );
    });
    els.push(<Flat key="gb" position={[0, ey, surf(0, ey) + 0.01]} shape="plane" color={INK} args={[ex * 0.7, er * 0.25]} />);
  }

  if (face.sweat) {
    const sx = rx * 0.78;
    const drop = ((frame * 0.012) % 0.3) * ry;
    const sy = ry * 0.55 - drop;
    els.push(
      <group key="sw" position={[sx, sy, surf(sx, ry * 0.4) + 0.02]}>
        <mesh>
          <sphereGeometry args={[er * 0.7, 12, 10]} />
          <meshBasicMaterial color="#7EC4F0" />
        </mesh>
        <mesh position={[0, er * 0.85, 0]}>
          <coneGeometry args={[er * 0.62, er * 1.2, 12]} />
          <meshBasicMaterial color="#7EC4F0" />
        </mesh>
      </group>,
    );
  }

  return <group>{els}</group>;
};

import React from "react";
import { Part } from "./Part";
import { FaceDecals, FaceState, FaceExtras } from "./Face";
import { Pose, Arm, Leg, idle } from "./poses";
import type { V3 } from "./math";

const INK = "#111111";

export interface Look {
  head: { rx: number; ry: number; rz: number; color: string; pill?: boolean };
  hat?: { kind: "helm" | "beanie" | "cap"; color: string; accent?: string };
  body: { shape: "tube" | "pear" | "trap"; color: string; w: number; h: number; d: number };
  legLen: number;
  legR?: number;
  footColor?: string;
  footLen?: number;
  armLen: number;
  extras?: FaceExtras;
  // dekorasi badan (rompi, kancing, tali). Origin = pusat badan.
  decor?: (c: { w: number; h: number; d: number }) => React.ReactNode;
}

const Hat: React.FC<{ look: Look }> = ({ look }) => {
  const { hat, head } = look;
  if (!hat) return null;
  const { rx, ry, rz } = head;
  const R = rx * 1.1;
  if (hat.kind === "helm") {
    return (
      <group position={[0, ry * 0.5, 0]}>
        <Part shape="dome" size={[R]} color={hat.color} outline={0.02} />
        <Part shape="cyl" size={[R * 1.22, R * 1.22, 0.05]} color={hat.color} position={[0, 0.0, 0.02]} outline={0.02} />
        <Part shape="box" size={[0.06, 0.1, R * 1.5]} color={hat.accent ?? hat.color} position={[0, R * 0.92, 0]} outline={0.012} />
      </group>
    );
  }
  if (hat.kind === "beanie") {
    return (
      <group position={[0, ry * 0.36, 0]}>
        <Part shape="dome" size={[R * 1.02]} color={hat.color} outline={0.02} meshScale={[1, 1.1, 1]} />
        <Part shape="cyl" size={[R * 1.04, R * 1.04, 0.1]} color={hat.accent ?? hat.color} position={[0, 0.02, 0]} outline={0.015} />
        <Part shape="sphere" size={[0.07, 0.07, 0.07]} color={hat.accent ?? hat.color} position={[0, R * 1.12, 0]} outline={0.012} />
      </group>
    );
  }
  return (
    <group position={[0, ry * 0.46, 0]}>
      <Part shape="dome" size={[R * 1.02]} color={hat.color} outline={0.02} meshScale={[1, 0.85, 1]} />
      <Part shape="box" size={[R * 1.5, 0.05, 0.3]} color={hat.accent ?? "#0F2540"} position={[0, 0.0, rz * 0.95]} outline={0.015} />
      <Part shape="cyl" size={[0.07, 0.07, 0.02]} color="#FFD23F" position={[0, 0.12, rz * 0.98 * 0.96]} rotation={[Math.PI / 2, 0, 0]} outline={0.008} />
    </group>
  );
};

const Body: React.FC<{ look: Look }> = ({ look }) => {
  const { shape, color, w, h, d } = look.body;
  if (shape === "tube") {
    return <Part shape="capsule" size={[w / 2, Math.max(0.01, h - w)]} color={color} position={[0, h / 2, 0]} meshScale={[1, 1, d / w]} outline={0.03} />;
  }
  if (shape === "pear") {
    return <Part shape="sphere" size={[w / 2, h / 2, d / 2]} color={color} position={[0, h / 2, 0]} outline={0.03} />;
  }
  return <Part shape="cyl" size={[w * 0.34, w * 0.52, h]} color={color} position={[0, h / 2, 0]} meshScale={[1, 1, d / w]} outline={0.03} seg={20} />;
};

const ArmChain: React.FC<{ s: 1 | -1; arm: Arm; look: Look; shoulderY: number }> = ({ s, arm, look, shoulderY }) => {
  const upper = look.armLen * 0.5;
  const lower = look.armLen * 0.5;
  const [fwd, spread, elbow, inward] = arm;
  return (
    <group position={[s * (look.body.w / 2 + 0.01), shoulderY, 0]} rotation={[-fwd, 0, s * spread]}>
      <Part shape="cyl" size={[0.028, 0.028, upper]} color={INK} position={[0, -upper / 2, 0]} outline={0} />
      <group position={[0, -upper, 0]} rotation={[-elbow, 0, -s * inward]}>
        <Part shape="cyl" size={[0.028, 0.028, lower]} color={INK} position={[0, -lower / 2, 0]} outline={0} />
        <Part shape="sphere" size={[0.075, 0.075, 0.075]} color={INK} position={[0, -lower, 0]} outline={0} />
      </group>
    </group>
  );
};

const LegChain: React.FC<{ s: 1 | -1; leg: Leg; look: Look }> = ({ s, leg, look }) => {
  const up = look.legLen * 0.5;
  const lo = look.legLen * 0.5;
  const r = look.legR ?? 0.035;
  const fl = look.footLen ?? 0.2;
  return (
    <group position={[s * look.body.w * 0.22, look.legLen, 0]} rotation={[-leg[0], 0, 0]}>
      <Part shape="cyl" size={[r, r, up]} color={INK} position={[0, -up / 2, 0]} outline={0} />
      <group position={[0, -up, 0]} rotation={[leg[1], 0, 0]}>
        <Part shape="cyl" size={[r, r, lo]} color={INK} position={[0, -lo / 2, 0]} outline={0} />
        <Part shape="sphere" size={[0.1, 0.05, fl * 0.6]} color={look.footColor ?? INK} position={[0, -lo + 0.02, fl * 0.3]} outline={0} />
      </group>
    </group>
  );
};

export interface StickmanProps {
  look: Look;
  pose?: Pose;
  face?: FaceState;
  position?: V3;
  rotY?: number;
  scale?: number;
  frame?: number;
  children?: React.ReactNode;
}

const DEFAULT_FACE: FaceState = { eyes: "dot", brows: "none", mouth: "smile" };

export const Stickman: React.FC<StickmanProps> = ({
  look,
  pose,
  face = DEFAULT_FACE,
  position = [0, 0, 0],
  rotY = 0,
  scale = 1,
  frame = 0,
  children,
}) => {
  const p = pose ?? idle(frame);
  const { head, body } = look;
  const shoulderY = body.h * 0.84;
  const headY = body.h + head.ry * 0.74;
  const rz = head.pill ? head.ry : head.rz;
  return (
    <group position={position} rotation={[0, rotY, 0]} scale={[scale, scale, scale]}>
      <group position={[0, p.bob, 0]}>
        <LegChain s={1} leg={p.rLeg} look={look} />
        <LegChain s={-1} leg={p.lLeg} look={look} />
        <group position={[0, look.legLen, 0]} rotation={[p.lean, p.twist, 0]}>
          <Body look={look} />
          {look.decor ? <group position={[0, body.h / 2, 0]}>{look.decor({ w: body.w, h: body.h, d: body.d })}</group> : null}
          <ArmChain s={1} arm={p.rArm} look={look} shoulderY={shoulderY} />
          <ArmChain s={-1} arm={p.lArm} look={look} shoulderY={shoulderY} />
          <group position={[0, headY, 0.02]} rotation={[p.head[0], p.head[1], p.head[2]]}>
            {head.pill ? (
              <Part shape="capsule" size={[head.ry, Math.max(0.01, 2 * (head.rx - head.ry))]} color={head.color} rotation={[0, 0, Math.PI / 2]} outline={0.03} />
            ) : (
              <Part shape="sphere" size={[head.rx, head.ry, head.rz]} color={head.color} outline={0.03} />
            )}
            <FaceDecals rx={head.rx} ry={head.ry} rz={rz} face={face} extras={look.extras} frame={frame} />
            <Hat look={look} />
          </group>
        </group>
      </group>
      {children}
    </group>
  );
};

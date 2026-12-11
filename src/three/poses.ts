// Pose karakter. Arm = [maju, buka ke samping, tekuk siku, tekuk siku ke dalam] (radian)
// Leg = [ayun pinggul (maju +), tekuk lutut]
export type Arm = [number, number, number, number];
export type Leg = [number, number];

export interface Pose {
  lArm: Arm;
  rArm: Arm;
  lLeg: Leg;
  rLeg: Leg;
  lean: number; // condong badan ke depan
  bob: number; // naik-turun badan
  twist: number; // putar badan
  head: [number, number, number]; // angguk, tengok, miring
}

export const basePose = (): Pose => ({
  lArm: [0, 0.14, 0.12, 0],
  rArm: [0, 0.14, 0.12, 0],
  lLeg: [0, 0],
  rLeg: [0, 0],
  lean: 0,
  bob: 0,
  twist: 0,
  head: [0, 0, 0],
});

const S = Math.sin;

export const idle = (f: number): Pose => {
  const p = basePose();
  p.bob = S(f * 0.12) * 0.012;
  p.lArm[0] = S(f * 0.1) * 0.05;
  p.rArm[0] = -S(f * 0.1) * 0.05;
  p.head = [S(f * 0.07) * 0.03, 0, 0];
  return p;
};

export const walk = (f: number, speed = 0.34): Pose => {
  const p = basePose();
  const a = S(f * speed);
  const b = S(f * speed + Math.PI);
  p.lLeg = [a * 0.65, Math.max(0, -a) * 0.9];
  p.rLeg = [b * 0.65, Math.max(0, -b) * 0.9];
  p.lArm = [-a * 0.55, 0.12, 0.25, 0];
  p.rArm = [-b * 0.55, 0.12, 0.25, 0];
  p.bob = Math.abs(a) * 0.05;
  p.lean = 0.06;
  return p;
};

export const handsOnHips = (f: number): Pose => {
  const p = idle(f);
  p.lArm = [0, 0.62, 0.05, 1.25];
  p.rArm = [0, 0.62, 0.05, 1.25];
  p.lLeg = [0, 0];
  p.rLeg = [0, 0];
  p.twist = S(f * 0.05) * 0.04;
  return p;
};

export const crossArms = (f: number): Pose => {
  const p = idle(f);
  p.lArm = [0.25, 0.05, 1.75, 1.35];
  p.rArm = [0.25, 0.05, 1.75, 1.35];
  return p;
};

export const raiseHand = (f: number): Pose => {
  const p = idle(f);
  p.rArm = [2.9, 0.18, 0.1 + S(f * 0.3) * 0.12, 0];
  p.head = [0, 0, 0.08];
  return p;
};

export const scratchHead = (f: number): Pose => {
  const p = idle(f);
  p.rArm = [2.55 + S(f * 0.7) * 0.12, 0.35, 2.25, 0.3];
  p.head = [0.04, 0, -0.12];
  return p;
};

export const shock = (f: number): Pose => {
  const p = basePose();
  const j = S(f * 1.7) * 0.07;
  p.lArm = [2.5 + j, 0.55, 0.25, 0];
  p.rArm = [2.5 - j, 0.55, 0.25, 0];
  p.bob = Math.abs(S(f * 0.9)) * 0.06;
  p.lean = -0.12;
  p.head = [-0.15, 0, S(f * 1.2) * 0.05];
  return p;
};

export const pointAt = (f: number, spread = 1.45): Pose => {
  const p = idle(f);
  p.rArm = [0.1, spread, 0.08, 0];
  p.lArm = [0, 0.16, 0.2, 0];
  return p;
};

export const coverHead = (f: number): Pose => {
  const p = basePose();
  p.lArm = [3.0, 0.35, 2.1, 0.75];
  p.rArm = [3.0, 0.35, 2.1, 0.75];
  p.lean = 0.12;
  p.bob = -0.03 + S(f * 1.5) * 0.015;
  p.head = [0.2, 0, 0];
  return p;
};

export const wipeSweat = (f: number): Pose => {
  const p = idle(f);
  p.rArm = [2.45, 0.3, 2.2 + S(f * 0.35) * 0.18, 0.2];
  p.head = [0.12, 0, 0.1];
  p.lean = 0.05;
  return p;
};

export const fan = (f: number): Pose => {
  const p = idle(f);
  p.rArm = [1.35, 0.2, 1.75 + S(f * 0.8) * 0.35, 0.25];
  p.head = [0.1, 0, 0];
  p.lean = 0.05;
  return p;
};

export const whistle = (f: number): Pose => {
  const p = idle(f);
  p.rArm = [2.2, 0.15, 2.3, 0.2];
  p.bob = S(f * 0.5) * 0.015;
  return p;
};

export const nod = (f: number): Pose => {
  const p = idle(f);
  p.head = [Math.max(0, S(f * 0.3)) * 0.3, 0, 0];
  return p;
};

export const proud = (f: number): Pose => {
  const p = handsOnHips(f);
  p.lean = -0.05;
  p.head = [-0.06, 0, 0];
  return p;
};

// Injak batu: kaki kanan terangkat lalu menapak pada frame ke "land".
export const stomp = (f: number, land = 16): Pose => {
  const p = idle(f);
  const up = f < land ? Math.sin((f / land) * (Math.PI / 2)) : Math.max(0, 1 - (f - land) / 5);
  p.rLeg = [1.0 * up, 1.1 * up];
  p.lean = 0.08 * up;
  p.rArm = [-0.4 * up, 0.14, 0.2, 0];
  return p;
};

export const worker = (f: number, phase = 0): Pose => {
  const p = basePose();
  const a = S(f * 0.3 + phase);
  p.lArm = [0.8 + a * 0.5, 0.1, 0.9, 0];
  p.rArm = [0.8 - a * 0.5, 0.1, 0.9, 0];
  p.lean = 0.28 + a * 0.06;
  p.bob = -0.04;
  p.lLeg = [0.25, 0.2];
  p.rLeg = [-0.2, 0.1];
  return p;
};

export const lerpPose = (a: Pose, b: Pose, t: number): Pose => {
  const m = (x: number, y: number) => x + (y - x) * t;
  const ma = (x: number[], y: number[]) => x.map((v, i) => m(v, y[i])) as any;
  return {
    lArm: ma(a.lArm, b.lArm),
    rArm: ma(a.rArm, b.rArm),
    lLeg: ma(a.lLeg, b.lLeg),
    rLeg: ma(a.rLeg, b.rLeg),
    lean: m(a.lean, b.lean),
    bob: m(a.bob, b.bob),
    twist: m(a.twist, b.twist),
    head: ma(a.head, b.head),
  };
};

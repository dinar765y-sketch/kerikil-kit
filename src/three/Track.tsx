import React, { useMemo } from "react";
import * as THREE from "three";
import { RAMP } from "./materials";
import { Instances, Inst } from "./Env";
import { mulberry32, V3 } from "./math";

export const GAUGE = 1.5;
export const BED_TOP = 0.45;
export const SLEEPER_H = 0.2;
export const SLEEPER_L = 2.7;
export const RAIL_H = 0.22;
export const SLEEPER_TOP = BED_TOP + 0.04 + SLEEPER_H; // 0.69
export const RAIL_TOP = SLEEPER_TOP + RAIL_H; // 0.91

const STONE_COLORS = ["#8E8E93", "#7F95AD", "#A6A9B0", "#6E7380", "#9AA7B8", "#B1B5BC"];

export interface TrackProps {
  z0?: number;
  z1?: number;
  gravel?: boolean; // hamparan kerikil
  bare?: boolean; // tanah polos tanpa kerikil
  slab?: boolean; // lantai beton (kereta cepat)
  gravelZ?: [number, number];
  density?: number; // batu per meter persegi
  sink?: number; // 0..1 bantalan amblas
  tilt?: number; // radian, rel miring
  bend?: number; // amplitudo rel melengkung (m)
  heat?: number; // 0..1 rel memanas (merah) dan memanjang
  railEnd?: number; // rel hanya terpasang sampai z ini (untuk adegan pemasangan)
  seed?: number;
  concrete?: boolean; // bantalan beton
  reveal?: number; // hanya tampilkan kerikil dengan z <= reveal (kerikil dituang bertahap)
}

export const Track: React.FC<TrackProps> = ({
  z0 = -70,
  z1 = 50,
  gravel = true,
  bare = false,
  slab = false,
  gravelZ = [-12, 12],
  density = 13,
  sink = 0,
  tilt = 0,
  bend = 0,
  heat = 0,
  railEnd,
  seed = 5,
  concrete = false,
  reveal,
}) => {
  const len = z1 - z0;
  const bedGeo = useMemo(() => {
    const sh = new THREE.Shape();
    sh.moveTo(-2.9, 0);
    sh.lineTo(2.9, 0);
    sh.lineTo(1.95, BED_TOP);
    sh.lineTo(-1.95, BED_TOP);
    sh.closePath();
    const g = new THREE.ExtrudeGeometry(sh, { depth: len, bevelEnabled: false });
    g.translate(0, 0, z0);
    return g;
  }, [z0, z1]);

  const stones = useMemo<Inst[]>(() => {
    if (!gravel || bare || slab) return [];
    const r = mulberry32(seed);
    const area = 4.6 * (gravelZ[1] - gravelZ[0]);
    const n = Math.min(2400, Math.round(area * density));
    const items: Inst[] = [];
    for (let i = 0; i < n; i++) {
      const x = (r() - 0.5) * 5.0;
      const slope = Math.max(0, Math.abs(x) - 1.95) / 0.95;
      const y = BED_TOP * (1 - Math.min(1, slope));
      const sz = 0.07 + r() * 0.1;
      items.push({
        p: [x, y + sz * 0.45, gravelZ[0] + r() * (gravelZ[1] - gravelZ[0])],
        r: [r() * 3, r() * 3, r() * 3],
        s: [sz * (0.9 + r() * 0.5), sz * (0.7 + r() * 0.4), sz * (0.9 + r() * 0.5)],
        c: STONE_COLORS[Math.floor(r() * STONE_COLORS.length)],
      });
    }
    return items;
  }, [gravel, bare, slab, seed, gravelZ[0], gravelZ[1], density]);

  const sleepers = useMemo<Inst[]>(() => {
    if (slab) return [];
    const items: Inst[] = [];
    const step = 0.72;
    const n = Math.floor(len / step);
    for (let i = 0; i < n; i++) {
      const z = z0 + i * step;
      const wob = Math.sin(i * 1.7) * 0.5 + 0.5;
      const dy = -sink * (0.28 + 0.14 * wob);
      items.push({
        p: [0, BED_TOP + 0.04 + SLEEPER_H / 2 + dy, z],
        r: [0, 0, tilt + (sink > 0 ? (wob - 0.5) * 0.05 * sink : 0)],
        s: [SLEEPER_L, SLEEPER_H, 0.3],
        c: concrete ? "#B9BBBF" : "#7A5A3A",
      });
    }
    return items;
  }, [z0, z1, sink, tilt, slab, concrete]);

  const rails = useMemo<Inst[]>(() => {
    const items: Inst[] = [];
    const segL = 1.2;
    const end = railEnd === undefined ? z1 : Math.min(z1, railEnd);
    const n = Math.max(0, Math.ceil((end - z0) / segL));
    const baseY = slab ? 0.5 + 0.22 + RAIL_H / 2 : SLEEPER_TOP + RAIL_H / 2;
    [-1, 1].forEach((s) => {
      for (let i = 0; i < n; i++) {
        const z = z0 + (i + 0.5) * segL;
        const wob = Math.sin(i * 1.3) * 0.5 + 0.5;
        const dy = slab ? 0 : -sink * (0.28 + 0.14 * wob);
        const dx = bend * Math.sin(z * 0.45) * (s > 0 ? 1 : 1);
        items.push({
          p: [s * (GAUGE / 2) + dx, baseY + dy + (tilt !== 0 ? s * -tilt * 0.75 : 0), z],
          r: [0, bend !== 0 ? Math.cos(z * 0.45) * bend * 0.45 : 0, tilt],
          s: [0.13, RAIL_H, segL * 1.04],
          c: heat > 0 ? mix("#5B7186", "#E24B4A", heat) : "#5B7186",
        });
      }
    });
    return items;
  }, [z0, z1, railEnd, sink, tilt, bend, heat, slab]);

  const railHeads = useMemo<Inst[]>(
    () =>
      rails.map((r) => ({
        p: [r.p[0], r.p[1] + RAIL_H / 2 + 0.015, r.p[2]] as V3,
        r: r.r,
        s: [0.2, 0.05, (r.s as V3)[2]] as V3,
        c: heat > 0 ? mix("#9DB1C4", "#FF7A5A", heat) : "#9DB1C4",
      })),
    [rails, heat],
  );

  return (
    <group>
      {slab ? (
        <group>
          <mesh position={[0, 0.25, (z0 + z1) / 2]} receiveShadow castShadow>
            <boxGeometry args={[3.6, 0.5, len]} />
            <meshToonMaterial color="#C9CBD0" gradientMap={RAMP} />
          </mesh>
          <mesh position={[0, 0.5 + 0.11, (z0 + z1) / 2]} receiveShadow>
            <boxGeometry args={[2.7, 0.22, len]} />
            <meshToonMaterial color="#B3B6BC" gradientMap={RAMP} />
          </mesh>
        </group>
      ) : (
        <mesh geometry={bedGeo} receiveShadow castShadow>
          <meshToonMaterial color={bare ? "#8A5A33" : "#8E8E93"} gradientMap={RAMP} />
        </mesh>
      )}
      <Instances items={sleepers} geo="box" outline={1.0} />
      <Instances items={rails} geo="box" />
      <Instances items={railHeads} geo="box" cast={false} />
      {stones.length ? <Instances items={reveal === undefined ? stones : stones.filter((s) => s.p[2] <= reveal)} geo="dodeca" outline={1.18} /> : null}
    </group>
  );
};

function mix(a: string, b: string, t: number) {
  const ca = new THREE.Color(a);
  const cb = new THREE.Color(b);
  return "#" + ca.lerp(cb, Math.min(1, Math.max(0, t))).getHexString();
}

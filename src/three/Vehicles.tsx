import React from "react";
import { Part } from "./Part";
import { GAUGE, RAIL_TOP } from "./Track";
import { C } from "../theme";
import type { V3 } from "./math";

const WHEEL_R = 0.6;
const WHEEL_Y = RAIL_TOP + WHEEL_R; // 1.51

const Wheel: React.FC<{ x: number; z: number; rot: number; r?: number }> = ({ x, z, rot, r = WHEEL_R }) => (
  <group position={[x, RAIL_TOP + r, z]} rotation={[rot, 0, 0]}>
    <Part shape="cyl" size={[r, r, 0.2]} color="#2B2F3A" rotation={[0, 0, Math.PI / 2]} outline={0.03} seg={20} />
    <Part shape="cyl" size={[r * 0.4, r * 0.4, 0.24]} color="#9DB1C4" rotation={[0, 0, Math.PI / 2]} outline={0.015} seg={14} />
    <Part shape="box" size={[0.26, 0.1, r * 1.5]} color={C.red} outline={0.01} cast={false} />
  </group>
);

// Lokomotif diesel boxy. Bagian depan (kabin) ada di +z. Jendela depan terbuka agar masinis terlihat.
export const Locomotive: React.FC<{ z: number; travel?: number; children?: React.ReactNode }> = ({ z, travel = z, children }) => {
  const rot = -travel / WHEEL_R;
  const wz = [-2.4, 0, 2.4];
  return (
    <group position={[0, 0, z]}>
      {wz.map((w) =>
        [-1, 1].map((s) => <Wheel key={`${w}${s}`} x={s * (GAUGE / 2)} z={w} rot={rot} />),
      )}
      <Part shape="box" size={[2.5, 0.5, 7.4]} color="#2B2F3A" position={[0, 1.78, 0]} outline={0.04} />
      <Part shape="box" size={[2.4, 1.6, 4.0]} color={C.orange} position={[0, 2.85, -1.6]} outline={0.05} />
      <Part shape="box" size={[2.42, 0.32, 4.02]} color={C.steel} position={[0, 2.35, -1.6]} outline={0.03} />
      <Part shape="box" size={[1.6, 0.35, 3.2]} color="#2B2F3A" position={[0, 3.8, -1.6]} outline={0.03} />
      {/* kabin */}
      <Part shape="box" size={[2.4, 0.2, 3.0]} color="#3A3F4B" position={[0, 2.1, 2.0]} outline={0.03} />
      <Part shape="box" size={[2.4, 2.2, 0.2]} color={C.orange} position={[0, 3.2, 0.5]} outline={0.04} />
      <Part shape="box" size={[0.2, 2.2, 3.0]} color={C.orange} position={[-1.1, 3.2, 2.0]} outline={0.04} />
      <Part shape="box" size={[0.2, 2.2, 3.0]} color={C.orange} position={[1.1, 3.2, 2.0]} outline={0.04} />
      <Part shape="box" size={[2.7, 0.25, 3.4]} color={C.steel} position={[0, 4.4, 2.0]} outline={0.04} />
      <Part shape="box" size={[2.4, 1.0, 0.26]} color={C.orange} position={[0, 2.7, 3.45]} outline={0.04} />
      <Part shape="box" size={[0.22, 1.3, 0.26]} color={C.orange} position={[-1.1, 3.85, 3.45]} outline={0.03} />
      <Part shape="box" size={[0.22, 1.3, 0.26]} color={C.orange} position={[1.1, 3.85, 3.45]} outline={0.03} />
      <Part shape="box" size={[2.56, 0.4, 0.3]} color={C.steel} position={[0, 1.95, 3.6]} outline={0.03} />
      <Part shape="sphere" size={[0.26, 0.26, 0.26]} color="#FFF3B0" position={[0, 4.78, 3.4]} emissive="#FFE680" emissiveIntensity={0.9} outline={0.02} />
      {/* jendela samping kabin */}
      <Part shape="box" size={[0.06, 0.8, 1.2]} color="#8FD0E8" position={[-1.22, 3.5, 2.1]} outline={0.01} cast={false} />
      <Part shape="box" size={[0.06, 0.8, 1.2]} color="#8FD0E8" position={[1.22, 3.5, 2.1]} outline={0.01} cast={false} />
      {children}
    </group>
  );
};

export const Carriage: React.FC<{ z: number; travel?: number }> = ({ z, travel = z }) => {
  const rot = -travel / WHEEL_R;
  return (
    <group position={[0, 0, z]}>
      {[-2.6, 2.6].map((w) => [-1, 1].map((s) => <Wheel key={`${w}${s}`} x={s * (GAUGE / 2)} z={w} rot={rot} r={0.5} />))}
      <Part shape="box" size={[2.5, 0.4, 8.4]} color="#2B2F3A" position={[0, 1.7, 0]} outline={0.04} />
      <Part shape="box" size={[2.5, 2.2, 8.2]} color={C.steel} position={[0, 3.0, 0]} outline={0.05} />
      <Part shape="box" size={[2.52, 0.8, 7.2]} color="#CFE8F4" position={[0, 3.3, 0]} outline={0.01} cast={false} />
      <Part shape="box" size={[2.54, 0.3, 8.22]} color={C.orange} position={[0, 2.3, 0]} outline={0.02} />
    </group>
  );
};

// Kereta super cepat putih berhidung bulat. z = titik tengah rangkaian. Menghadap +z.
export const HighSpeedTrain: React.FC<{ z: number; length?: number }> = ({ z, length = 18 }) => {
  const h = length / 2;
  return (
    <group position={[0, 0, z]}>
      <Part shape="box" size={[2.5, 2.4, length]} color="#F4F7FA" position={[0, 2.5, 0]} outline={0.05} />
      <Part shape="sphere" size={[1.25, 1.2, 3.4]} color="#F4F7FA" position={[0, 2.5, h]} outline={0.05} />
      <Part shape="box" size={[2.54, 0.38, length]} color={C.steel} position={[0, 2.05, 0]} outline={0.02} />
      <Part shape="box" size={[2.54, 0.65, length - 1]} color="#2B3D52" position={[0, 3.05, -0.5]} outline={0.01} cast={false} />
      <Part shape="box" size={[2.2, 0.5, length]} color="#5B6676" position={[0, 1.4, 0]} outline={0.03} />
      <Part shape="sphere" size={[0.5, 0.3, 0.5]} color="#2B3D52" position={[0, 2.95, h + 2.1]} outline={0.01} cast={false} />
    </group>
  );
};

export const DumpTruck: React.FC<{ position?: V3; bed?: number; rotY?: number }> = ({ position = [0, 0, 0], bed = 0, rotY = 0 }) => (
  <group position={position} rotation={[0, rotY, 0]}>
    <Part shape="box" size={[2.3, 0.5, 6.2]} color="#2B2F3A" position={[0, 1.0, 0]} outline={0.04} />
    <Part shape="box" size={[2.3, 1.9, 1.9]} color="#E8A21C" position={[0, 2.15, 2.1]} outline={0.05} />
    <Part shape="box" size={[2.34, 0.75, 0.08]} color="#8FD0E8" position={[0, 2.7, 3.07]} outline={0.01} cast={false} />
    {[-1.9, 0.4, 2.2].map((z) =>
      [-1, 1].map((s) => (
        <Part key={`${z}${s}`} shape="cyl" size={[0.65, 0.65, 0.35]} color="#1B1B1B" position={[s * 1.1, 0.65, z]} rotation={[0, 0, Math.PI / 2]} outline={0.03} seg={18} />
      )),
    )}
    <group position={[0, 1.3, -2.8]} rotation={[-bed, 0, 0]}>
      <Part shape="box" size={[2.3, 0.2, 4.4]} color="#C98A12" position={[0, 0.1, 2.2]} outline={0.04} />
      <Part shape="box" size={[0.2, 1.3, 4.4]} color="#E8A21C" position={[-1.05, 0.75, 2.2]} outline={0.04} />
      <Part shape="box" size={[0.2, 1.3, 4.4]} color="#E8A21C" position={[1.05, 0.75, 2.2]} outline={0.04} />
      <Part shape="box" size={[2.3, 1.3, 0.2]} color="#E8A21C" position={[0, 0.75, 4.35]} outline={0.04} />
    </group>
  </group>
);

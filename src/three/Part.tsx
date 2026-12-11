import React from "react";
import * as THREE from "three";
import { RAMP, INK } from "./materials";
import type { V3 } from "./math";

export type PartShape = "box" | "sphere" | "capsule" | "cyl" | "cone" | "dome";

export interface PartProps {
  shape: PartShape;
  // box: [w,h,d] · sphere: [rx,ry,rz] · capsule: [radius,length] · cyl: [rTop,rBottom,h]
  // cone: [radius,h] · dome: [radius]
  size: number[];
  color: string;
  position?: V3;
  rotation?: V3;
  meshScale?: V3;
  outline?: number; // tebal kontur (satuan dunia), 0 = tanpa kontur
  cast?: boolean;
  receive?: boolean;
  seg?: number;
  emissive?: string;
  emissiveIntensity?: number;
  opacity?: number;
  basic?: boolean; // material tanpa shading (untuk dekal)
  children?: React.ReactNode;
}

const Geo: React.FC<{ shape: PartShape; size: number[]; seg: number; g: number }> = ({ shape, size, seg, g }) => {
  switch (shape) {
    case "box":
      return <boxGeometry args={[size[0] + 2 * g, size[1] + 2 * g, size[2] + 2 * g]} />;
    case "sphere":
      return <sphereGeometry args={[1, 28, 20]} />;
    case "capsule":
      return <capsuleGeometry args={[size[0] + g, size[1], 6, 20]} />;
    case "cyl":
      return <cylinderGeometry args={[size[0] + g, size[1] + g, size[2] + 2 * g, seg]} />;
    case "cone":
      return <coneGeometry args={[size[0] + g, size[1] + 2 * g, seg]} />;
    case "dome":
      return <sphereGeometry args={[size[0] + g, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />;
  }
};

export const Part: React.FC<PartProps> = ({
  shape,
  size,
  color,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  meshScale = [1, 1, 1],
  outline = 0.025,
  cast = true,
  receive = true,
  seg = 24,
  emissive,
  emissiveIntensity = 1,
  opacity = 1,
  basic = false,
  children,
}) => {
  const t = outline;
  let mainScale: V3 = meshScale;
  let outScale: V3 = meshScale;
  if (shape === "sphere") {
    mainScale = [size[0] * meshScale[0], size[1] * meshScale[1], size[2] * meshScale[2]];
    outScale = [(size[0] + t) * meshScale[0], (size[1] + t) * meshScale[1], (size[2] + t) * meshScale[2]];
  }
  return (
    <group position={position} rotation={rotation}>
      <mesh scale={mainScale} castShadow={cast} receiveShadow={receive}>
        <Geo shape={shape} size={size} seg={seg} g={0} />
        {basic ? (
          <meshBasicMaterial color={color} transparent={opacity < 1} opacity={opacity} />
        ) : (
          <meshToonMaterial
            color={color}
            gradientMap={RAMP}
            emissive={emissive ?? "#000000"}
            emissiveIntensity={emissiveIntensity}
            transparent={opacity < 1}
            opacity={opacity}
          />
        )}
      </mesh>
      {t > 0 ? (
        <mesh scale={outScale}>
          <Geo shape={shape} size={size} seg={seg} g={t} />
          <meshBasicMaterial color={INK} side={THREE.BackSide} />
        </mesh>
      ) : null}
      {children}
    </group>
  );
};

// Bidang datar polos (dekal wajah, label, bayangan palsu).
export const Flat: React.FC<{
  position?: V3;
  rotation?: V3;
  scale?: V3;
  color: string;
  shape?: "circle" | "plane";
  args?: number[];
  opacity?: number;
}> = ({ position = [0, 0, 0], rotation = [0, 0, 0], scale = [1, 1, 1], color, shape = "circle", args = [1, 20], opacity = 1 }) => (
  <mesh position={position} rotation={rotation} scale={scale}>
    {shape === "circle" ? <circleGeometry args={args as any} /> : <planeGeometry args={args as any} />}
    <meshBasicMaterial color={color} transparent={opacity < 1} opacity={opacity} />
  </mesh>
);

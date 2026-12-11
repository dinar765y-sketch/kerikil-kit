import React, { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Part } from "./Part";
import { RAMP } from "./materials";
import { MOODS, MoodName, C } from "../theme";
import { mulberry32, V3 } from "./math";

// ---------------- Langit gradien + matahari + awan ----------------
const Sky: React.FC<{ top: string; bottom: string }> = ({ top, bottom }) => {
  const geo = useMemo(() => {
    const g = new THREE.SphereGeometry(420, 24, 16);
    const pos = g.attributes.position;
    const a = new THREE.Color(top);
    const b = new THREE.Color(bottom);
    const col: number[] = [];
    const tmp = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i) / 420;
      const t = Math.min(1, Math.max(0, (y + 0.05) / 0.75));
      tmp.copy(b).lerp(a, t);
      col.push(tmp.r, tmp.g, tmp.b);
    }
    g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    return g;
  }, [top, bottom]);
  return (
    <mesh geometry={geo}>
      <meshBasicMaterial vertexColors side={THREE.BackSide} fog={false} depthWrite={false} />
    </mesh>
  );
};

const Clouds: React.FC<{ color: string; seed?: number }> = ({ color, seed = 7 }) => {
  const clouds = useMemo(() => {
    const r = mulberry32(seed);
    return Array.from({ length: 9 }, () => ({
      p: [(r() - 0.5) * 260, 38 + r() * 30, -60 - r() * 130] as V3,
      s: 6 + r() * 8,
    }));
  }, [seed]);
  return (
    <group>
      {clouds.map((c, i) => (
        <group key={i} position={c.p}>
          <mesh scale={[c.s * 1.6, c.s * 0.55, c.s * 0.7]}>
            <sphereGeometry args={[1, 14, 10]} />
            <meshBasicMaterial color={color} fog={false} />
          </mesh>
          <mesh position={[c.s * 0.9, c.s * 0.1, 0]} scale={[c.s, c.s * 0.5, c.s * 0.6]}>
            <sphereGeometry args={[1, 14, 10]} />
            <meshBasicMaterial color={color} fog={false} />
          </mesh>
          <mesh position={[-c.s * 0.9, 0, 0]} scale={[c.s * 0.9, c.s * 0.42, c.s * 0.55]}>
            <sphereGeometry args={[1, 14, 10]} />
            <meshBasicMaterial color={color} fog={false} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

// ---------------- Instanced helper ----------------
export interface Inst {
  p: V3;
  r?: V3;
  s: V3 | number;
  c?: string;
}

export const Instances: React.FC<{
  items: Inst[];
  geo: "box" | "dodeca" | "cone" | "sphere" | "cyl";
  color?: string;
  toon?: boolean;
  outline?: number; // pembesaran kontur (1.0 = tanpa kontur)
  cast?: boolean;
  receive?: boolean;
  opacity?: number;
}> = ({ items, geo, color = "#FFFFFF", toon = true, outline = 1, cast = true, receive = true, opacity = 1 }) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  const refO = useRef<THREE.InstancedMesh>(null);
  const n = Math.max(1, items.length);
  useLayoutEffect(() => {
    const d = new THREE.Object3D();
    const tmp = new THREE.Color();
    const apply = (m: THREE.InstancedMesh | null, k: number, colors: boolean) => {
      if (!m) return;
      items.forEach((it, i) => {
        d.position.set(it.p[0], it.p[1], it.p[2]);
        d.rotation.set(it.r?.[0] ?? 0, it.r?.[1] ?? 0, it.r?.[2] ?? 0);
        const s = typeof it.s === "number" ? [it.s, it.s, it.s] : it.s;
        d.scale.set(s[0] * k, s[1] * k, s[2] * k);
        d.updateMatrix();
        m.setMatrixAt(i, d.matrix);
        if (colors) {
          tmp.set(it.c ?? "#FFFFFF");
          m.setColorAt(i, tmp);
        }
      });
      m.count = items.length;
      m.instanceMatrix.needsUpdate = true;
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
    };
    apply(ref.current, 1, true);
    apply(refO.current, outline, false);
  });
  const geoNode = () => {
    switch (geo) {
      case "box":
        return <boxGeometry args={[1, 1, 1]} />;
      case "dodeca":
        return <dodecahedronGeometry args={[1, 0]} />;
      case "cone":
        return <coneGeometry args={[1, 1, 8]} />;
      case "sphere":
        return <sphereGeometry args={[1, 10, 8]} />;
      case "cyl":
        return <cylinderGeometry args={[1, 1, 1, 10]} />;
    }
  };
  return (
    <group>
      <instancedMesh ref={ref} args={[undefined as any, undefined as any, n]} castShadow={cast} receiveShadow={receive} frustumCulled={false}>
        {geoNode()}
        {toon ? (
          <meshToonMaterial color={color} gradientMap={RAMP} transparent={opacity < 1} opacity={opacity} />
        ) : (
          <meshBasicMaterial color={color} transparent={opacity < 1} opacity={opacity} />
        )}
      </instancedMesh>
      {outline > 1 ? (
        <instancedMesh ref={refO} args={[undefined as any, undefined as any, n]} frustumCulled={false}>
          {geoNode()}
          <meshBasicMaterial color="#111111" side={THREE.BackSide} />
        </instancedMesh>
      ) : null}
    </group>
  );
};

// ---------------- Pencahayaan ----------------
export const Lights: React.FC<{ mood: MoodName; flash?: number; focus?: V3 }> = ({ mood, flash = 0, focus = [0, 0, 0] }) => {
  const m = MOODS[mood];
  const sp: V3 = [m.sunPos[0] + focus[0], m.sunPos[1] + focus[1], m.sunPos[2] + focus[2]];
  const ref = useRef<any>(null);
  useLayoutEffect(() => {
    const l = ref.current;
    if (!l) return;
    const c = l.shadow.camera;
    c.left = -40;
    c.right = 40;
    c.top = 40;
    c.bottom = -40;
    c.near = 1;
    c.far = 140;
    c.updateProjectionMatrix();
    l.target.position.set(focus[0], focus[1], focus[2]);
    l.target.updateMatrixWorld();
  });
  return (
    <group>
      <ambientLight color={m.ambient} intensity={m.ambientI + flash * 2.2} />
      <directionalLight
        ref={ref}
        color={m.sun}
        intensity={m.sunI + flash * 2}
        position={sp}
        castShadow
        shadow-mapSize-width={4096}
        shadow-mapSize-height={4096}
        shadow-bias={-0.0004}
      />
      <fog attach="fog" args={[m.fog, m.fogNear, m.fogFar]} />
    </group>
  );
};

// ---------------- Pohon kelapa ----------------
const Palm: React.FC<{ position: V3; h?: number; lean?: number; rot?: number }> = ({ position, h = 9, lean = 0.12, rot = 0 }) => (
  <group position={position} rotation={[0, rot, 0]}>
    <group rotation={[0, 0, lean]}>
      <Part shape="cyl" size={[0.22, 0.34, h]} color="#8C6A43" position={[0, h / 2, 0]} outline={0.04} seg={10} />
      <group position={[0, h, 0]}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <group key={i} rotation={[0, (i * Math.PI * 2) / 6, 0]}>
            <Part
              shape="sphere"
              size={[0.35, 0.06, 2.1]}
              color={i % 2 ? "#4E8A3A" : "#5E9C45"}
              position={[0, -0.1, 1.9]}
              rotation={[0.45, 0, 0]}
              outline={0.04}
            />
          </group>
        ))}
        <Part shape="sphere" size={[0.28, 0.28, 0.28]} color="#6B4A2B" position={[0.2, -0.3, 0.1]} outline={0.03} />
      </group>
    </group>
  </group>
);

const Station: React.FC<{ position: V3; rotY?: number }> = ({ position, rotY = 0 }) => (
  <group position={position} rotation={[0, rotY, 0]}>
    <Part shape="box" size={[9, 3.2, 4.4]} color="#F2E3C2" position={[0, 1.6 + 0.9, 0]} outline={0.04} />
    <Part shape="box" size={[10.4, 0.3, 5.6]} color="#C9502E" position={[0, 5.0, 0]} outline={0.04} />
    <Part shape="box" size={[9.6, 0.25, 4.8]} color="#E0653D" position={[0, 5.3, 0]} rotation={[0, 0, 0]} outline={0.04} />
    <Part shape="box" size={[2.2, 2.4, 0.2]} color="#7A4F2B" position={[0, 1.2 + 0.9, 2.25]} outline={0.03} />
    <Part shape="box" size={[1.3, 0.9, 0.2]} color="#8FD0E8" position={[-3, 2.2 + 0.9, 2.25]} outline={0.03} />
    <Part shape="box" size={[1.3, 0.9, 0.2]} color="#8FD0E8" position={[3, 2.2 + 0.9, 2.25]} outline={0.03} />
    <Part shape="box" size={[4.2, 0.9, 0.15]} color={C.steel} position={[0, 4.0, 2.3]} outline={0.03} />
    <Part shape="box" size={[10, 0.3, 3]} color="#B8B8B8" position={[0, 0.15, 3.8]} outline={0.03} />
  </group>
);

// ---------------- Sawah + latar ----------------
export const World: React.FC<{ mood: MoodName; seed?: number; trackHalf?: number; flash?: number; focus?: V3; noStation?: boolean }> = ({
  mood,
  seed = 11,
  trackHalf = 3.6,
  flash = 0,
  focus = [0, 0, 0],
  noStation = false,
}) => {
  const m = MOODS[mood];
  const data = useMemo(() => {
    const r = mulberry32(seed);
    const patches: Inst[] = [];
    const tufts: Inst[] = [];
    const CELL = 12;
    for (let gx = -8; gx <= 8; gx++) {
      for (let gz = -12; gz <= 6; gz++) {
        const cx = gx * CELL;
        const cz = gz * CELL;
        if (Math.abs(cx) < trackHalf + 6.5) continue;
        const col = m.paddy[Math.floor(r() * m.paddy.length)];
        const water = r() < 0.12;
        patches.push({ p: [cx, 0.06, cz], s: [CELL - 1.4, 0.12, CELL - 1.4], c: water ? "#7EC4D8" : col });
        if (!water && Math.abs(cx) < 46 && Math.abs(cz) < 56) {
          for (let k = 0; k < 14; k++) {
            tufts.push({
              p: [cx + (r() - 0.5) * (CELL - 2.4), 0.36, cz + (r() - 0.5) * (CELL - 2.4)],
              r: [0, r() * 3, 0],
              s: [0.16, 0.55, 0.16],
              c: col,
            });
          }
        }
      }
    }
    const hills: { p: V3; s: V3; c: string }[] = [];
    for (let i = 0; i < 7; i++) {
      hills.push({ p: [-170 + i * 58 + r() * 20, 0, -230 - r() * 30], s: [52 + r() * 30, 20 + r() * 22, 40], c: i % 2 ? "#6E9C86" : "#5F8F78" });
    }
    return { patches, tufts, hills };
  }, [seed, mood, trackHalf]);

  return (
    <group>
      <Sky top={m.skyTop} bottom={m.skyBottom} />
      <Clouds color={mood === "storm" ? "#5B6676" : mood === "sunset" ? "#FFE6C4" : "#FFFFFF"} />
      {m.discColor ? (
        <mesh position={m.discPos}>
          <sphereGeometry args={[11, 20, 14]} />
          <meshBasicMaterial color={m.discColor} fog={false} />
        </mesh>
      ) : null}
      <Lights mood={mood} flash={flash} focus={focus} />
      {/* tanah / pematang */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -40]} receiveShadow>
        <planeGeometry args={[520, 520]} />
        <meshToonMaterial color={m.bund} gradientMap={RAMP} />
      </mesh>
      <Instances items={data.patches} geo="box" cast={false} />
      <Instances items={data.tufts} geo="cone" cast={false} />
      {data.hills.map((h, i) => (
        <mesh key={i} position={h.p} scale={h.s}>
          <sphereGeometry args={[1, 18, 10]} />
          <meshToonMaterial color={h.c} gradientMap={RAMP} />
        </mesh>
      ))}
      <Palm position={[-14, 0, -6]} h={9} lean={0.1} rot={0.4} />
      <Palm position={[16, 0, -22]} h={10} lean={-0.12} rot={1.2} />
      <Palm position={[-20, 0, -34]} h={8.5} lean={0.14} rot={2.2} />
      <Palm position={[22, 0, 8]} h={9.5} lean={-0.08} rot={0.8} />
      <Palm position={[-26, 0, 12]} h={10} lean={0.1} rot={3.0} />
      {noStation ? null : <Station position={[-18, 0, -48]} rotY={0.2} />}
    </group>
  );
};

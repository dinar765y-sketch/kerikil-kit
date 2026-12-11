import * as THREE from "three";

// Gradien toon 4 tingkat: memberi kesan cel-shading seperti video acuan.
export const RAMP = (() => {
  const data = new Uint8Array([120, 170, 220, 255]);
  const tex = new THREE.DataTexture(data, data.length, 1, THREE.RedFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
})();

export const INK = "#111111";

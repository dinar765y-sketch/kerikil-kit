import React, { useLayoutEffect } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import type { Cam } from "./math";

// Pengaturan renderer: tanpa tone mapping (warna toon tetap jujur), bayangan lembut.
export const RendererSetup: React.FC = () => {
  const gl = useThree((s: any) => s.gl);
  useLayoutEffect(() => {
    gl.toneMapping = THREE.NoToneMapping;
    gl.shadowMap.enabled = true;
    gl.shadowMap.type = THREE.PCFSoftShadowMap;
  }, [gl]);
  return null;
};

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _qr = new THREE.Quaternion();
const _up = new THREE.Vector3(0, 1, 0);
const _z = new THREE.Vector3(0, 0, 1);

// Kamera deklaratif: posisi, target, fov, dan roll (dutch angle) dihitung dari frame.
export const CameraRig: React.FC<{ cam: Cam }> = ({ cam }) => {
  const camera = useThree((s: any) => s.camera);
  const invalidate = useThree((s: any) => s.invalidate);
  useLayoutEffect(() => {
    camera.position.set(cam.p[0], cam.p[1], cam.p[2]);
    _m.lookAt(
      new THREE.Vector3(cam.p[0], cam.p[1], cam.p[2]),
      new THREE.Vector3(cam.l[0], cam.l[1], cam.l[2]),
      _up,
    );
    _q.setFromRotationMatrix(_m);
    _qr.setFromAxisAngle(_z, cam.roll);
    _q.multiply(_qr);
    camera.quaternion.copy(_q);
    camera.fov = cam.fov;
    camera.near = 0.1;
    camera.far = 600;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld(true);
    invalidate();
  });
  return null;
};

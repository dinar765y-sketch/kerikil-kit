import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { RendererSetup } from "./three/Rig";
import { SHOTS } from "./shots";
import { Captions } from "./ui/Captions";
import { Transition } from "./ui/Transition";
import { AUDIO, FPS, SHOW_SAFE_ZONES } from "./config";

// Kamera sengaja tidak dikirim lewat prop: CameraRig mengatur kamera tiap frame.
const GL = { antialias: true };

export const RelKerikil: React.FC = () => {
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: "#111111" }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        flat
        gl={GL}
      >
        <RendererSetup />
        {SHOTS.map((s) => (
          <Sequence key={s.id} from={s.from} durationInFrames={s.n} layout="none">
            <s.Scene n={s.n} />
          </Sequence>
        ))}
      </ThreeCanvas>

      {SHOTS.map((s) =>
        s.Overlay ? (
          <Sequence key={`o${s.id}`} from={s.from} durationInFrames={s.n}>
            <s.Overlay n={s.n} />
          </Sequence>
        ) : null,
      )}

      {SHOTS.map((s) =>
        s.tr ? (
          <Sequence key={`t${s.id}`} from={s.from} durationInFrames={s.tr.frames}>
            <Transition spec={s.tr} />
          </Sequence>
        ) : null,
      )}

      <Captions />

      {AUDIO.voiceover ? <Audio src={staticFile(AUDIO.voiceover)} /> : null}
      {AUDIO.music ? <Audio src={staticFile(AUDIO.music)} volume={AUDIO.musicVolume} /> : null}
      {AUDIO.sfx.map((x, i) => (
        <Sequence key={`s${i}`} from={Math.round(x.at * FPS)}>
          <Audio src={staticFile(x.src)} volume={x.volume ?? 1} />
        </Sequence>
      ))}

      {SHOW_SAFE_ZONES ? (
        <AbsoluteFill style={{ pointerEvents: "none" }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: "14%", borderTop: "3px dashed rgba(255,0,0,0.8)" }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: "82%", borderTop: "3px dashed rgba(255,0,0,0.8)" }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: "67%", borderTop: "3px dashed rgba(0,160,255,0.8)" }} />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

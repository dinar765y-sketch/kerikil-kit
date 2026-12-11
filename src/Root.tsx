import React from "react";
import { Composition } from "remotion";
import { RelKerikil } from "./Video";
import { TOTAL_FRAMES } from "./shots";
import { FPS, HEIGHT, WIDTH } from "./config";

export const RemotionRoot: React.FC = () => (
  <Composition id="RelKerikil" component={RelKerikil} durationInFrames={TOTAL_FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />
);

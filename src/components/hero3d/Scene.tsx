"use client";

import CameraRig from "./CameraRig";
import Lights from "./Lights";
import ParticleEngine from "./particles/ParticleEngine";

export default function Scene() {
  return (
    <>
      <Lights />

      <CameraRig>
        <ParticleEngine />
      </CameraRig>
    </>
  );
}
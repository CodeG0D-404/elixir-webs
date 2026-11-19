"use client";

import { Canvas } from "@react-three/fiber";
import Scene from "./Scene";

export default function HeroCanvas() {
  return (
    <Canvas
      className="h-full w-full"
      dpr={[1, 2]}
      camera={{
        position: [0, 0, 7],
        fov: 35,
      }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
    >
      <Scene />
    </Canvas>
  );
}
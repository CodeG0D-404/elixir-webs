"use client";

import { useFrame } from "@react-three/fiber";
import { useThree } from "@react-three/fiber";
import { ReactNode } from "react";
import * as THREE from "three";

export default function CameraRig({
  children,
}: {
  children: ReactNode;
}) {
  const { camera, mouse } = useThree();

  useFrame(() => {
    camera.position.x = THREE.MathUtils.lerp(
      camera.position.x,
      mouse.x * 0.35,
      0.05
    );

    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      mouse.y * 0.25,
      0.05
    );

    camera.lookAt(0, 0, 0);
  });

  return <>{children}</>;
}
"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

// Sleek atmospheric particle constellation for luxury background
function ConstellationField({ count = 750 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);

  const [positions, colors, speeds] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const spd = new Float32Array(count * 3);

    const rubyColor = new THREE.Color("#9B111E");
    const whiteColor = new THREE.Color("#ffffff");
    const dimColor = new THREE.Color("#444455");

    for (let i = 0; i < count; i++) {
      // Spread across wide 3D viewport space
      pos[i * 3] = (Math.random() - 0.5) * 16.0;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12.0;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8.0;

      // 15% Ruby Red accents, 45% crisp white, 40% subtle dim grey
      const rand = Math.random();
      let particleColor = whiteColor;
      if (rand < 0.15) {
        particleColor = rubyColor;
      } else if (rand > 0.6) {
        particleColor = dimColor;
      }

      col[i * 3] = particleColor.r;
      col[i * 3 + 1] = particleColor.g;
      col[i * 3 + 2] = particleColor.b;

      // Subtle slow drifting velocity
      spd[i * 3] = (Math.random() - 0.5) * 0.003;
      spd[i * 3 + 1] = (Math.random() - 0.5) * 0.003;
      spd[i * 3 + 2] = (Math.random() - 0.5) * 0.003;
    }
    return [pos, col, spd];
  }, [count]);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return geo;
  }, [positions, colors]);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const geo = ref.current.geometry;
    const attr = geo.attributes.position as THREE.BufferAttribute;
    const time = clock.getElapsedTime();

    for (let i = 0; i < count; i++) {
      let x = attr.getX(i) + speeds[i * 3];
      let y = attr.getY(i) + speeds[i * 3 + 1] + Math.sin(time * 0.3 + i) * 0.0004;
      let z = attr.getZ(i) + speeds[i * 3 + 2];

      if (Math.abs(x) > 9.0) x = -Math.sign(x) * 9.0;
      if (Math.abs(y) > 7.0) y = -Math.sign(y) * 7.0;
      if (Math.abs(z) > 5.0) z = -Math.sign(z) * 5.0;

      attr.setXYZ(i, x, y, z);
    }
    attr.needsUpdate = true;
    ref.current.rotation.y = time * 0.015;
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={0.025}
        vertexColors
        transparent
        opacity={0.45}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function ParticleEngine() {
  return (
    <group>
      <ConstellationField count={750} />
    </group>
  );
}
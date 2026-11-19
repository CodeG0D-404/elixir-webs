import * as THREE from "three";
import { generateSphere } from "./utils/generateSphere";

export function createParticleGeometry(count: number) {
  const geometry = new THREE.BufferGeometry();

  // Current particle positions
  const positions = generateSphere(count, 3);

  // Target positions (temporary smaller sphere)
const targets = new Float32Array(count * 3);

for (let i = 0; i < count; i++) {
  targets[i * 3] = 0;
  targets[i * 3 + 1] = 0;
  targets[i * 3 + 2] = 0;
}

  const scales = new Float32Array(count);
  const randomness = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    scales[i] = Math.random();

    randomness[i * 3] = Math.random() * 2 - 1;
    randomness[i * 3 + 1] = Math.random() * 2 - 1;
    randomness[i * 3 + 2] = Math.random() * 2 - 1;
  }

  geometry.setAttribute(
    "position",
    new THREE.BufferAttribute(positions, 3)
  );

  geometry.setAttribute(
    "aTarget",
    new THREE.BufferAttribute(targets, 3)
  );

  geometry.setAttribute(
    "aScale",
    new THREE.BufferAttribute(scales, 1)
  );

  geometry.setAttribute(
    "aRandom",
    new THREE.BufferAttribute(randomness, 3)
  );

  return geometry;
}
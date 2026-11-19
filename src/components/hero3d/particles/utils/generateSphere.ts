export function generateSphere(count: number, radius = 2.5) {
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    const r = radius * Math.cbrt(Math.random());

    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);

    positions[i * 3 + 1] =
      r * Math.sin(phi) * Math.sin(theta);

    positions[i * 3 + 2] =
      r * Math.cos(phi);
  }

  return positions;
}
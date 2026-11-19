"use client";

export default function Lights() {
  return (
    <>
      {/* Base light */}
      <ambientLight intensity={0.15} />

      {/* Main white key light */}
      <directionalLight
        position={[4, 5, 6]}
        intensity={2}
        color="#ffffff"
      />

      {/* Ruby glow from below */}
      <pointLight
        position={[0, -3, 2]}
        intensity={14}
        color="#b91c1c"
      />

      {/* Cool fill light */}
      <pointLight
        position={[-4, 3, -2]}
        intensity={1}
        color="#60a5fa"
      />
    </>
  );
}
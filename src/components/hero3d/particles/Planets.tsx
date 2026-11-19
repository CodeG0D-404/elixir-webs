"use client";

import { useRef, useMemo, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Html } from "@react-three/drei";

// Define planet specifications
interface PlanetConfig {
  name: string;
  id: string;
  radius: number;
  speed: number;
  tiltX: number;
  tiltZ: number;
  color: string;
  labelColor: string;
  size: number;
}

// Orbit radii adjusted: Websites (1.8), Automation (2.2), SaaS (2.6), Dashboard (3.0)
// This tightly wraps the elegant logo nucleus (3.3 size) and fits perfectly on screen.
const PLANETS: PlanetConfig[] = [
  {
    name: "Websites",
    id: "websites",
    radius: 1.8,
    speed: 0.7,
    tiltX: 0.25,
    tiltZ: 0.15,
    color: "#ffffff",
    labelColor: "text-white border-white/20",
    size: 0.038,
  },
  {
    name: "Automation",
    id: "automation",
    radius: 2.2,
    speed: 0.45,
    tiltX: -0.2,
    tiltZ: 0.3,
    color: "#9B111E", // Ruby Red
    labelColor: "text-ruby-red border-ruby-red/30",
    size: 0.046,
  },
  {
    name: "SaaS",
    id: "saas",
    radius: 2.6,
    speed: 0.32,
    tiltX: 0.35,
    tiltZ: -0.25,
    color: "#ffffff",
    labelColor: "text-white border-white/20",
    size: 0.052,
  },
  {
    name: "Dashboard",
    id: "dashboard",
    radius: 3.0,
    speed: 0.22,
    tiltX: -0.3,
    tiltZ: -0.35,
    color: "#9B111E", // Ruby Red
    labelColor: "text-ruby-red border-ruby-red/30",
    size: 0.058,
  },
];

// Helper to compute a planet's tilted position at a given time
function getPlanetPosition(
  t: number,
  radius: number,
  speed: number,
  tiltX: number,
  tiltZ: number
): THREE.Vector3 {
  const angle = t * speed;
  const pos = new THREE.Vector3(
    Math.cos(angle) * radius,
    0,
    Math.sin(angle) * radius
  );
  
  // Apply axial tilts
  pos.applyAxisAngle(new THREE.Vector3(1, 0, 0), tiltX);
  pos.applyAxisAngle(new THREE.Vector3(0, 0, 1), tiltZ);
  return pos;
}

// 1. Orbit Ring Component
function OrbitRing({
  radius,
  tiltX,
  tiltZ,
  opacity,
}: {
  radius: number;
  tiltX: number;
  tiltZ: number;
  opacity: number;
}) {
  const points = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const segments = 120;
    for (let i = 0; i <= segments; i++) {
      const angle = (i / segments) * Math.PI * 2;
      const pos = new THREE.Vector3(
        Math.cos(angle) * radius,
        0,
        Math.sin(angle) * radius
      );
      pos.applyAxisAngle(new THREE.Vector3(1, 0, 0), tiltX);
      pos.applyAxisAngle(new THREE.Vector3(0, 0, 1), tiltZ);
      pts.push(pos);
    }
    return pts;
  }, [radius, tiltX, tiltZ]);

  const geometry = useMemo(() => {
    return new THREE.BufferGeometry().setFromPoints(points);
  }, [points]);

  return (
    <lineLoop geometry={geometry}>
      <lineBasicMaterial
        color="#9B111E"
        transparent
        opacity={opacity * 0.55} // significantly brighter for glowing paths
        blending={THREE.AdditiveBlending}
      />
    </lineLoop>
  );
}

// 2. Procedural planetary surface texture shader component
// Creates a distinct 3D noise texture (bands, landmass detail) and glowing Fresnel rim atmosphere
function PlanetMaterial({ color, opacity }: { color: string; opacity: number }) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(() => ({
    uColor: { value: new THREE.Color(color) },
    uTime: { value: 0 },
    uOpacity: { value: 0 },
  }), [color]);

  useFrame(({ clock }) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = clock.getElapsedTime();
      materialRef.current.uniforms.uOpacity.value = opacity;
    }
  });

  return (
    <shaderMaterial
      ref={materialRef}
      transparent
      uniforms={uniforms}
      vertexShader={`
        varying vec3 vNormal;
        varying vec3 vPosition;
        varying vec3 vViewPosition;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vPosition = position;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vViewPosition = -mvPosition.xyz;
          gl_Position = projectionMatrix * mvPosition;
        }
      `}
      fragmentShader={`
        uniform vec3 uColor;
        uniform float uTime;
        uniform float uOpacity;
        varying vec3 vNormal;
        varying vec3 vPosition;
        varying vec3 vViewPosition;

        // Visual noise generator to create planetary bands and crater details
        float hash(float n) { return fract(sin(n) * 1e4); }
        float noise3D(vec3 x) {
            vec3 p = floor(x);
            vec3 f = fract(x);
            f = f*f*(3.0-2.0*f);
            float n = p.x + p.y*57.0 + 113.0*p.z;
            return mix(mix(mix( hash(n+  0.0), hash(n+  1.0), f.x),
                           mix( hash(n+ 57.0), hash(n+ 58.0), f.x), f.y),
                       mix(mix( hash(n+113.0), hash(n+114.0), f.x),
                           mix( hash(n+170.0), hash(n+171.0), f.x), f.y), f.z);
        }

        void main() {
            vec3 normal = normalize(vNormal);
            vec3 viewDir = normalize(vViewPosition);
            
            // Fresnel rim glow aura
            float fresnel = pow(1.0 - max(0.0, dot(normal, viewDir)), 2.8);
            
            // Layered procedural texturing
            float bandPattern = noise3D(vPosition * 8.0 + vec3(0.0, uTime * 0.08, 0.0));
            float surfaceDetail = noise3D(vPosition * 18.0);
            float pattern = mix(bandPattern, surfaceDetail, 0.35);
            
            // Surface shading: darken details by up to 65% for volume (renders opaque sphere details)
            vec3 surface = mix(uColor, uColor * 0.35, pattern);
            
            // Combine surface texture with bright rim glow atmosphere
            vec3 finalColor = mix(surface, uColor * 1.5, fresnel * 0.78);
            
            gl_FragColor = vec4(finalColor, uOpacity);
        }
      `}
    />
  );
}

// 3. Planet Component (Includes textured planet mesh, HTML label, and particle trail)
function Planet({
  planet,
  opacity,
}: {
  planet: PlanetConfig;
  opacity: number;
}) {
  const ref = useRef<THREE.Group>(null);
  const trailRef = useRef<THREE.Points>(null);

  // Initialize trail history vectors
  const TRAIL_LENGTH = 16;
  const trailPositions = useMemo(() => new Float32Array(TRAIL_LENGTH * 3), []);
  const trailSizes = useMemo(() => {
    const sizes = new Float32Array(TRAIL_LENGTH);
    for (let i = 0; i < TRAIL_LENGTH; i++) {
      sizes[i] = 1.0 - i / TRAIL_LENGTH; // Diminishing size
    }
    return sizes;
  }, []);

  const trailGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(trailPositions, 3));
    geo.setAttribute("aSize", new THREE.BufferAttribute(trailSizes, 1));
    return geo;
  }, [trailPositions, trailSizes]);

  // Dynamic planet movements and trail history updates
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();

    const currentPos = getPlanetPosition(
      t,
      planet.radius,
      planet.speed,
      planet.tiltX,
      planet.tiltZ
    );
    ref.current.position.copy(currentPos);

    if (trailRef.current) {
      const geo = trailRef.current.geometry;
      const attr = geo.attributes.position as THREE.BufferAttribute;

      for (let i = 0; i < TRAIL_LENGTH; i++) {
        // Sample time in the past to create the lag trail
        const lagTime = t - i * 0.08;
        const trailPos = getPlanetPosition(
          lagTime,
          planet.radius,
          planet.speed,
          planet.tiltX,
          planet.tiltZ
        );
        attr.setXYZ(i, trailPos.x, trailPos.y, trailPos.z);
      }
      attr.needsUpdate = true;
    }
  });

  // Custom shader material for fading particle trails
  const trailMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: `
        attribute float aSize;
        varying float vSize;
        void main() {
          vSize = aSize;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          gl_PointSize = aSize * 16.0 / -mvPosition.z;
        }
      `,
      fragmentShader: `
        varying float vSize;
        uniform vec3 uColor;
        uniform float uOpacity;
        void main() {
          float d = distance(gl_PointCoord, vec2(0.5));
          float alpha = smoothstep(0.5, 0.1, d) * vSize * uOpacity;
          gl_FragColor = vec4(uColor, alpha);
        }
      `,
      uniforms: {
        uColor: { value: new THREE.Color(planet.color) },
        uOpacity: { value: 0.0 },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
  }, [planet]);

  // Update trail opacity uniform on each frame
  useFrame(() => {
    if (trailMaterial.uniforms.uOpacity) {
      trailMaterial.uniforms.uOpacity.value = opacity * 0.5;
    }
  });

  return (
    <group ref={ref}>
      {/* Glow Backing */}
      <mesh>
        <sphereGeometry args={[planet.size * 2.0, 8, 8]} />
        <meshBasicMaterial
          color={planet.color}
          transparent
          opacity={opacity * 0.45} // increased opacity for soft halo visibility
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Opaque Planet Sphere with Procedural Surface Shading */}
      <mesh>
        <sphereGeometry args={[planet.size, 24, 24]} />
        <PlanetMaterial color={planet.color} opacity={opacity} />
      </mesh>

      {/* Modern label following planet */}
      <Html
        distanceFactor={6}
        position={[0, planet.size + 0.16, 0]}
        center
        className="pointer-events-none select-none transition-opacity duration-300"
        style={{
          opacity: opacity,
        }}
      >
        <div
          className={`
            font-mono text-[9px] font-medium tracking-[0.18em] uppercase
            px-2 py-0.5 border rounded-sm
            bg-black/90 backdrop-blur-md whitespace-nowrap
            ${planet.labelColor}
          `}
        >
          {planet.name}
        </div>
      </Html>

      {/* Trail system */}
      <points ref={trailRef} geometry={trailGeometry} material={trailMaterial} />
    </group>
  );
}

// 4. Main Planets Engine Group
export default function Planets() {
  const [opacity, setOpacity] = useState(0);

  // Compute the fade-in value based on global canvas time elapsed
  useFrame(({ clock }) => {
    const elapsed = clock.getElapsedTime();
    const targetOpacity = elapsed < 8.0 ? 0.0 : Math.min(1.0, (elapsed - 8.0) / 2.0);
    
    // Only update React state during the fade transition window to preserve FPS
    if (Math.abs(opacity - targetOpacity) > 0.01) {
      setOpacity(targetOpacity);
    }
  });

  if (opacity <= 0.001) return null;

  return (
    <group>
      {PLANETS.map((planet) => (
        <group key={planet.id}>
          {/* Faint orbit trail ring */}
          <OrbitRing
            radius={planet.radius}
            tiltX={planet.tiltX}
            tiltZ={planet.tiltZ}
            opacity={opacity}
          />

          {/* Planet sphere and labels */}
          <Planet planet={planet} opacity={opacity} />
        </group>
      ))}
    </group>
  );
}

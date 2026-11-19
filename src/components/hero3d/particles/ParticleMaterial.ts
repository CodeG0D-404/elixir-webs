import * as THREE from "three";
import { particleUniforms } from "./ParticleUniforms";

const vertexShader = `
uniform float uTime;
uniform float uProgress;
uniform float uSwirl;
uniform float uAttraction;
uniform vec3 uMouse3D;

attribute float aScale;
attribute vec3 aRandom;
attribute vec3 aTarget;

varying vec3 vPosition;
varying float vProgress;

// Ashima Arts Simplex Noise 3D Generator
vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}

float snoise(vec3 v){
  const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
  const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);

  // First corner
  vec3 i  = floor(v + dot(v, C.yyy) );
  vec3 x0 =   v - i + dot(i, C.xxx) ;

  // Other corners
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min( g.xyz, l.zxy );
  vec3 i2 = max( g.xyz, l.zxy );

  //  x0 = x0 - 0. + 0.0 * C 
  vec3 x1 = x0 - i1 + 1.0 * C.xxx;
  vec3 x2 = x0 - i2 + 2.0 * C.xxx;
  vec3 x3 = x0 - D.yyy;

  // Permutations
  i = mod(i, 289.0 );
  vec4 p = permute( permute( permute(
             i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0 ))
           + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));

  // Gradients
  float n_ = 0.142857142857; // 1.0/7.0
  vec3  ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z *ns.z);  //  mod(p,N*N)

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_ );    // mod(j,N)

  vec4 x = x_ *ns.x + ns.yyyy;
  vec4 y = y_ *ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4( x.xy, y.xy );
  vec4 b1 = vec4( x.zw, y.zw );

  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;

  vec3 p0 = vec3(a0.xy,h.x);
  vec3 p1 = vec3(a0.zw,h.y);
  vec3 p2 = vec3(a1.xy,h.z);
  vec3 p3 = vec3(a1.zw,h.w);

  // Normalise gradients
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  // Mix final noise value
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1),
                                dot(p2,x2), dot(p3,x3) ) );
}

// Curl noise to simulate natural fluid vortex patterns
vec3 curlNoise(vec3 p) {
  float e = 0.05;
  float n1 = snoise(p + vec3(0.0, e, 0.0));
  float n2 = snoise(p - vec3(0.0, e, 0.0));
  const float n3 = 0.0; // Simplify computation for performance
  const float n4 = 0.0;
  float n5 = snoise(p + vec3(e, 0.0, 0.0));
  float n6 = snoise(p - vec3(e, 0.0, 0.0));
  
  float x = (n1 - n2) - (n3 - n4);
  float y = (n3 - n4) - (n5 - n6);
  float z = (n5 - n6) - (n1 - n2);
  
  return normalize(vec3(x, y, z));
}

void main() {
    vProgress = uProgress;
    
    // 1. Base organic noise-swirling state
    vec3 initialPos = position;
    vec3 noisePos = initialPos * 0.45 + vec3(0.0, uTime * 0.15, 0.0);
    vec3 swirlOffset = curlNoise(noisePos) * 1.5 * uSwirl;
    vec3 swirledPos = initialPos + swirlOffset;
    
    // 2. Attraction pull toward center
    vec3 attractedPos = mix(swirledPos, vec3(0.0), uAttraction * 0.65);
    
    // 3. Target logo coordinate with dynamic noise vibration ("energy glow")
    vec3 targetNoisePos = aTarget * 1.1 + vec3(uTime * 0.22, uTime * 0.1, 0.0);
    vec3 targetNoise = curlNoise(targetNoisePos) * 0.048 * (1.0 - uProgress * 0.6);
    vec3 finalTarget = aTarget + targetNoise;
    
    // 4. Staggered morphing per particle using random values for organic cascading wave
    float delay = aRandom.x * 0.38 + 0.38; // staggered window
    float morphFactor = clamp((uProgress - delay) / 0.24, 0.0, 1.0);
    
    vec3 pos = mix(attractedPos, finalTarget, morphFactor);
    
    // 5. Gentle mouse interactive attraction
    vec3 toMouse = uMouse3D - pos;
    float mouseDist = length(toMouse);
    if (mouseDist < 2.0) {
        // Drop interactive force dramatically once assembled to prevent logo distortion
        float force = (1.0 - mouseDist / 2.0) * 0.24 * (1.0 - morphFactor * 0.72);
        pos += normalize(toMouse) * force;
    }
    
    vPosition = pos;
    
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    
    // Smooth size attenuation based on screen depth
    // Finer stardust sizes that scale down by up to 28% when assembled for clean logo contours
    float size = (1.1 + aScale * 1.5) * (1.0 - morphFactor * 0.28);
    size *= 40.0 / -mvPosition.z;
    gl_PointSize = clamp(size, 1.0, 4.2);
}
`;

const fragmentShader = `
uniform vec3 uColor;
uniform vec3 uAccentColor;
varying vec3 vPosition;
varying float vProgress;

void main(){
    float d = distance(gl_PointCoord, vec2(0.5));
    if (d > 0.5) discard; // sharp boundary discard for clean points
    
    // Intense physical spark center + soft volumetric glow halo
    float core = pow(max(0.0, 1.0 - d * 2.5), 6.0);
    float glow = smoothstep(0.5, 0.12, d) * 0.35;
    float alpha = core + glow;
    
    // Blend from bright white outer particles to deep ruby red (#9B111E) in logo core
    float radial = length(vPosition.xy);
    float colorMix = smoothstep(0.0, 1.15, radial) * 0.45;
    
    // Core remains bright for maximum high-tech contrast, halo takes ruby red tint
    vec3 baseColor = mix(uAccentColor, uColor, colorMix);
    vec3 finalColor = mix(baseColor, vec3(1.0), core * 0.6);
    
    gl_FragColor = vec4(finalColor, alpha * 0.95);
}
`;

export function createParticleMaterial() {
  return new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: particleUniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
}
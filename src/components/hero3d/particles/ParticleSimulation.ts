import { RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export function useParticleSimulation(
  ref: RefObject<THREE.Points | null>,
  material: THREE.ShaderMaterial
) {
  const { camera, viewport } = useThree();

  useFrame(({ clock, mouse }) => {
    const elapsed = clock.getElapsedTime();

    // 1. Calculate timeline animation parameters based on sync clock
    let progress = 0;
    let swirl = 1.0;
    let attraction = 0.0;

    if (elapsed < 3.0) {
      // Phase 1: Swirl freely
      progress = 0.0;
      swirl = 1.0;
      attraction = 0.0;
    } else if (elapsed < 5.0) {
      // Phase 2: Attract to center
      const t = (elapsed - 3.0) / 2.0;
      progress = 0.0;
      swirl = 1.0 - t * 0.4;
      attraction = t;
    } else if (elapsed < 8.0) {
      // Phase 3: Morph to logo
      const t = (elapsed - 5.0) / 3.0;
      progress = t;
      swirl = 0.6 - t * 0.55;
      attraction = 1.0;
    } else {
      // Phase 4: Stable logo
      progress = 1.0;
      swirl = 0.05; // tiny idle energy swirl
      attraction = 1.0;
    }

    // 2. Update material uniforms
    material.uniforms.uTime.value = elapsed;
    material.uniforms.uProgress.value = progress;
    material.uniforms.uSwirl.value = swirl;
    material.uniforms.uAttraction.value = attraction;

    // 3. Project 2D screen mouse to 3D world space at z = 0 plane
    const mouse3D = new THREE.Vector3(mouse.x, mouse.y, 0.5);
    mouse3D.unproject(camera);
    const dir = mouse3D.sub(camera.position).normalize();
    const distance = -camera.position.z / dir.z;
    const pos3D = camera.position.clone().add(dir.multiplyScalar(distance));

    // Convert mouse coordinates into local system group coordinate space
    if (ref.current) {
      const relativeMouse = pos3D.clone();
      ref.current.parent?.worldToLocal(relativeMouse);
      material.uniforms.uMouse3D.value.copy(relativeMouse);
      
      // 4. Update parent group layout for responsive positions & floating idle rotation
      const group = ref.current.parent;
      if (group) {
        const isMobile = viewport.width < 7.0;
        const targetX = isMobile ? 0 : viewport.width * 0.22;
        const targetY = isMobile ? -viewport.height * 0.15 : 0;

        group.position.x = THREE.MathUtils.lerp(group.position.x, targetX, 0.05);

        let idleY = 0;
        let idleRotY = 0;
        let idleRotX = 0;

        if (elapsed > 8.0) {
          const idleTime = elapsed - 8.0;
          idleY = Math.sin(idleTime * 0.7) * 0.08;
          idleRotY = Math.sin(idleTime * 0.35) * 0.04;
          idleRotX = Math.cos(idleTime * 0.45) * 0.02;
        }

        group.position.y = THREE.MathUtils.lerp(group.position.y, targetY + idleY, 0.05);
        
        // Add subtle mouse parallax to the entire group
        group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, mouse.y * 0.1 + idleRotX, 0.05);
        group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, mouse.x * 0.1 + idleRotY, 0.05);
      }
    }
  });
}
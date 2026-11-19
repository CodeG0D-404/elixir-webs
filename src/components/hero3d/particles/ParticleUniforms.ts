import * as THREE from "three";

export const particleUniforms = {
  uTime: {
    value: 0,
  },

  uProgress: {
    value: 0,
  },

  uMouse: {
    value: new THREE.Vector2(),
  },

  uSwirl: {
    value: 1.0,
  },

  uAttraction: {
    value: 0.0,
  },

  uMouse3D: {
    value: new THREE.Vector3(),
  },

  uColor: {
    value: new THREE.Color("#ffffff"),
  },

  uAccentColor: {
    value: new THREE.Color("#9B111E"),
  },
};
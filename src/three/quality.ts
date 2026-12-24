import type * as THREE from "three";

/**
 * Device quality profile, set once after the renderer exists so the asset and
 * texture builders can stay within the device and GPU limits.
 */
let desktop = false;
let anisotropyLimit = 1;

export function setQualityProfile(renderer: THREE.WebGLRenderer, smallViewport: boolean) {
  desktop = !smallViewport;
  anisotropyLimit = Math.max(
    1,
    Math.min(desktop ? 16 : 8, renderer.capabilities.getMaxAnisotropy()),
  );
}

export const isDesktop = () => desktop;
export const anisotropy = () => anisotropyLimit;

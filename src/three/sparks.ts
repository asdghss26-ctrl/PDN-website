import * as THREE from "three";

const COUNT = 420;

/** Sparks thrown off the guide rails when the safety gear bites. */
export function createSparks(map: THREE.Texture) {
  const position = new Float32Array(COUNT * 3).fill(-100);
  const color = new Float32Array(COUNT * 3);
  const velocity = new Float32Array(COUNT * 3);
  const life = new Float32Array(COUNT);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(position, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(color, 3));
  const material = new THREE.PointsMaterial({
    map,
    size: 0.085,
    transparent: true,
    vertexColors: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
  });
  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  points.visible = false;
  let next = 0;
  let alive = 0;

  function emit(x: number, y: number, z: number, n: number) {
    for (let i = 0; i < n; i++) {
      const k = next * 3;
      next = (next + 1) % COUNT;
      position[k] = x;
      position[k + 1] = y + Math.random() * 0.08;
      position[k + 2] = z + (Math.random() - 0.5) * 0.06;
      const out = Math.sign(x) || 1;
      velocity[k] = (Math.random() - 0.3) * 1.5 * out;
      velocity[k + 1] = 0.6 + Math.random() * 2.6;
      velocity[k + 2] = (Math.random() - 0.3) * 2.4;
      life[k / 3] = 0.45 + Math.random() * 0.95;
    }
    alive = 1.4;
    points.visible = true;
  }

  function step(dt: number) {
    if (alive <= 0) {
      points.visible = false;
      return false;
    }
    alive -= dt;
    const h = dt * 0.62;
    for (let i = 0; i < COUNT; i++) {
      const k = i * 3;
      if (life[i] <= 0) {
        position[k + 1] = -100;
        continue;
      }
      life[i] -= dt;
      velocity[k + 1] -= 9.81 * h;
      for (let a = 0; a < 3; a++) position[k + a] += velocity[k + a] * h;
      const heat = Math.max(0, Math.min(1, life[i] * 1.9));
      color[k] = Math.sqrt(heat) * 3.2;
      color[k + 1] = heat * 2.1;
      color[k + 2] = heat * heat * 0.9;
    }
    geometry.attributes.position.needsUpdate = true;
    geometry.attributes.color.needsUpdate = true;
    return true;
  }

  return {
    points,
    emit,
    step,
    dispose() {
      geometry.dispose();
      material.dispose();
    },
  };
}

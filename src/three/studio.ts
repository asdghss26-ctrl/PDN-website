import * as THREE from "three";

/**
 * What the steel reflects: a real workshop, plus three large soft boxes
 * so the lit side of every part has a clean highlight.
 */
export function createStudio(renderer: THREE.WebGLRenderer, workshop: THREE.Texture) {
  const scene = new THREE.Scene();
  const disposables: { dispose(): void }[] = [];

  const room = new THREE.SphereGeometry(20, 48, 24);
  const walls = new THREE.MeshBasicMaterial({ map: workshop, side: THREE.BackSide, toneMapped: false });
  walls.color.setScalar(1.35);
  scene.add(new THREE.Mesh(room, walls));
  disposables.push(room, walls);

  const panel = (w: number, h: number, color: string, power: number, at: [number, number, number]) => {
    const geometry = new THREE.PlaneGeometry(w, h);
    const material = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, toneMapped: false });
    material.color.set(color).multiplyScalar(power);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(...at);
    mesh.lookAt(0, 0, 0);
    scene.add(mesh);
    disposables.push(geometry, material);
  };
  panel(9, 6, "#ffffff", 3.6, [4, 13, 4]);
  panel(2.6, 12, "#fff6e8", 5, [12, 3, 7]);
  panel(8, 7, "#f3f8f4", 1.3, [-9, 5, 11]);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromScene(scene, 0.01);
  pmrem.dispose();
  disposables.forEach((d) => d.dispose());
  return target;
}

import * as THREE from "three";

/**
 * The workshop and softboxes are filtered into the environment once at startup.
 */
export function createStudio(renderer: THREE.WebGLRenderer, workshop: THREE.Texture) {
  const scene = new THREE.Scene();
  const disposables: { dispose(): void }[] = [];

  const room = new THREE.SphereGeometry(20, 48, 24);
  const walls = new THREE.MeshBasicMaterial({ map: workshop, side: THREE.BackSide, toneMapped: false });
  walls.color.setScalar(1.1);
  scene.add(new THREE.Mesh(room, walls));
  disposables.push(room, walls);

  const panel = (w: number, h: number, color: string, power: number, at: [number, number, number], tilt = 0) => {
    const geometry = new THREE.PlaneGeometry(w, h);
    const material = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, toneMapped: false });
    material.color.set(color).multiplyScalar(power);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(...at);
    mesh.lookAt(0, 0, 0);
    mesh.rotateZ(tilt);
    scene.add(mesh);
    disposables.push(geometry, material);
  };
  panel(9, 6, "#ffffff", 3.4, [4, 13, 4]);
  panel(2.6, 12, "#fff6e8", 4.5, [12, 3, 7]);
  panel(8, 7, "#f3f8f4", 1.25, [-9, 5, 11]);

  // A strip light against a dim flag gives the satin panels a moving gradient.
  panel(8, 11, "#f3f8f4", 0.095, [-2, 0, 13]);
  panel(1.45, 9, "#f7fbff", 1.85, [-2.65, 0.5, 11], 0.63);
  panel(1.15, 8, "#f3f8f4", 2.2, [1.7, 1, -11], -0.65);
  panel(2, 10, "#f3f8f4", 1.8, [-9, 1, -8]);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromScene(scene, 0.01);
  pmrem.dispose();
  disposables.forEach((d) => d.dispose());
  return target;
}

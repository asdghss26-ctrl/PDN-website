import * as THREE from "three";
import { Kit, cylY, type V3 } from "./kit";

export interface Bolt {
  /** Where the head sits when it is tight, and the direction it comes from. */
  p: V3;
  n: V3;
  /** Scroll time in which it goes in. */
  at: [number, number];
  /** Radius of the head in metres. */
  size: number;
}

const TRAVEL = 0.15;
const TURNS = 6;
const clamp01 = (k: number) => Math.min(1, Math.max(0, k));

/** A hex bolt with washer and shank, one unit = one head radius, head pointing up. */
function shape(material: THREE.Material) {
  const k = new Kit();
  k.add(material, cylY(1.42, 0.2, 22), [0, 0.1, 0]);
  k.add(material, cylY(1, 0.62, 6), [0, 0.5, 0]);
  k.add(material, cylY(0.8, 0.12, 6, 1), [0, 0.87, 0]);
  k.add(material, cylY(0.52, 4.6, 12), [0, -2.3, 0]);
  return (k.build("bolt").children[0] as THREE.Mesh).geometry;
}

/** Every bolt of the build. Each one spins in along its own axis, then gets a last pull of the wrench. */
export function createBolts(material: THREE.Material, bolts: Bolt[]) {
  const mesh = new THREE.InstancedMesh(shape(material), material, bolts.length);
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.frustumCulled = false;

  const up = new THREE.Vector3(0, 1, 0);
  const items = bolts.map((b, i) => {
    const n = new THREE.Vector3(...b.n).normalize();
    return {
      ...b,
      n,
      home: new THREE.Vector3(...b.p),
      turn: new THREE.Quaternion().setFromUnitVectors(up, n),
      start: i * 1.3,
      last: -1,
    };
  });
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const spin = new THREE.Quaternion();
  const p = new THREE.Vector3();
  const size = new THREE.Vector3();

  function apply(s: number) {
    let changed = false;
    items.forEach((b, i) => {
      const k = clamp01((s - b.at[0]) / (b.at[1] - b.at[0]));
      if (k === b.last) return;
      b.last = k;
      changed = true;
      const drive = clamp01(k / 0.8);
      const out = Math.pow(1 - drive, 1.5);
      /* Three short pulls to finish, the way a ratchet does it. */
      const pull = clamp01((k - 0.8) / 0.2) * 3;
      const click = Math.min(3, Math.floor(pull) + Math.min(1, (pull % 1) * 2.4));
      const angle = b.start - (1 - out) * TURNS * Math.PI * 2 - click * 0.32;
      p.copy(b.home).addScaledVector(b.n, out * TRAVEL);
      q.copy(b.turn).multiply(spin.setFromAxisAngle(up, angle));
      size.setScalar(b.size * clamp01(k * 9));
      mesh.setMatrixAt(i, m.compose(p, q, size));
    });
    if (changed) mesh.instanceMatrix.needsUpdate = true;
  }

  return { mesh, apply };
}

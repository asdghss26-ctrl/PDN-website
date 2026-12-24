import * as THREE from "three";
import { Kit, box, cylY, cylZ, hose } from "./kit";
import type { Materials } from "./materials";

/* Lifting gear: a hook on a chain for the heavy parts, a wire line and clamp for the long ones. */

const PITCH = 0.036;
const MAX_LINKS = 420;
const UP = new THREE.Vector3(0, 1, 0);

function link() {
  const pts: THREE.Vector3[] = [];
  const half = 0.0135;
  const r = 0.0085;
  for (let i = 0; i <= 5; i++) {
    const a = (i / 5) * Math.PI;
    pts.push(new THREE.Vector3(Math.cos(a) * r, half + Math.sin(a) * r, 0));
  }
  for (let i = 0; i <= 5; i++) {
    const a = Math.PI + (i / 5) * Math.PI;
    pts.push(new THREE.Vector3(Math.cos(a) * r, -half + Math.sin(a) * r, 0));
  }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 18, 0.0036, 5, true);
}

export interface Hold {
  /** Where the slings meet: the bowl of the hook. */
  hook: THREE.Vector3;
  /** Point the line hangs from. */
  anchor: THREE.Vector3;
  /** Lower ends of the slings. */
  ends: THREE.Vector3[];
}

export function createHoist(m: Materials, kind: "chain" | "line") {
  const group = new THREE.Group();
  group.visible = false;
  const head = new THREE.Group();
  group.add(head);

  let chain: THREE.InstancedMesh | null = null;
  let line: THREE.Mesh | null = null;
  const top = kind === "chain" ? 0.262 : 0.045;

  if (kind === "chain") {
    const k = new Kit();
    k.add(
      m.steel,
      hose(
        [
          [0, 0.1, 0],
          [0, 0.062, 0],
          [0.024, 0.043, 0],
          [0.039, 0.012, 0],
          [0.028, -0.02, 0],
          [0, -0.032, 0],
          [-0.029, -0.02, 0],
          [-0.038, 0.012, 0],
        ],
        0.0115,
        34,
      ),
    );
    k.add(m.steel, box(0.006, 0.05, 0.014, 0.002), [-0.02, 0.032, 0], [0, 0, -0.55]);
    k.add(m.steel, cylY(0.019, 0.03, 24), [0, 0.112, 0]);
    k.add(m.rubber, box(0.075, 0.03, 0.06, 0.008), [0, 0.14, 0]);
    k.add(m.turn, box(0.12, 0.1, 0.056, 0.016), [0, 0.2, 0]);
    k.add(m.rubber, box(0.122, 0.022, 0.058, 0.004), [0, 0.18, 0]);
    k.add(m.steel, cylZ(0.026, 0.07, 24), [0, 0.206, 0]);
    k.add(m.rubber, box(0.05, 0.02, 0.04, 0.004), [0, 0.254, 0]);
    head.add(k.build("hook"));

    chain = new THREE.InstancedMesh(link(), m.steel, MAX_LINKS);
    const at = new THREE.Matrix4();
    const quarter = new THREE.Matrix4().makeRotationY(Math.PI / 2);
    for (let i = 0; i < MAX_LINKS; i++) {
      at.identity();
      if (i % 2) at.copy(quarter);
      at.setPosition(0, top + i * PITCH, 0);
      chain.setMatrixAt(i, at);
    }
    chain.castShadow = true;
    chain.frustumCulled = false;
    head.add(chain);
  } else {
    const k = new Kit();
    k.add(m.steel, box(0.05, 0.07, 0.05, 0.006), [0, -0.02, 0]);
    k.add(m.steel, new THREE.TorusGeometry(0.02, 0.005, 8, 20), [0, 0.03, 0]);
    head.add(k.build("clamp"));
    line = new THREE.Mesh(cylY(0.0042, 1, 6).translate(0, 0.5, 0), m.steel);
    line.position.y = top;
    line.castShadow = true;
    head.add(line);
  }

  const slings = Array.from({ length: 4 }, () => {
    const sling = new THREE.Mesh(cylY(0.0062, 1, 8).translate(0, 0.5, 0), m.steel);
    sling.castShadow = true;
    const shackle = new THREE.Mesh(new THREE.TorusGeometry(0.017, 0.0055, 8, 18), m.steel);
    shackle.castShadow = true;
    group.add(sling, shackle);
    return { sling, shackle };
  });

  const d = new THREE.Vector3();
  function hold({ hook, anchor, ends }: Hold) {
    group.visible = true;
    d.copy(anchor).sub(hook);
    const length = d.length();
    head.position.copy(hook);
    head.quaternion.setFromUnitVectors(UP, d.divideScalar(length));
    if (chain) chain.count = Math.min(MAX_LINKS, Math.max(0, Math.floor((length - top) / PITCH)));
    if (line) line.scale.y = Math.max(0.01, length - top);
    slings.forEach(({ sling, shackle }, i) => {
      const end = ends[i];
      sling.visible = shackle.visible = Boolean(end);
      if (!end) return;
      d.copy(end).sub(hook);
      const l = d.length();
      sling.position.copy(hook);
      sling.scale.y = l;
      sling.quaternion.setFromUnitVectors(UP, d.divideScalar(l));
      shackle.position.copy(end);
    });
  }

  return {
    group,
    hold,
    hide() {
      group.visible = false;
    },
  };
}

export type Hoist = ReturnType<typeof createHoist>;

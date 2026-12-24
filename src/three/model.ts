import * as THREE from "three";
import {
  Kit,
  addWheel,
  box,
  cylX,
  cylY,
  cylZ,
  extrudeX,
  extrudeY,
  hose,
  iBeamShape,
  railShape,
  rod,
  spring,
  type V3,
} from "./kit";
import * as D from "./dims";
import type { Materials } from "./materials";
import type { Arrow } from "../lib/matrix";

const SIDES = [-1, 1] as const;
const sideName = (s: number) => (s < 0 ? "L" : "R");
const ropeX = (i: number) => (i - (D.ROPES - 1) / 2) * D.ROPE_PITCH;
const ROPE_TILE = 0.05;

/** Centre line of the ropes over the diverter and the traction sheave, counterweight side first. */
function ropePath() {
  const S = new THREE.Vector2(D.SHEAVE.z, D.SHEAVE.y);
  const V = new THREE.Vector2(D.DIVERTER.z, D.DIVERTER.y);
  const R = D.SHEAVE.r;
  const r = D.DIVERTER.r;
  const d = V.clone().sub(S);
  const len = d.length();
  const u = d.clone().divideScalar(len);
  const cos = (R - r) / len;
  const sin = Math.sqrt(1 - cos * cos);
  const side = new THREE.Vector2(u.y, -u.x);
  if (side.y < 0) side.negate();
  const n = u.clone().multiplyScalar(cos).add(side.multiplyScalar(sin));
  const tangent = Math.atan2(n.y, n.x);
  const pts: THREE.Vector3[] = [];
  const arc = (c: THREE.Vector2, rad: number, from: number, to: number, steps: number) => {
    for (let i = 0; i <= steps; i++) {
      const a = from + ((to - from) * i) / steps;
      pts.push(new THREE.Vector3(0, c.y + Math.sin(a) * rad, c.x + Math.cos(a) * rad));
    }
  };
  arc(V, r, Math.PI, tangent, 6);
  arc(S, R, tangent, 0, 28);
  return pts;
}

function ropeMaterial(base: THREE.MeshStandardMaterial, map: THREE.Texture) {
  const material = base.clone();
  material.map = map.clone();
  material.map.needsUpdate = true;
  return material;
}

export function createLift(m: Materials) {
  const root = new THREE.Group();
  const car = new THREE.Group();
  const cwt = new THREE.Group();
  root.add(car, cwt);
  cwt.position.z = D.CWT_Z;

  const parts = new Map<string, THREE.Group>();
  const put = (kit: Kit, name: string, parent: THREE.Object3D = root) => {
    const g = kit.build(name);
    parent.add(g);
    parts.set(name, g);
    return g;
  };
  /** A part whose wheel spins: the outer group is posed, the inner one turns. */
  const spin = (outer: THREE.Group, wheel: Kit) => {
    const inner = wheel.build("wheel");
    inner.position.set(0, 0, 0);
    outer.add(inner);
    return inner;
  };

  /* ---------- the shaft: cast concrete, cut open at the front and on the right ---------- */

  const W = D.WALL;
  const wallH = D.SHAFT_TOP - D.PIT;
  const wallY = D.PIT + wallH / 2;
  const shaft = new Kit();
  shaft.add(m.concrete, box((W.x + W.t) * 2, wallH, W.t, 0.005), [0, wallY, W.back - W.t / 2]);
  const leftDepth = W.front + W.t - W.back;
  shaft.add(m.concrete, box(W.t, wallH, leftDepth, 0.005), [-W.x - W.t / 2, wallY, W.back + leftDepth / 2]);
  shaft.add(m.concrete, box(2.7, 0.2, 2.95, 0.01), [0, D.PIT - 0.1, -0.1]);
  D.RING_BEAMS.forEach((y, i) => {
    /* What is left of the right-hand wall: the beams the rail brackets need. The top one also carries the governor. */
    const length = (i === D.RING_BEAMS.length - 1 ? 0.58 : 0.22) - W.back;
    shaft.add(m.concrete, box(W.t, D.BEAM_H, length, 0.005), [W.x + W.t / 2, y, W.back + length / 2]);
  });
  D.FLOORS.forEach((y, f) => {
    /* The upper landings are cut back so they do not hide the work below. */
    const deep = f === 0 ? 1.12 : 0.66;
    shaft.add(m.concrete, box(2.25, 0.2, deep, 0.008), [0.025, y - 0.1, W.front + deep / 2]);
  });
  put(shaft, "shaft");

  const brackets = new Kit();
  D.RING_BEAMS.forEach((y) => {
    for (const s of SIDES) {
      brackets.add(m.steel, box(0.012, 0.17, 0.3), [s * 0.894, y, 0]);
      for (const dy of [-0.05, 0.05]) brackets.add(m.steel, box(0.028, 0.012, 0.22), [s * 0.876, y + dy, 0]);
      for (const dz of [-1, 1]) {
        brackets.add(m.steel, box(0.018, 0.06, 0.03), [s * 0.851, y, dz * 0.057]);
        for (const dy of [-1, 1]) {
          brackets.add(m.steel, cylX(0.021, 0.004, 20), [s * 0.886, y + dy * 0.055, dz * 0.122]);
          brackets.add(m.steel, cylX(0.0135, 0.02, 6), [s * 0.88, y + dy * 0.055, dz * 0.122]);
        }
      }
      // counterweight rail: an angle off the back wall
      brackets.add(m.steel, box(0.15, 0.12, 0.012), [s * 0.67, y, -1.094]);
      brackets.add(m.steel, box(0.012, 0.12, 0.24), [s * 0.607, y, -0.98]);
      for (const dx of [0.64, 0.71]) brackets.add(m.steel, cylZ(0.012, 0.02, 6), [s * dx, y, -1.082]);
      for (const dz of [-0.9, -0.94]) brackets.add(m.steel, cylX(0.0085, 0.014, 6), [s * 0.619, y, dz]);
    }
  });
  for (const s of SIDES) {
    brackets.add(m.steel, box(0.2, 0.014, 0.2), [s * 0.83, D.PIT + 0.007, 0]);
    brackets.add(m.steel, box(0.16, 0.014, 0.16), [s * 0.57, D.PIT + 0.007, D.CWT_Z]);
  }
  put(brackets, "brackets");

  /* Plumb lines: the rails are set to these, so they go up first and come down last. */
  for (const s of SIDES) {
    const x = s * 0.7;
    const line = new Kit([x, D.SHAFT_TOP + 0.15, 0.09]);
    line.add(m.line, cylY(0.0026, D.SHAFT_TOP + 1.05, 6), [x, (D.SHAFT_TOP + 0.15 - 0.9) / 2, 0.09]);
    line.add(m.brass, cylY(0.022, 0.05, 28), [x, -0.915, 0.09]);
    line.add(m.brass, cylY(0.026, 0.11, 28, 0.002), [x, -0.995, 0.09]);
    put(line, `plumb${sideName(s)}`);
  }

  const bufferCar = new Kit([0, D.PIT, 0]);
  const bufferCwt = new Kit([0, D.PIT, D.CWT_Z]);
  const buffer = (k: Kit, x: number, z: number, h: number, r: number) => {
    k.add(m.ink, box(0.3, 0.02, 0.26), [x, D.PIT + 0.01, z]);
    k.add(m.stop, spring(r, h, 5, 0.013), [x, D.PIT + 0.02, z]);
    k.add(m.stop, cylY(r + 0.02, 0.022, 32), [x, D.PIT + 0.02 + h, z]);
    k.add(m.rubber, cylY(r, 0.02, 32), [x, D.PIT + 0.04 + h, z]);
  };
  buffer(bufferCar, -0.3, 0, 0.36, 0.075);
  buffer(bufferCar, 0.3, 0, 0.36, 0.075);
  buffer(bufferCwt, 0, D.CWT_Z, 0.24, 0.07);
  put(bufferCar, "bufferCar");
  put(bufferCwt, "bufferCwt");

  /* ---------- guide rails ---------- */

  const carRail = railShape(0.12, D.RAIL_DEPTH, 0.02);
  const cwtRail = railShape(0.08, 0.07, 0.014);
  for (const s of SIDES) {
    for (let i = 0; i < D.RAIL_PIECES; i++) {
      const y0 = D.RAIL_FROM + i * D.RAIL_PIECE;
      const mid = y0 + D.RAIL_PIECE / 2;
      const turn: V3 = [0, s > 0 ? Math.PI : 0, 0];

      const a = new Kit([s * D.RAIL_X, mid, 0]);
      a.add(m.rail, extrudeY(carRail, D.RAIL_PIECE - 0.004), [s * D.RAIL_X, y0, 0], turn);
      const b = new Kit([s * D.CWT_RAIL_X, mid, D.CWT_Z]);
      b.add(m.rail, extrudeY(cwtRail, D.RAIL_PIECE - 0.004), [s * D.CWT_RAIL_X, y0, D.CWT_Z], turn);

      if (i < D.RAIL_PIECES - 1) {
        const y1 = y0 + D.RAIL_PIECE;
        a.add(m.steel, box(0.014, 0.3, 0.1), [s * (D.RAIL_X + 0.007), y1, 0]);
        b.add(m.steel, box(0.012, 0.24, 0.07), [s * (D.CWT_RAIL_X + 0.006), y1, D.CWT_Z]);
      }
      put(a, `rail${sideName(s)}${i}`);
      put(b, `cwtRail${sideName(s)}${i}`);
    }
  }

  /* ---------- machine deck ---------- */

  const S = D.SHEAVE;
  const at = (x: number, y: number, z: number): V3 => [x, S.y + y, S.z + z];

  const bed = new Kit([0, 9.12, S.z]);
  for (const z of [0.16, -0.16]) {
    bed.add(m.ink, extrudeX(iBeamShape(0.2, 0.11, 0.012, 0.016), 1.98), [0, 9.12, S.z + z]);
    for (const s of SIDES) {
      bed.add(m.ink, box(0.01, 0.17, 0.1), [s * 0.62, 9.12, S.z + z]);
      bed.add(m.ink, box(0.01, 0.17, 0.1), [s * 0.12, 9.12, S.z + z]);
    }
  }
  put(bed, "bed");

  const motor = new Kit(at(0.32, 0, 0));
  motor.add(m.steel, cylX(0.322, 0.018, 64), at(0.15, 0, 0));
  motor.add(m.drive, cylX(0.302, 0.036, 56), at(0.187, 0, 0));
  motor.add(m.drive, cylX(0.262, 0.26, 56), at(0.325, 0, 0));
  motor.add(m.drive, cylX(0.302, 0.036, 56), at(0.467, 0, 0));
  motor.add(m.drive, cylX(0.17, 0.06, 48, 0.274), at(0.515, 0, 0));
  motor.add(m.steel, cylX(0.075, 0.03, 32), at(0.557, 0, 0));
  motor.add(m.rubber, cylX(0.042, 0.06, 24), at(0.6, 0, 0));
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    const up = Math.sin(a);
    if (up < -0.74 || up > 0.94) continue;
    motor.add(m.drive, box(0.24, 0.05, 0.008, 0.002), at(0.327, up * 0.276, Math.cos(a) * 0.276), [
      Math.PI / 2 - a,
      0,
      0,
    ]);
  }
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + 0.13;
    motor.add(m.steel, cylX(0.011, 0.014, 6), at(0.49, Math.sin(a) * 0.286, Math.cos(a) * 0.286));
  }
  motor.add(m.drive, box(0.32, 0.07, 0.54, 0.01), at(0.325, -0.295, 0));
  for (const x of [0.215, 0.44]) {
    motor.add(m.drive, box(0.022, 0.18, 0.46), at(x, -0.22, 0));
  }
  motor.add(m.cabinet, box(0.19, 0.12, 0.22, 0.008), at(0.33, 0.34, 0));
  motor.add(m.ink, box(0.2, 0.014, 0.23), at(0.33, 0.405, 0));
  for (const x of [0.187, 0.467]) {
    motor.add(m.steel, cylY(0.02, 0.02, 20), at(x, 0.305, 0));
    motor.add(m.steel, new THREE.TorusGeometry(0.028, 0.009, 10, 24), at(x, 0.342, 0), [0, Math.PI / 2, 0]);
  }
  motor.add(m.sheet, box(0.13, 0.05, 0.006), at(0.325, -0.292, 0.273));
  put(motor, "motor");

  const brake = new Kit(at(0.15, 0.22, 0));
  for (const deg of [38, 142]) {
    const a = THREE.MathUtils.degToRad(deg);
    const r = 0.312;
    const y = Math.sin(a) * r;
    const z = Math.cos(a) * r;
    const turn: V3 = [Math.PI / 2 - a, 0, 0];
    brake.add(m.stop, box(0.034, 0.13, 0.15, 0.008), at(0.12, y, z), turn);
    brake.add(m.stop, box(0.034, 0.13, 0.15, 0.008), at(0.18, y, z), turn);
    brake.add(m.stop, box(0.094, 0.03, 0.15, 0.008), at(0.15, y * 1.2, z * 1.2), turn);
    for (const k of [-0.04, 0.04]) {
      brake.add(m.steel, cylX(0.02, 0.11, 20), at(0.15, y - Math.cos(a) * k, z + Math.sin(a) * k));
    }
  }
  put(brake, "brake");

  const sheaveOuter = new Kit(at(0, 0, 0));
  const sheave = put(sheaveOuter, "sheave");
  const sheaveWheel = new Kit(at(0, 0, 0));
  addWheel(sheaveWheel, { paint: m.turn, steel: m.steel }, at(0, 0, 0), {
    r: S.r,
    width: D.ROPES * D.ROPE_PITCH + 0.02,
    grooves: D.ROPES,
    pitch: D.ROPE_PITCH,
    holes: 6,
  });
  sheaveWheel.add(m.steel, cylX(0.042, 0.42, 32), at(-0.06, 0, 0));
  const sheaveSpin = spin(sheave, sheaveWheel);

  const bearing = new Kit(at(-0.21, -0.1, 0));
  bearing.add(m.drive, box(0.05, 0.3, 0.26, 0.012), at(-0.21, -0.165, 0));
  bearing.add(m.drive, cylX(0.105, 0.075, 40), at(-0.21, 0, 0));
  bearing.add(m.steel, cylX(0.06, 0.02, 32), at(-0.256, 0, 0));
  bearing.add(m.drive, box(0.15, 0.03, 0.5, 0.008), at(-0.21, -0.315, 0));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    bearing.add(m.steel, cylX(0.009, 0.014, 6), at(-0.251, Math.sin(a) * 0.082, Math.cos(a) * 0.082));
  }
  put(bearing, "bearing");

  const V = D.DIVERTER;
  const diverterOuter = new Kit([0, V.y, V.z]);
  for (const s of SIDES) {
    diverterOuter.add(m.ink, box(0.016, 0.16, 0.5, 0.004), [s * 0.142, V.y + 0.04, V.z + 0.13]);
    diverterOuter.add(m.steel, cylX(0.034, 0.02, 6), [s * 0.158, V.y, V.z]);
  }
  const diverter = put(diverterOuter, "diverter");
  const diverterWheel = new Kit([0, V.y, V.z]);
  addWheel(diverterWheel, { paint: m.turn, steel: m.steel }, [0, V.y, V.z], {
    r: V.r,
    width: D.ROPES * D.ROPE_PITCH + 0.016,
    grooves: D.ROPES,
    pitch: D.ROPE_PITCH,
    holes: 5,
  });
  const diverterSpin = spin(diverter, diverterWheel);

  const cab = new Kit([-0.62, 9.7, S.z]);
  cab.add(m.cabinet, box(0.44, 0.96, 0.26, 0.012), [-0.62, 9.7, S.z]);
  cab.add(m.cabinet, box(0.4, 0.92, 0.014, 0.008), [-0.62, 9.7, S.z + 0.138]);
  cab.add(m.ink, box(0.54, 0.03, 0.27), [-0.62, 9.236, S.z]);
  for (const s of SIDES) {
    cab.add(m.steel, new THREE.TorusGeometry(0.018, 0.006, 8, 20), [-0.62 + s * 0.17, 10.196, S.z]);
  }
  cab.add(m.turn, box(0.09, 0.078, 0.003, 0.001), [-0.62, 9.56, S.z + 0.147]);
  cab.add(m.ink, box(0.012, 0.036, 0.003, 0.001), [-0.62, 9.566, S.z + 0.149]);
  cab.add(m.ink, box(0.012, 0.01, 0.003, 0.001), [-0.62, 9.536, S.z + 0.149]);
  cab.add(m.rubber, box(0.018, 0.12, 0.022), [-0.455, 9.72, S.z + 0.154]);
  for (let i = 0; i < 6; i++) {
    cab.add(m.ink, box(0.24, 0.01, 0.006, 0.001), [-0.62, 9.34 + i * 0.026, S.z + 0.147]);
  }
  cab.add(m.ink, box(0.17, 0.1, 0.006), [-0.66, 9.98, S.z + 0.147]);
  cab.add(m.button, box(0.13, 0.026, 0.004), [-0.66, 9.995, S.z + 0.152]);
  cab.add(m.drive, cylZ(0.009, 0.01, 16), [-0.715, 9.955, S.z + 0.152]);
  cab.add(m.turn, cylZ(0.034, 0.008, 24), [-0.5, 9.98, S.z + 0.148]);
  cab.add(m.stop, cylZ(0.024, 0.034, 24), [-0.5, 9.98, S.z + 0.162]);
  put(cab, "controller");

  const cableRun = new THREE.Mesh(
    hose(
      [
        [-0.52, 10.17, S.z - 0.05],
        [-0.48, 10.3, S.z - 0.06],
        [-0.2, 10.36, S.z - 0.08],
        [0.12, 10.26, S.z - 0.06],
        [0.3, 10.06, S.z - 0.03],
        [0.33, 9.95, S.z - 0.03],
      ],
      0.016,
      64,
    ),
    m.rubber,
  );
  cableRun.castShadow = true;
  root.add(cableRun);
  const cableRunCount = cableRun.geometry.index!.count;

  /* ---------- overspeed governor ---------- */

  const G = D.GOVERNOR;
  const gov = new Kit([G.x, G.y, G.z]);
  for (const dx of [-0.038, 0.038]) {
    gov.add(m.stop, box(0.008, 0.2, 0.15, 0.004), [G.x + dx, G.y - 0.06, G.z]);
  }
  gov.add(m.stop, box(0.2, 0.022, 0.2, 0.004), [G.x + 0.03, G.y - 0.165, G.z]);
  gov.add(m.ink, box(0.22, 0.11, 0.16, 0.006), [G.x + 0.12, G.y - 0.226, G.z]);
  gov.add(m.steel, cylX(0.02, 0.11, 20), [G.x, G.y, G.z]);
  const governor = put(gov, "governor");
  const govWheel = new Kit([G.x, G.y, G.z]);
  const small = { r: G.r, width: 0.034, grooves: 1, pitch: 0.022, holes: 5 };
  addWheel(govWheel, { paint: m.turn, steel: m.steel }, [G.x, G.y, G.z], small);
  const governorSpin = spin(governor, govWheel);

  const ten = new Kit([G.x, D.TENSION_Y, G.z]);
  ten.add(m.stop, box(0.075, 0.13, 0.22, 0.008), [G.x, D.TENSION_Y - 0.2, G.z]);
  for (const dx of [-0.032, 0.032]) {
    ten.add(m.ink, box(0.007, 0.2, 0.05, 0.002), [G.x + dx, D.TENSION_Y - 0.07, G.z]);
  }
  const tension = put(ten, "tension");
  const tenWheel = new Kit([G.x, D.TENSION_Y, G.z]);
  addWheel(tenWheel, { paint: m.turn, steel: m.steel }, [G.x, D.TENSION_Y, G.z], small);
  const tensionSpin = spin(tension, tenWheel);

  /* ---------- ropes ---------- */

  const ropes = new THREE.Group();
  root.add(ropes);
  const strand = (z: number) => {
    const material = ropeMaterial(m.rope, m.tex.rope);
    const k = new Kit();
    for (let i = 0; i < D.ROPES; i++) {
      k.add(material, new THREE.CylinderGeometry(D.ROPE_R, D.ROPE_R, 1, 8, 1, true), [ropeX(i), 0.5, 0]);
    }
    const g = k.build("ropes");
    g.position.z = z;
    ropes.add(g);
    return { group: g, map: material.map!, material };
  };
  const ropeCar = strand(0);
  const ropeCwt = strand(D.CWT_Z);

  const path = new THREE.CatmullRomCurve3(ropePath(), false, "centripetal");
  const pathLength = path.getLength();
  const topMaterial = ropeMaterial(m.rope, m.tex.rope);
  topMaterial.map!.rotation = Math.PI / 2;
  const ropeTop = Array.from({ length: D.ROPES }, (_, i) => {
    const geometry = new THREE.TubeGeometry(path, 90, D.ROPE_R, 8, false);
    const mesh = new THREE.Mesh(geometry, topMaterial);
    mesh.position.x = ropeX(i);
    mesh.castShadow = true;
    ropes.add(mesh);
    return { mesh, count: geometry.index!.count };
  });
  topMaterial.map!.repeat.set(1, pathLength / ROPE_TILE);

  const governorRope = new Kit([G.x, D.TENSION_Y, G.z]);
  for (const s of SIDES) {
    governorRope.add(m.rail, cylY(0.0045, G.y - D.TENSION_Y, 6), [
      G.x,
      (G.y + D.TENSION_Y) / 2,
      G.z + s * G.r,
    ]);
  }
  const govRope = put(governorRope, "governorRope");

  /* ---------- counterweight ---------- */

  const frame = new Kit([0, 1.05, 0]);
  for (const s of SIDES) {
    frame.add(m.ink, box(0.05, 2.1, 0.12, 0.006), [s * 0.455, 1.05, 0]);
    for (const y of [0.1, 2.0]) {
      for (const z of [-0.022, 0.022]) frame.add(m.steel, box(0.075, 0.12, 0.024), [s * 0.515, y, z]);
    }
  }
  frame.add(m.ink, box(0.96, 0.14, 0.12, 0.006), [0, 2.03, 0]);
  frame.add(m.ink, box(0.96, 0.12, 0.12, 0.006), [0, 0.06, 0]);
  frame.add(m.steel, box(0.24, 0.022, 0.11), [0, 2.11, 0]);
  for (let i = 0; i < D.ROPES; i++) {
    frame.add(m.steel, cylY(0.0105, 0.12, 12, 0.015), [ropeX(i), 2.18, 0]);
  }
  put(frame, "cwtFrame", cwt);
  for (let i = 0; i < D.CWT_BLOCKS; i++) {
    const y = 0.197 + i * 0.151;
    const k = new Kit([0, y, 0]);
    k.add(m.cast, box(0.852, 0.146, 0.136, 0.01), [0, y, 0]);
    k.add(m.rubber, box(0.13, 0.024, 0.138, 0.004), [0, y + 0.034, 0]);
    put(k, `block${i}`, cwt);
  }

  /* ---------- car frame ---------- */

  const channels = (k: Kit, y: number) => {
    for (const s of SIDES) {
      k.add(m.ink, box(1.48, 0.16, 0.012), [0, y, s * 0.076]);
      for (const f of SIDES) {
        k.add(m.ink, box(1.48, 0.012, 0.05), [0, y + f * 0.074, s * 0.1]);
      }
    }
  };
  const rollers = (k: Kit, y: number) => {
    for (const s of SIDES) {
      k.add(m.ink, box(0.11, 0.014, 0.21), [s * 0.77, y - 0.062, 0]);
      const wheel = (axis: "x" | "z", p: V3) => {
        const cyl = axis === "x" ? cylX : cylZ;
        k.add(m.rubber, cyl(0.043, 0.03, 28), p);
        k.add(m.turn, cyl(0.031, 0.036, 28), p);
        k.add(m.steel, cyl(0.01, 0.044, 6), p);
      };
      wheel("z", [s * 0.733, y, 0]);
      wheel("x", [s * 0.802, y, 0.054]);
      wheel("x", [s * 0.802, y, -0.054]);
    }
  };

  const crosshead = new Kit([0, 2.62, 0]);
  channels(crosshead, 2.62);
  crosshead.add(m.steel, box(0.28, 0.024, 0.25), [0, 2.713, 0]);
  for (let i = 0; i < D.ROPES; i++) {
    crosshead.add(m.steel, cylY(0.0105, 0.13, 12, 0.016), [ropeX(i), 2.785, 0]);
  }
  rollers(crosshead, 2.79);
  put(crosshead, "crosshead", car);

  for (const s of SIDES) {
    const k = new Kit([s * 0.685, 1.185, 0]);
    k.add(m.ink, box(0.012, 3.03, 0.135), [s * 0.656, 1.185, 0]);
    for (const z of SIDES) k.add(m.ink, box(0.056, 3.03, 0.012), [s * 0.684, 1.185, z * 0.061]);
    put(k, `upright${sideName(s)}`, car);
  }

  const plank = new Kit([0, -0.27, 0]);
  channels(plank, -0.27);
  for (const x of [-0.4, 0.4]) plank.add(m.rubber, cylY(0.045, 0.07, 24), [x, -0.155, 0]);
  rollers(plank, -0.56);
  put(plank, "plank", car);

  for (const s of SIDES) {
    const k = new Kit([s * 0.8, -0.42, 0]);
    k.add(m.stop, box(0.04, 0.14, 0.15, 0.006), [s * 0.742, -0.42, 0]);
    for (const z of SIDES) {
      k.add(m.stop, box(0.1, 0.14, 0.052, 0.006), [s * 0.808, -0.42, z * 0.05]);
      k.add(m.rail, box(0.05, 0.1, 0.01, 0.002), [s * 0.806, -0.42, z * 0.018]);
      k.add(m.steel, cylZ(0.012, 0.016, 6), [s * 0.808, -0.385, z * 0.08]);
      k.add(m.steel, cylZ(0.012, 0.016, 6), [s * 0.808, -0.455, z * 0.08]);
    }
    if (s > 0) {
      k.add(m.stop, rod([0.8, -0.37, 0.07], [0.8, -0.32, G.z - G.r], 0.009), [0, 0, 0]);
      k.add(m.stop, box(0.034, 0.06, 0.034), [0.8, -0.32, G.z - G.r]);
    }
    put(k, `safety${sideName(s)}`, car);
  }

  /* Brace rods hang from the uprights until the platform is in, then swing out to its corners. */
  const HANG = Math.atan2(0.55, 1.05);
  const braces = SIDES.flatMap((s) => {
    const upright = parts.get(`upright${sideName(s)}`)!;
    return SIDES.map((z) => {
      const pivot: V3 = [s * 0.708, 0.98, z * 0.05];
      const k = new Kit(pivot);
      k.add(m.steel, rod(pivot, [s * 0.638, -0.07, z * 0.6], 0.0095));
      k.add(m.steel, box(0.012, 0.07, 0.07), [s * 0.629, -0.07, z * 0.6]);
      k.add(m.steel, cylX(0.014, 0.024, 6), pivot);
      const g = k.build("brace");
      g.position.sub(upright.position);
      upright.add(g);
      return { g, hang: z * HANG };
    });
  });
  function setBraces(k: number) {
    for (const b of braces) b.g.rotation.x = b.hang * (1 - k);
  }

  /* ---------- cabin ---------- */

  const platform = new Kit([0, -0.06, 0]);
  for (const s of SIDES) {
    platform.add(m.ink, box(0.05, 0.09, 1.38), [s * 0.595, -0.075, 0]);
    platform.add(m.ink, box(1.14, 0.09, 0.05), [0, -0.075, s * 0.665]);
    platform.add(m.ink, box(1.14, 0.07, 0.04), [0, -0.075, s * 0.24]);
  }
  platform.add(m.steel, box(1.24, 0.02, 1.4), [0, -0.02, 0]);
  platform.add(m.floor, box(1.18, 0.012, 1.34, 0.002), [0, -0.004, 0]);
  platform.add(m.aluminium, box(1.22, 0.03, 0.05), [0, -0.012, 0.745]);
  for (const z of [0.738, 0.752]) platform.add(m.rubber, box(1.1, 0.004, 0.005, 0.001), [0, 0.0025, z]);
  platform.add(m.sheet, box(0.96, 0.6, 0.006), [0, -0.33, 0.764]);
  put(platform, "platform", car);

  const wallBack = new Kit([0, 1.12, -0.675]);
  wallBack.add(m.sheet, box(1.24, 2.24, 0.014), [0, 1.12, -0.694]);
  const slats = 31;
  for (let i = 0; i < slats; i++) {
    const x = (i - (slats - 1) / 2) * 0.0376;
    wallBack.add(
      m.wall,
      new THREE.CylinderGeometry(0.0182, 0.0182, 2.12, 10, 1, true, -Math.PI / 2, Math.PI),
      [x, 1.16, -0.687],
    );
  }
  wallBack.add(m.steel, box(1.18, 0.1, 0.022), [0, 0.05, -0.676]);
  wallBack.add(m.steel, cylX(0.017, 0.98, 20), [0, 0.92, -0.6]);
  for (const x of [-0.38, 0.38]) wallBack.add(m.steel, cylZ(0.009, 0.08, 12), [x, 0.92, -0.638]);
  put(wallBack, "wallBack", car);

  for (const s of SIDES) {
    const x = s * 0.605;
    const k = new Kit([x, 1.12, 0]);
    for (const z of SIDES) k.add(m.steel, box(0.03, 2.24, 0.05), [x, 1.12, z * 0.655]);
    k.add(m.steel, box(0.03, 0.09, 1.27), [x, 2.195, 0]);
    k.add(m.steel, box(0.03, 0.16, 1.27), [x, 0.08, 0]);
    k.add(m.glass, box(0.01, 1.99, 1.27, 0.002), [x, 1.155, 0]);
    const rail = s < 0 ? { z: -0.17, len: 0.78 } : { z: 0, len: 1.08 };
    k.add(m.steel, cylZ(0.016, rail.len, 20), [s * 0.54, 0.92, rail.z]);
    for (const e of SIDES) {
      k.add(m.steel, cylX(0.008, 0.06, 12), [s * 0.57, 0.92, rail.z + e * (rail.len / 2 - 0.12)]);
    }
    if (s < 0) {
      k.add(m.steel, box(0.028, 1.56, 0.262, 0.004), [-0.576, 1.22, 0.43]);
      k.add(m.cop, new THREE.PlaneGeometry(0.256, 1.55), [-0.5615, 1.22, 0.43], [0, Math.PI / 2, 0]);
    }
    put(k, `wall${sideName(s)}`, car);
  }

  const front = new Kit([0, 1.12, 0.675]);
  for (const s of SIDES) front.add(m.sheet, box(0.165, 2.24, 0.03), [s * 0.5375, 1.12, 0.678]);
  front.add(m.sheet, box(0.91, 0.14, 0.03), [0, 2.17, 0.678]);
  put(front, "front", car);

  const ceiling = new Kit([0, 2.3, 0]);
  ceiling.add(m.sheet, box(1.24, 0.08, 1.4, 0.006), [0, 2.285, 0]);
  ceiling.add(m.light, box(0.92, 0.012, 1.06, 0.002), [0, 2.243, 0]);
  ceiling.add(m.steel, box(0.44, 0.016, 0.4), [-0.3, 2.331, 0.42]);
  ceiling.add(m.rubber, box(0.12, 0.014, 0.02), [-0.3, 2.344, 0.32]);
  ceiling.add(m.cabinet, box(0.2, 0.13, 0.14, 0.008), [-0.42, 2.39, -0.45]);
  ceiling.add(m.stop, cylY(0.026, 0.03, 24), [-0.42, 2.468, -0.45]);
  ceiling.add(m.steel, cylY(0.115, 0.06, 40), [0.32, 2.355, -0.42]);
  ceiling.add(m.rubber, cylY(0.092, 0.008, 40), [0.32, 2.387, -0.42]);
  ceiling.add(m.steel, cylY(0.03, 0.012, 24), [0.32, 2.394, -0.42]);
  for (let i = 0; i < 4; i++) {
    ceiling.add(m.steel, box(0.19, 0.006, 0.008, 0.001), [0.32, 2.393, -0.42], [0, (i * Math.PI) / 4, 0]);
  }
  put(ceiling, "ceiling", car);

  const operator = new Kit([0, 2.36, 0.73]);
  operator.add(m.sheet, box(1.62, 0.21, 0.012), [0, 2.355, 0.712]);
  operator.add(m.steel, box(1.58, 0.018, 0.02), [0, 2.285, 0.73]);
  for (const s of SIDES) {
    operator.add(m.turn, cylZ(0.047, 0.022, 32), [s * 0.7, 2.38, 0.732]);
    operator.add(m.steel, cylZ(0.012, 0.03, 6), [s * 0.7, 2.38, 0.735]);
    operator.add(m.rubber, box(1.4, 0.007, 0.016, 0.001), [0, 2.38 + s * 0.048, 0.732]);
    operator.add(m.ink, box(0.05, 0.12, 0.09), [s * 0.4, 2.375, 0.662]);
  }
  operator.add(m.drive, cylZ(0.06, 0.17, 32), [0.7, 2.38, 0.62]);
  operator.add(m.rubber, cylZ(0.045, 0.02, 24), [0.7, 2.38, 0.528]);
  put(operator, "operator", car);

  const carDoors = SIDES.map((s) => {
    const outer = put(new Kit([s * 0.2285, 1.045, 0.75]), `carDoor${sideName(s)}`, car);
    const k = new Kit([s * 0.2285, 1.045, 0.75]);
    k.add(m.sheet, box(0.452, 2.08, 0.026), [s * 0.2285, 1.045, 0.75]);
    k.add(m.rubber, box(0.007, 2.08, 0.028, 0.001), [s * 0.0045, 1.045, 0.75]);
    k.add(m.steel, box(0.3, 0.18, 0.008), [s * 0.2285, 2.16, 0.742]);
    for (const e of SIDES) k.add(m.turn, cylZ(0.022, 0.016, 24), [s * 0.2285 + e * 0.1, 2.316, 0.742]);
    const inner = k.build("panel");
    inner.position.set(0, 0, 0);
    outer.add(inner);
    return inner;
  });

  /* ---------- landings ---------- */

  const landingDoors = D.FLOORS.map((y, f) => {
    const e = new Kit([0, y + 1.2, 0.9]);
    for (const s of SIDES) {
      e.add(m.sheet, box(0.11, 2.3, 0.07, 0.006), [s * 0.507, y + 1.15, 0.9]);
      e.add(m.turn, cylZ(0.022, 0.014, 24), [s * 0.5, y + 2.25, 0.815]);
    }
    e.add(m.sheet, box(1.124, 0.21, 0.07, 0.006), [0, y + 2.2, 0.9]);
    e.add(m.aluminium, box(1.22, 0.03, 0.08), [0, y - 0.012, 0.836]);
    e.add(m.steel, box(1.86, 0.17, 0.01), [0, y + 2.24, 0.8]);
    e.add(m.steel, box(1.84, 0.016, 0.018), [0, y + 2.18, 0.814]);
    e.add(m.rubber, box(0.2, 0.132, 0.008), [0, y + 2.2, 0.936]);
    e.add(m.indicator, new THREE.PlaneGeometry(0.17, 0.1177), [0, y + 2.2, 0.941]);
    e.add(m.steel, box(0.062, 0.2, 0.01, 0.004), [0.507, y + 1.08, 0.939]);
    e.add(m.button, cylZ(0.017, 0.008, 28), [0.507, y + 1.11, 0.946]);
    e.add(m.steel, cylZ(0.0115, 0.01, 28), [0.507, y + 1.11, 0.947]);
    put(e, `entrance${f}`);

    return SIDES.map((s) => {
      const origin: V3 = [s * 0.2285, y + 1.045, 0.835];
      const outer = put(new Kit(origin), `landingDoor${f}${sideName(s)}`);
      const k = new Kit(origin);
      k.add(m.doorEdge, box(0.452, 2.08, 0.028), origin);
      const face = new THREE.PlaneGeometry(0.448, 2.076);
      const uv = face.attributes.uv as THREE.BufferAttribute;
      for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * 0.5 + (s > 0 ? 0.5 : 0));
      k.add(m.doors[f], face, [origin[0], origin[1], 0.8495]);
      k.add(m.steel, box(0.3, 0.12, 0.007), [origin[0], y + 2.13, 0.826]);
      const inner = k.build("panel");
      inner.position.set(0, 0, 0);
      outer.add(inner);
      return inner;
    });
  });

  /* ---------- travelling cable ---------- */

  const C = D.CABLE;
  const cable = new THREE.Group();
  root.add(cable);
  parts.set("cable", cable);
  const strip = () => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.014, 1, 0.055).translate(0, 0.5, 0), m.rubber);
    mesh.castShadow = true;
    cable.add(mesh);
    return mesh;
  };
  const cableCar = strip();
  const cableWall = strip();
  cableCar.position.set(C.x - C.r * 2, 0, C.z);
  cableWall.position.set(C.x, 0, C.z);
  const bendShape = new THREE.Shape();
  bendShape.absarc(0, 0, C.r + 0.007, Math.PI, Math.PI * 2, false);
  bendShape.absarc(0, 0, C.r - 0.007, Math.PI * 2, Math.PI, true);
  const bend = new THREE.Mesh(
    new THREE.ExtrudeGeometry(bendShape, { depth: 0.055, bevelEnabled: false, curveSegments: 28 }),
    m.rubber,
  );
  bend.position.set(C.x - C.r, 0, C.z - 0.0275);
  bend.castShadow = true;
  const junction = new Kit([C.x, C.junction, C.z])
    .add(m.cabinet, box(0.1, 0.18, 0.16, 0.008), [C.x + 0.055, C.junction + 0.06, C.z])
    .build("junction");
  cable.add(bend, junction);
  const cableLength = C.carDrop + C.junction + 1.9;

  /* ---------- cabin light ---------- */

  const halo = new THREE.Sprite(m.glow);
  halo.scale.set(3.6, 4.4, 1);
  halo.position.set(0, 1.15, -0.95);
  halo.renderOrder = -1;
  /* A little light in the air in front of the cabin, the way a lens would catch it. */
  const haze = new THREE.Sprite(m.haze);
  haze.scale.set(3.4, 4.2, 1);
  haze.position.set(0, 1.2, 0);
  haze.renderOrder = 5;
  car.add(halo, haze);
  const lamp = new THREE.PointLight("#ffe0b5", 0, 6.5, 1.6);
  lamp.position.set(0, 1.95, 0.05);
  const spill = new THREE.PointLight("#ffd29a", 0, 4.2, 1.9);
  // Keep the reflection of the warm bounce inside the opening as the leaves part.
  spill.position.set(-0.18, 1.4, 1.35);
  car.add(lamp, spill);

  /* ---------- motion ---------- */

  const state = { carY: 0, cwtY: 0, carRope: 1, cwtRope: 1, topRope: 1 };

  function layRopes() {
    const carHitch = state.carY + D.CAR_HITCH;
    const cwtHitch = state.cwtY + D.CWT_HITCH;
    const carLen = Math.max(0.001, (S.y - carHitch) * state.carRope);
    const cwtLen = Math.max(0.001, (V.y - cwtHitch) * state.cwtRope);

    ropeCar.group.visible = state.carRope > 0.002;
    ropeCar.group.position.y = S.y - carLen;
    ropeCar.group.scale.y = carLen;
    ropeCar.map.repeat.set(1, carLen / ROPE_TILE);
    ropeCar.map.offset.y = (S.y - carLen - carHitch) / ROPE_TILE;

    ropeCwt.group.visible = state.cwtRope > 0.002;
    ropeCwt.group.position.y = cwtHitch;
    ropeCwt.group.scale.y = cwtLen;
    ropeCwt.map.repeat.set(1, cwtLen / ROPE_TILE);

    topMaterial.map!.offset.y = state.carY / ROPE_TILE;
    for (const r of ropeTop) {
      r.mesh.visible = state.topRope > 0.002;
      r.mesh.geometry.setDrawRange(0, Math.ceil((r.count * state.topRope) / 48) * 48);
    }
  }

  /** Put the car (and everything roped to it) at a height. The counterweight can be overridden. */
  function setCar(y: number, cwtOverride?: number) {
    state.carY = y;
    state.cwtY = cwtOverride ?? D.CWT_BASE + (D.TRAVEL - y);
    car.position.y = y;
    cwt.position.y = state.cwtY;
    const turn = -(cwtOverride === undefined ? y : D.CWT_BASE + D.TRAVEL - state.cwtY) / S.r;
    sheaveSpin.rotation.x = turn;
    diverterSpin.rotation.x = (turn * S.r) / V.r;
    governorSpin.rotation.x = y / G.r;
    tensionSpin.rotation.x = y / G.r;

    layRopes();
  }

  function setRopes(carRope: number, topRope: number, cwtRope: number) {
    state.carRope = carRope;
    state.topRope = topRope;
    state.cwtRope = cwtRope;
    layRopes();
  }

  /** Run the motor cable from the cabinet to the terminal box. */
  function setCableRun(k: number) {
    cableRun.visible = k > 0.002;
    cableRun.geometry.setDrawRange(0, Math.ceil((cableRunCount * k) / 48) * 48);
  }

  /** The travelling cable drops from its box on the wall, then its free end comes up to the car. */
  function setTravellingCable(k: number) {
    const wall = Math.min(1, k / 0.6);
    const up = Math.max(0, (k - 0.6) / 0.4);
    const low = (state.carY + C.carDrop + C.junction - cableLength) / 2;
    cable.visible = k > 0.002;
    bend.visible = up > 0;
    cableCar.visible = up > 0;
    cableWall.position.y = C.junction - (C.junction - low) * wall;
    cableWall.scale.y = Math.max(0.01, (C.junction - low) * wall);
    cableCar.position.y = low;
    cableCar.scale.y = Math.max(0.01, (state.carY + C.carDrop - low) * up);
    bend.position.y = low;
  }

  /** open: 0 closed, 1 open. Landing doors only move at the floor the car is standing at. */
  function setDoors(open: number, floor: number) {
    const x = open * 0.45;
    carDoors[0].position.x = -x;
    carDoors[1].position.x = x;
    landingDoors.forEach((pair, f) => {
      const k = f === floor ? x : 0;
      pair[0].position.x = -k;
      pair[1].position.x = k;
    });
  }

  function setPower(cabin: number, doorsOpen: number) {
    m.light.emissiveIntensity = cabin * 2.6;
    m.button.emissiveIntensity = cabin * 1.6;
    m.indicator.emissiveIntensity = 0.25 + cabin * 1.5;
    m.cop.emissiveIntensity = 0.15 + cabin * 1.6;
    m.glow.opacity = cabin * (0.3 + doorsOpen * 0.12);
    m.haze.opacity = cabin * 0.075;
    lamp.intensity = cabin * 5.2;
    spill.intensity = cabin * doorsOpen * 2.35;
  }

  function setIndicator(label: string, arrow: Arrow) {
    m.tex.indicator.set(label, arrow);
  }

  function dispose() {
    root.traverse((o) => {
      if (o instanceof THREE.Mesh) o.geometry.dispose();
    });
    for (const r of [ropeCar, ropeCwt]) {
      r.map.dispose();
      r.material.dispose();
    }
    topMaterial.map!.dispose();
    topMaterial.dispose();
  }

  setCar(0);
  setDoors(0, 0);
  setPower(0, 0);

  return {
    root,
    car,
    cwt,
    parts,
    govRope,
    halo,
    setCar,
    setRopes,
    setCableRun,
    setTravellingCable,
    setBraces,
    setDoors,
    setPower,
    setIndicator,
    dispose,
    state,
  };
}

export type Lift = ReturnType<typeof createLift>;

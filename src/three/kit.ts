import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

export type V3 = [number, number, number];

const KEEP = new Set(["position", "normal", "uv"]);

/** Make any geometry mergeable: no index, no groups, only position / normal / uv. */
function flatten(source: THREE.BufferGeometry) {
  const g = source.index ? source.toNonIndexed() : source.clone();
  for (const name of Object.keys(g.attributes)) {
    if (!KEEP.has(name)) g.deleteAttribute(name);
  }
  g.clearGroups();
  return g;
}

/**
 * Lay a texture over a part at its real size, whatever the part's shape: every triangle takes
 * its coordinates from the plane it faces. `tile` is the size of one repeat in metres.
 */
function projectUv(g: THREE.BufferGeometry, tile: number, shift: number) {
  const p = g.attributes.position;
  const n = g.attributes.normal;
  const uv = g.attributes.uv;
  for (let i = 0; i < p.count; i += 3) {
    const nx = Math.abs(n.getX(i) + n.getX(i + 1) + n.getX(i + 2));
    const ny = Math.abs(n.getY(i) + n.getY(i + 1) + n.getY(i + 2));
    const nz = Math.abs(n.getZ(i) + n.getZ(i + 1) + n.getZ(i + 2));
    for (let k = i; k < i + 3; k++) {
      const x = p.getX(k);
      const y = p.getY(k);
      const z = p.getZ(k);
      if (nx > ny && nx > nz) uv.setXY(k, z / tile + shift, y / tile);
      else if (ny > nz) uv.setXY(k, x / tile + shift, z / tile);
      else uv.setXY(k, x / tile + shift, y / tile);
    }
  }
}

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _p = new THREE.Vector3();
const _s = new THREE.Vector3();

/**
 * Collects geometry per material and bakes it into one mesh per material.
 * Positions are given in the parent's space; `origin` becomes the pivot of the part.
 */
export class Kit {
  private buckets = new Map<THREE.Material, THREE.BufferGeometry[]>();
  private origin: V3;
  private count = 0;

  constructor(origin: V3 = [0, 0, 0]) {
    this.origin = origin;
  }

  add(material: THREE.Material, geometry: THREE.BufferGeometry, p: V3 = [0, 0, 0], r: V3 = [0, 0, 0]) {
    const g = flatten(geometry);
    _q.setFromEuler(_e.set(r[0], r[1], r[2]));
    _p.set(p[0] - this.origin[0], p[1] - this.origin[1], p[2] - this.origin[2]);
    g.applyMatrix4(_m.compose(_p, _q, _s.set(1, 1, 1)));
    const tile = material.userData.tile as number | undefined;
    if (tile) {
      g.translate(this.origin[0], this.origin[1], this.origin[2]);
      projectUv(g, tile, material.userData.loose ? (this.count++ * 0.37) % 1 : 0);
      g.translate(-this.origin[0], -this.origin[1], -this.origin[2]);
    }
    const list = this.buckets.get(material);
    if (list) list.push(g);
    else this.buckets.set(material, [g]);
    return this;
  }

  build(name: string) {
    const group = new THREE.Group();
    group.name = name;
    group.position.set(...this.origin);
    for (const [material, list] of this.buckets) {
      const geometry = list.length === 1 ? list[0] : mergeGeometries(list, false);
      if (!geometry) continue;
      if (list.length > 1) list.forEach((g) => g.dispose());
      geometry.computeBoundingSphere();
      const mesh = new THREE.Mesh(geometry, material);
      mesh.castShadow = !material.transparent;
      mesh.receiveShadow = true;
      group.add(mesh);
    }
    return group;
  }
}

/* ---------- primitives ---------- */

export const box = (w: number, h: number, d: number, r = 0.004) =>
  new RoundedBoxGeometry(w, h, d, 1, Math.min(r, w / 2.01, h / 2.01, d / 2.01));

export const cylY = (r: number, h: number, seg = 32, r2 = r) => new THREE.CylinderGeometry(r, r2, h, seg);

export const cylX = (r: number, h: number, seg = 32, r2 = r) =>
  new THREE.CylinderGeometry(r, r2, h, seg).rotateZ(-Math.PI / 2);

export const cylZ = (r: number, h: number, seg = 32, r2 = r) =>
  new THREE.CylinderGeometry(r, r2, h, seg).rotateX(Math.PI / 2);

/** Straight round bar between two points. */
export function rod(a: V3, b: V3, r: number, seg = 10) {
  const from = new THREE.Vector3(...a);
  const to = new THREE.Vector3(...b);
  const dir = to.clone().sub(from);
  const len = dir.length();
  const g = new THREE.CylinderGeometry(r, r, len, seg);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  g.applyQuaternion(q);
  g.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
  return g;
}

/** Extrude a cross-section along +Y, starting at y = 0. Shape y maps to world -z. */
export function extrudeY(shape: THREE.Shape, length: number) {
  return new THREE.ExtrudeGeometry(shape, {
    depth: length,
    bevelEnabled: false,
    curveSegments: 4,
  }).rotateX(-Math.PI / 2);
}

/** Extrude a cross-section along X, centred. Shape x maps to world -z, shape y stays up. */
export function extrudeX(shape: THREE.Shape, length: number) {
  return new THREE.ExtrudeGeometry(shape, {
    depth: length,
    bevelEnabled: false,
    curveSegments: 4,
  })
    .translate(0, 0, -length / 2)
    .rotateY(Math.PI / 2);
}

/** T-section guide rail. Back of the flange sits on x = 0, the blade points to +x. */
export function railShape(flange: number, depth: number, blade: number) {
  const f = flange / 2;
  const b = blade / 2;
  const t = depth * 0.16;
  const s = new THREE.Shape();
  s.moveTo(0, -f);
  s.lineTo(t * 0.8, -f);
  s.lineTo(t * 1.25, -b * 1.7);
  s.lineTo(depth * 0.42, -b * 0.72);
  s.lineTo(depth * 0.52, -b);
  s.lineTo(depth, -b);
  s.lineTo(depth, b);
  s.lineTo(depth * 0.52, b);
  s.lineTo(depth * 0.42, b * 0.72);
  s.lineTo(t * 1.25, b * 1.7);
  s.lineTo(t * 0.8, f);
  s.lineTo(0, f);
  s.closePath();
  return s;
}

export function iBeamShape(h: number, w: number, web: number, flange: number) {
  const s = new THREE.Shape();
  const x = w / 2;
  const y = h / 2;
  const k = web / 2;
  s.moveTo(-x, -y);
  s.lineTo(x, -y);
  s.lineTo(x, -y + flange);
  s.lineTo(k, -y + flange);
  s.lineTo(k, y - flange);
  s.lineTo(x, y - flange);
  s.lineTo(x, y);
  s.lineTo(-x, y);
  s.lineTo(-x, y - flange);
  s.lineTo(-k, y - flange);
  s.lineTo(-k, -y + flange);
  s.lineTo(-x, -y + flange);
  s.closePath();
  return s;
}

/** Wheel web: a disc with a ring of round holes, thickness along X. */
export function spokedDisc(r: number, holeR: number, holeAt: number, holes: number, t: number) {
  const s = new THREE.Shape();
  s.absarc(0, 0, r, 0, Math.PI * 2, false);
  for (let i = 0; i < holes; i++) {
    const a = (i / holes) * Math.PI * 2;
    const h = new THREE.Path();
    h.absarc(Math.cos(a) * holeAt, Math.sin(a) * holeAt, holeR, 0, Math.PI * 2, true);
    s.holes.push(h);
  }
  return new THREE.ExtrudeGeometry(s, {
    depth: t,
    bevelEnabled: true,
    bevelSize: 0.004,
    bevelThickness: 0.004,
    bevelSegments: 1,
    curveSegments: 20,
  })
    .translate(0, 0, -t / 2)
    .rotateY(Math.PI / 2);
}

/** Coil spring standing on y = 0. */
export function spring(radius: number, height: number, turns: number, wire: number) {
  class Helix extends THREE.Curve<THREE.Vector3> {
    getPoint(t: number, out = new THREE.Vector3()) {
      const a = t * turns * Math.PI * 2;
      return out.set(Math.cos(a) * radius, wire + t * (height - wire * 2), Math.sin(a) * radius);
    }
  }
  return new THREE.TubeGeometry(new Helix(), Math.round(turns * 22), wire, 8, false);
}

export function hose(points: V3[], r: number, seg = 40) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
  return new THREE.TubeGeometry(curve, seg, r, 8, false);
}

/** Grooved wheel (traction sheave, diverter, governor). Axis along X, centred on the origin. */
export function addWheel(
  kit: Kit,
  mats: { paint: THREE.Material; steel: THREE.Material },
  at: V3,
  o: { r: number; width: number; grooves: number; pitch: number; holes: number },
) {
  const { r, width, grooves, pitch, holes } = o;
  const [x, y, z] = at;
  const groove = r * 0.955;
  kit.add(mats.steel, cylX(groove, width, 56), at);
  for (let i = 0; i <= grooves; i++) {
    const w = pitch * 0.42;
    kit.add(mats.steel, cylX(r, w, 56), [x + (i - grooves / 2) * pitch, y, z]);
  }
  for (const side of [-1, 1]) {
    kit.add(mats.paint, cylX(r * 1.035, 0.013, 56), [x + (side * width) / 2, y, z]);
    kit.add(mats.paint, cylX(r * 0.33, 0.02, 32), [x + side * (width / 2 + 0.012), y, z]);
  }
  kit.add(mats.paint, spokedDisc(r * 0.94, r * 0.17, r * 0.6, holes, width + 0.018), at);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.3;
    for (const side of [-1, 1]) {
      kit.add(mats.steel, cylX(r * 0.042, 0.014, 6), [
        x + side * (width / 2 + 0.026),
        y + Math.sin(a) * r * 0.23,
        z + Math.cos(a) * r * 0.23,
      ]);
    }
  }
}

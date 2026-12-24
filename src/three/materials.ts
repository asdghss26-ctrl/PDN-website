import * as THREE from "three";
import type { Assets } from "./assets";
import { createTextures } from "./textures";

/** The colour code of the model. The same four values are used across the page. */
export const PAINT = {
  drive: "#23735a", // green: anything that drives
  turn: "#f5b417", // yellow: anything that turns
  stop: "#cf3f26", // red: anything that stops the lift
  ink: "#17332c", // structure that carries the car
  door: "#1d4d3f",
  figure: "#d9e6da",
};

export const FINISHES = [
  { id: "oak", name: "Oak slats", swatch: "#c39258", color: "#ffeedd", metalness: 0, roughness: 0.58 },
  {
    id: "bronze",
    name: "Dark bronze",
    swatch: "#7a4e33",
    color: "#8a5638",
    metalness: 0.85,
    roughness: 0.34,
  },
  {
    id: "lacquer",
    name: "Green lacquer",
    swatch: "#1c5f4b",
    color: "#12473a",
    metalness: 0,
    roughness: 0.16,
  },
  { id: "steel", name: "Brushed steel", swatch: "#bcc5c1", color: "#a9b2ae", metalness: 1, roughness: 0.4 },
] as const;

export type FinishId = (typeof FINISHES)[number]["id"];

/** Real-world size of one repeat of the texture, in metres. `loose` shifts it from piece to piece. */
function sized<T extends THREE.Material>(material: T, tile: number, loose = true) {
  material.userData.tile = tile;
  material.userData.loose = loose;
  return material;
}

/** Painted steel that has been handled: the paint is thin on the edges and the metal shows through. */
function worn<T extends THREE.MeshStandardMaterial>(material: T) {
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vFacing;")
      .replace("#include <beginnormal_vertex>", "#include <beginnormal_vertex>\nvFacing = objectNormal;");
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vFacing;")
      .replace(
        "#include <metalnessmap_fragment>",
        `#include <metalnessmap_fragment>
        vec3 facing = abs(normalize(vFacing));
        float edge = 1.0 - max(max(facing.x, facing.y), facing.z);
        float rub = texture2D(roughnessMap, vRoughnessMapUv * 2.3).g;
        float bare = smoothstep(0.1, 0.24, edge * (0.45 + rub * 0.9));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.42, 0.44, 0.43), bare * 0.72);
        metalnessFactor = mix(metalnessFactor, 0.85, bare);
        roughnessFactor = mix(roughnessFactor, 0.36, bare);`,
      );
  };
  return material;
}

export function createMaterials(assets: Assets) {
  const tex = createTextures(PAINT.door, PAINT.figure);

  const paint = (color: string, roughness = 0.4) =>
    sized(
      new THREE.MeshPhysicalMaterial({
        color,
        roughness: roughness * 1.3,
        roughnessMap: tex.smudges,
        metalness: 0,
        clearcoat: 0.35,
        clearcoatRoughness: 0.3,
      }),
      0.8,
    );

  const matte = (color: string, roughness = 0.8) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness: 0 });

  const metal = (color: string, roughness: number, metalness = 1) =>
    sized(
      new THREE.MeshStandardMaterial({
        color,
        roughness: roughness * 1.35,
        roughnessMap: tex.smudges,
        metalness,
        envMapIntensity: 1.75,
      }),
      0.55,
    );

  const oak = FINISHES[0];

  const m = {
    drive: paint(PAINT.drive),
    turn: paint(PAINT.turn, 0.36),
    stop: paint(PAINT.stop, 0.38),
    ink: sized(
      worn(
        new THREE.MeshStandardMaterial({
          color: PAINT.ink,
          roughness: 0.62,
          roughnessMap: tex.smudges,
          metalness: 0,
        }),
      ),
      0.8,
    ),
    cabinet: paint("#cfdad1", 0.5),

    rail: metal("#e6ebe8", 0.24),
    steel: metal("#dbe1de", 0.32),
    sheet: sized(
      new THREE.MeshStandardMaterial({
        color: "#eef1ef",
        metalness: 1,
        roughness: 0.4,
        roughnessMap: tex.brushed,
        bumpMap: tex.brushed,
        bumpScale: 0.3,
        envMapIntensity: 1.8,
      }),
      0.6,
    ),
    cast: sized(
      new THREE.MeshStandardMaterial({
        color: "#8d9692",
        metalness: 0.35,
        roughness: 0.78,
        roughnessMap: tex.smudges,
        map: tex.speckle,
      }),
      0.5,
    ),
    rope: new THREE.MeshStandardMaterial({ color: "#ffffff", metalness: 0.75, roughness: 0.42 }),
    concrete: sized(
      new THREE.MeshStandardMaterial({
        map: assets.concrete,
        normalMap: assets.concreteNormal,
        normalScale: new THREE.Vector2(2.2, 2.2),
        roughness: 0.93,
      }),
      2.5,
      false,
    ),
    rubber: matte("#161d1b", 0.75),
    line: new THREE.MeshStandardMaterial({
      color: "#fff4c8",
      roughness: 0.6,
      emissive: "#fff4c8",
      emissiveIntensity: 0.25,
    }),
    brass: metal("#c79a4b", 0.26),
    floor: new THREE.MeshStandardMaterial({ map: tex.terrazzo, roughness: 0.42 }),
    wall: sized(
      new THREE.MeshStandardMaterial({
        color: oak.color,
        metalness: oak.metalness,
        roughness: oak.roughness,
        map: assets.oak,
      }),
      0.62,
    ),
    glass: new THREE.MeshPhysicalMaterial({
      color: "#dff3ea",
      metalness: 0,
      roughness: 0.04,
      transparent: true,
      opacity: 0.16,
      side: THREE.DoubleSide,
      depthWrite: false,
      envMapIntensity: 1.6,
    }),
    light: new THREE.MeshStandardMaterial({
      color: "#f3f4ec",
      emissive: "#ffe6bf",
      emissiveIntensity: 0,
      roughness: 0.6,
    }),
    button: new THREE.MeshStandardMaterial({
      color: "#f4f1e4",
      emissive: "#ffb21f",
      emissiveIntensity: 0,
      roughness: 0.4,
    }),
    indicator: new THREE.MeshStandardMaterial({
      map: tex.indicator.texture,
      emissiveMap: tex.indicator.texture,
      emissive: "#ffffff",
      emissiveIntensity: 0.25,
      roughness: 0.3,
    }),
    cop: new THREE.MeshStandardMaterial({
      map: tex.cop.map,
      emissiveMap: tex.cop.emissive,
      emissive: "#ffffff",
      emissiveIntensity: 0.2,
      roughness: 0.42,
      metalness: 0.4,
    }),
    doors: tex.numerals.map(
      (n) =>
        new THREE.MeshPhysicalMaterial({
          map: n.texture,
          roughness: 0.42,
          clearcoat: 0.45,
          clearcoatRoughness: 0.3,
        }),
    ),
    doorEdge: paint(PAINT.door, 0.42),
    glow: new THREE.SpriteMaterial({
      map: tex.glow,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      toneMapped: false,
    }),
    haze: new THREE.SpriteMaterial({
      map: tex.glow,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    }),
  };

  function setFinish(id: FinishId) {
    const f = FINISHES.find((x) => x.id === id) ?? oak;
    m.wall.color.set(f.color);
    m.wall.metalness = f.metalness;
    m.wall.roughness = f.roughness;
    m.wall.map = f.id === "oak" ? assets.oak : null;
    m.wall.needsUpdate = true;
  }

  function dispose() {
    const all: unknown[] = [...Object.values(m).flat(), ...Object.values(tex), ...Object.values(assets)];
    for (const item of all) {
      if (item instanceof THREE.Material || item instanceof THREE.Texture) item.dispose();
    }
    tex.numerals.forEach((n) => n.texture.dispose());
    tex.indicator.texture.dispose();
    tex.cop.map.dispose();
    tex.cop.emissive.dispose();
  }

  return { ...m, tex, setFinish, dispose };
}

export type Materials = ReturnType<typeof createMaterials>;

import * as THREE from "three";
import workshopUrl from "../assets/workshop.webp";
import concreteUrl from "../assets/concrete.webp";
import concreteNormalUrl from "../assets/concrete-normal.webp";
import oakUrl from "../assets/oak.webp";
import { anisotropy } from "./quality";

/* Scans from polyhaven.com, free to use (CC0): a car workshop, a cast concrete wall, oak veneer. */

async function picture(url: string) {
  const image = new Image();
  image.src = url;
  await image.decode();
  return image;
}

async function surface(url: string, srgb: boolean) {
  const texture = new THREE.Texture(await picture(url));
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  texture.anisotropy = anisotropy();
  texture.needsUpdate = true;
  return texture;
}

/** The workshop's light, squeezed into an 8-bit image on a log scale. This opens it up again. */
async function light(url: string) {
  const image = await picture(url);
  const { naturalWidth: w, naturalHeight: h } = image;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  ctx.drawImage(image, 0, 0);
  const pixels = ctx.getImageData(0, 0, w, h).data;
  const PEAK = 48;
  const CURVE = 8;
  const open = Array.from({ length: 256 }, (_, v) =>
    THREE.DataUtils.toHalfFloat((Math.pow(1 + PEAK * CURVE, v / 255) - 1) / CURVE),
  );
  const one = THREE.DataUtils.toHalfFloat(1);
  const data = new Uint16Array(w * h * 4);
  for (let i = 0; i < data.length; i += 4) {
    data[i] = open[pixels[i]];
    data[i + 1] = open[pixels[i + 1]];
    data[i + 2] = open[pixels[i + 2]];
    data[i + 3] = one;
  }
  const texture = new THREE.DataTexture(data, w, h, THREE.RGBAFormat, THREE.HalfFloatType);
  texture.colorSpace = THREE.LinearSRGBColorSpace;
  texture.minFilter = texture.magFilter = THREE.LinearFilter;
  texture.flipY = true;
  texture.needsUpdate = true;
  return texture;
}

export async function loadAssets() {
  const [workshop, concrete, concreteNormal, oak] = await Promise.all([
    light(workshopUrl),
    surface(concreteUrl, true),
    surface(concreteNormalUrl, false),
    surface(oakUrl, true),
  ]);
  return { workshop, concrete, concreteNormal, oak };
}

export type Assets = Awaited<ReturnType<typeof loadAssets>>;

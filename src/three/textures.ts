import * as THREE from "three";
import { GLYPHS, type Arrow } from "../lib/matrix";
import { FLOOR_NAMES } from "./dims";
import { anisotropy, isDesktop } from "./quality";

const DISPLAY_FONT = '"Special Gothic Expanded One", "Arial Black", sans-serif';

function surface(w: number, h: number) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  return { canvas, ctx };
}

/** Small deterministic random generator, so the model looks the same on every visit. */
function random(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function texture(canvas: HTMLCanvasElement, srgb: boolean, repeat = false) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.anisotropy = anisotropy();
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

/** Linear surface data. Mipmaps average the fine relief away on distant parts. */
function microTexture(size: number, pixel: (x: number, y: number) => [number, number, number]) {
  const data = new Uint8Array(size * size * 4);
  for (let y = 0, i = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const [r, g, b] = pixel(x, y);
      data[i++] = r;
      data[i++] = g;
      data[i++] = b;
      data[i++] = 255;
    }
  }
  const t = new THREE.DataTexture(data, size, size);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.anisotropy = anisotropy();
  t.needsUpdate = true;
  return t;
}

/** Vertical polishing lines. R encodes the slope across the grain, G the roughness.
 * The slope along the grain is zero (normalScale.y). No lighting in the colour map. */
function brushed() {
  const size = 512;
  const r = random(7);
  const noise = (n: number) => Float32Array.from({ length: n }, () => r() * 2 - 1);
  const lines = noise(size);
  const passes = noise(size * 8);
  return microTexture(size, (x, y) => {
    const row = y / 64;
    const i = Math.floor(row);
    const t = row - i;
    const grain = THREE.MathUtils.lerp(passes[i * size + x], passes[((i + 1) % 8) * size + x], t);
    const slope = 0.44 * lines[x] + 0.46 * grain + 0.1 * (r() * 2 - 1);
    return [128 + slope * 120, 202 + 13 * lines[x] - 14 * grain, 255];
  });
}

/** Fine, isotropic orange peel in powder coat and moulded surfaces. */
function stipple() {
  const r = random(117);
  return microTexture(256, () => [64 + r() * 128, 64 + r() * 128, 255]);
}

/** Handling marks: soft smudges and hairline scratches. Used as a roughness map. */
function smudges() {
  const { canvas, ctx } = surface(512, 512);
  const r = random(91);
  ctx.fillStyle = "#c4c4c4";
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 170; i++) {
    const x = r() * 512;
    const y = r() * 512;
    const size = 18 + r() * 90;
    const v = r() > 0.45 ? 255 : 96;
    for (const [ox, oy] of [
      [0, 0],
      [512, 0],
      [-512, 0],
      [0, 512],
      [0, -512],
    ]) {
      const g = ctx.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, size);
      g.addColorStop(0, `rgba(${v},${v},${v},0.17)`);
      g.addColorStop(1, `rgba(${v},${v},${v},0)`);
      ctx.fillStyle = g;
      ctx.fillRect(x + ox - size, y + oy - size, size * 2, size * 2);
    }
  }
  for (let i = 0; i < 260; i++) {
    const v = r() > 0.35 ? 255 : 70;
    ctx.strokeStyle = `rgba(${v},${v},${v},${0.1 + r() * 0.35})`;
    ctx.lineWidth = 0.4 + r() * 0.8;
    const x = r() * 512;
    const y = r() * 512;
    const a = r() * Math.PI * 2;
    const len = 8 + r() * r() * 150;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(
      x + Math.cos(a) * len * 0.5 + r() * 8,
      y + Math.sin(a) * len * 0.5,
      x + Math.cos(a) * len,
      y + Math.sin(a) * len,
    );
    ctx.stroke();
  }
  return texture(canvas, false, true);
}

function rope() {
  const { canvas, ctx } = surface(64, 64);
  ctx.fillStyle = "#aab3af";
  ctx.fillRect(0, 0, 64, 64);
  ctx.lineWidth = 9;
  ctx.strokeStyle = "#4b5653";
  for (let i = -2; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(-8, i * 32 + 40);
    ctx.lineTo(72, i * 32 - 40);
    ctx.stroke();
  }
  ctx.lineWidth = 2;
  ctx.strokeStyle = "#e6ece9";
  for (let i = -2; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(-8, i * 32 + 54);
    ctx.lineTo(72, i * 32 - 26);
    ctx.stroke();
  }
  return texture(canvas, true, true);
}

function terrazzo() {
  const { canvas, ctx } = surface(512, 512);
  const r = random(21);
  ctx.fillStyle = "#d8d8cc";
  ctx.fillRect(0, 0, 512, 512);
  const chips = ["#f3f3ea", "#8f9b90", "#2d6b57", "#54615b", "#c79a55", "#b9bfb2", "#e9e4d3"];
  for (let i = 0; i < 620; i++) {
    const x = r() * 512;
    const y = r() * 512;
    const s = 3 + r() * r() * 17;
    ctx.fillStyle = chips[Math.floor(r() * chips.length)];
    ctx.beginPath();
    const n = 5 + Math.floor(r() * 3);
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2 + r() * 0.5;
      const d = s * (0.6 + r() * 0.5);
      ctx.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.8);
    }
    ctx.fill();
  }
  return texture(canvas, true, true);
}

function speckle() {
  const { canvas, ctx } = surface(256, 256);
  const r = random(33);
  ctx.fillStyle = "#f1f1f1";
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2600; i++) {
    const v = Math.floor(170 + r() * 85);
    ctx.fillStyle = `rgba(${v},${v},${v},0.5)`;
    const s = 0.6 + r() * 2.2;
    ctx.fillRect(r() * 256, r() * 256, s, s);
  }
  return texture(canvas, true, true);
}

function radial(stops: [number, string][], size = 256) {
  const { canvas, ctx } = surface(size, size);
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return texture(canvas, true);
}

/** Full-height floor numeral, painted across both landing door panels. */
function numeral(label: string, door: string, figure: string) {
  const w = 512;
  const h = 1180;
  const scale = isDesktop() ? 2 : 1;
  const { canvas, ctx } = surface(w * scale, h * scale);
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  const t = texture(canvas, true);
  const draw = () => {
    ctx.fillStyle = door;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = figure;
    ctx.textBaseline = "alphabetic";
    ctx.textAlign = "center";
    ctx.font = `400 500px ${DISPLAY_FONT}`;
    const m = ctx.measureText(label);
    const tw = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
    const th = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
    const sx = (w * 0.74) / tw;
    const sy = Math.min((h * 0.5) / th, sx * 1.35);
    ctx.save();
    ctx.translate(w / 2, h * 0.43);
    ctx.scale(Math.min(sx, sy), sy);
    ctx.fillText(
      label,
      (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2,
      (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2,
    );
    ctx.restore();
    t.needsUpdate = true;
  };
  draw();
  return { texture: t, draw };
}

/** Dot-matrix position indicator. Call `set` when the lift moves. */
function indicator() {
  const cell = 12;
  const cols = 13;
  const rows = 9;
  const { canvas, ctx } = surface(cols * cell, rows * cell);
  const t = texture(canvas, true);
  let last = "";
  const set = (label: string, arrow: Arrow) => {
    const key = label + arrow;
    if (key === last) return;
    last = key;
    ctx.fillStyle = "#0a1210";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const put = (glyph: string[] | undefined, x0: number) => {
      for (let y = 0; y < 7; y++) {
        for (let x = 0; x < 5; x++) {
          ctx.fillStyle = glyph?.[y][x] === "1" ? "#ffc22e" : "#1b2623";
          ctx.beginPath();
          ctx.arc((x0 + x + 0.5) * cell, (1 + y + 0.5) * cell, cell * 0.4, 0, 7);
          ctx.fill();
        }
      }
    };
    put(GLYPHS[arrow], 1);
    put(GLYPHS[label], 7);
    t.needsUpdate = true;
  };
  set("G", " ");
  return { texture: t, set };
}

/** Car operating panel: display and floor buttons. */
function panel() {
  const w = 192;
  const h = 1160;
  const scale = isDesktop() ? 2 : 1;
  const color = surface(w * scale, h * scale);
  const light = surface(w * scale, h * scale);
  color.ctx.setTransform(scale, 0, 0, scale, 0, 0);
  light.ctx.setTransform(scale, 0, 0, scale, 0, 0);
  const map = texture(color.canvas, true);
  const emissive = texture(light.canvas, true);
  const draw = () => {
    const c = color.ctx;
    const e = light.ctx;
    c.fillStyle = "#c3cac6";
    c.fillRect(0, 0, w, h);
    e.fillStyle = "#000";
    e.fillRect(0, 0, w, h);

    c.fillStyle = "#0a1210";
    c.fillRect(28, 60, w - 56, 120);
    const dot = 8.6;
    GLYPHS.G.forEach((row, y) =>
      [...row].forEach((on, x) => {
        if (on !== "1") return;
        for (const g of [c, e]) {
          g.fillStyle = "#ffc22e";
          g.beginPath();
          g.arc(w / 2 + (x - 2) * dot * 1.5, 92 + y * dot * 1.12, dot * 0.52, 0, 7);
          g.fill();
        }
      }),
    );

    const button = (y: number, label: string, ring: string) => {
      c.fillStyle = "#eef2ef";
      c.beginPath();
      c.arc(w / 2, y, 38, 0, 7);
      c.fill();
      for (const g of [c, e]) {
        g.strokeStyle = ring;
        g.lineWidth = 7;
        g.beginPath();
        g.arc(w / 2, y, 42, 0, 7);
        g.stroke();
      }
      c.fillStyle = "#10221d";
      c.font = `400 34px ${DISPLAY_FONT}`;
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText(label, w / 2, y + 2);
    };
    [...FLOOR_NAMES].reverse().forEach((name, i) => button(300 + i * 112, name, "#ffc22e"));
    button(668, "!", "#d9482f");

    map.needsUpdate = true;
    emissive.needsUpdate = true;
  };
  draw();
  return { map, emissive, draw };
}

export function createTextures(doorPaint: string, figurePaint: string) {
  const numerals = FLOOR_NAMES.map((name) => numeral(name, doorPaint, figurePaint));
  const cop = panel();
  return {
    brushed: brushed(),
    stipple: stipple(),
    rope: rope(),
    smudges: smudges(),
    terrazzo: terrazzo(),
    speckle: speckle(),
    glow: radial([
      [0, "rgba(255,214,150,0.95)"],
      [0.25, "rgba(255,190,110,0.42)"],
      [0.6, "rgba(255,170,80,0.09)"],
      [1, "rgba(255,160,70,0)"],
    ]),
    spark: radial(
      [
        [0, "rgba(255,255,255,1)"],
        [0.4, "rgba(255,214,120,0.9)"],
        [1, "rgba(255,120,20,0)"],
      ],
      64,
    ),
    numerals,
    indicator: indicator(),
    cop,
    /** Canvas text needs the web fonts, so redraw once they have loaded. */
    redrawText() {
      numerals.forEach((n) => n.draw());
      cop.draw();
    },
  };
}

export type Textures = ReturnType<typeof createTextures>;

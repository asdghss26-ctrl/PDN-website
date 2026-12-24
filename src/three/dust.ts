import * as THREE from "three";

const COUNT = 36;

/** Fine concrete dust, pushed out sideways when something heavy is set down. */
export function createDust() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,0.85)");
  g.addColorStop(0.45, "rgba(255,255,255,0.32)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const map = new THREE.CanvasTexture(canvas);

  const group = new THREE.Group();
  const puffs = Array.from({ length: COUNT }, () => {
    const material = new THREE.SpriteMaterial({
      map,
      color: "#efeadd",
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    const sprite = new THREE.Sprite(material);
    sprite.visible = false;
    sprite.layers.set(1);
    group.add(sprite);
    return { sprite, material, v: new THREE.Vector3(), age: 1, life: 1, size: 0.1 };
  });
  let next = 0;

  return {
    group,
    /** Kick dust up along the bottom edge of a part. */
    puff(box: THREE.Box3, weight: number) {
      const n = Math.round(4 + weight * 9);
      for (let i = 0; i < n; i++) {
        const p = puffs[next];
        next = (next + 1) % COUNT;
        /* Mostly at the two ends, where a beam or a panel actually touches down. */
        const end = Math.random() * 0.14;
        const x = THREE.MathUtils.lerp(box.min.x, box.max.x, Math.random() < 0.5 ? end : 1 - end);
        const z = THREE.MathUtils.lerp(box.min.z, box.max.z, Math.random());
        const cx = (box.min.x + box.max.x) / 2;
        const cz = (box.min.z + box.max.z) / 2;
        p.sprite.position.set(x, box.min.y + 0.015, z);
        p.v
          .set(x - cx, 0, z - cz)
          .normalize()
          .multiplyScalar(0.18 + Math.random() * 0.4 * weight);
        p.v.y = 0.04 + Math.random() * 0.1;
        p.age = 0;
        p.life = 0.8 + Math.random() * 0.9;
        p.size = 0.06 + Math.random() * 0.09 + weight * 0.06;
        p.material.rotation = Math.random() * 6.28;
      }
    },
    step(dt: number) {
      let alive = false;
      for (const p of puffs) {
        if (p.age >= 1) {
          p.sprite.visible = false;
          continue;
        }
        alive = true;
        p.age += dt / p.life;
        p.v.multiplyScalar(Math.exp(-dt * 3.2));
        p.sprite.position.addScaledVector(p.v, dt);
        const k = Math.min(1, p.age);
        p.sprite.visible = true;
        p.sprite.scale.setScalar(p.size * (1 + Math.sqrt(k) * 3.4));
        p.material.opacity = 0.62 * Math.min(1, k * 14) * Math.pow(1 - k, 1.6);
      }
      return alive;
    },
    dispose() {
      map.dispose();
      for (const p of puffs) p.material.dispose();
    },
  };
}

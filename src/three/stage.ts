import * as THREE from "three";
import { loadAssets } from "./assets";
import { createContactShading } from "./contact";
import { createMaterials, type FinishId } from "./materials";
import { createLift } from "./model";
import { createStudio } from "./studio";
import { createDust } from "./dust";
import { createSparks } from "./sparks";
import { createRide, floorName, type RideStatus } from "./ride";
import { createTimeline, ramp, smooth, viewAt, type View } from "./timeline";
import { setQualityProfile } from "./quality";
import type { V3 } from "./kit";
import * as D from "./dims";

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Point {
  x: number;
  y: number;
}

export interface Frame {
  /** Smoothed scroll time. */
  s: number;
  /** 0 daylight, 1 lights out. */
  night: number;
  /** Close-up on the car while the ropes are cut. */
  focus: number;
  /** Screen position of a point on a part, or null when the part is not in the scene. */
  locate: (part: string, at: V3) => Point | null;
}

interface Options {
  calm: boolean;
  onFrame: (frame: Frame) => void;
  onRide: (status: RideStatus) => void;
}

const FOV = 26;
const NIGHT_AT = 6.6;
const RIDE_AT = 7.72;
const lerp = THREE.MathUtils.lerp;
const rad = THREE.MathUtils.degToRad;

/** A lamp warming up: a couple of dips, then steady. */
function strike(k: number) {
  if (k < 0.12) return 0;
  if (k < 0.24) return 0.75;
  if (k < 0.4) return 0.12;
  if (k < 0.5) return 0.8;
  if (k < 0.6) return 0.4;
  return lerp(0.55, 1, smooth((k - 0.6) / 0.4));
}

export async function createStage(canvas: HTMLCanvasElement, options: Options) {
  const { calm } = options;
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const small = Math.min(window.innerWidth, window.innerHeight) < 700;
  setQualityProfile(renderer, small);

  const assets = await loadAssets();
  const scene = new THREE.Scene();
  const studio = createStudio(renderer, assets.workshop);
  scene.environment = studio.texture;

  const materials = createMaterials(assets);
  const lift = createLift(materials);
  scene.add(lift.root);
  /** A heavy part landing gives the picture a small knock and kicks up a little dust. */
  let knock = 0;
  const dust = createDust();
  scene.add(dust.group);
  const applyTimeline = createTimeline(lift, materials, (weight, where) => {
    knock = Math.min(1.4, knock + weight);
    dust.puff(where, weight);
  });
  const sparks = createSparks(materials.tex.spark);
  scene.add(sparks.points);
  const flash = new THREE.PointLight("#ffb352", 0, 3, 1.6);
  scene.add(flash);

  /* The light rig turns with the camera, as if the lift stood on a turntable in a studio. */
  const rig = new THREE.Group();
  const key = new THREE.DirectionalLight("#fff6e6", 2.4);
  /* From the front right, where the shaft is cut open. */
  key.position.set(7, 12.5, 10);
  key.target.position.set(0, 0, 0);
  key.castShadow = true;
  key.shadow.mapSize.setScalar(small ? 1536 : 2048);
  Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 34 });
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.005;
  key.shadow.radius = 1.2;
  rig.add(key, key.target);
  scene.add(rig);
  const day = new THREE.Color("#fff6e6");
  const moon = new THREE.Color("#a9d2c9");

  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 90);
  camera.layers.enable(1);
  /* Glass, glows and sparks sit on their own layer, so they do not count as solid. */
  scene.traverse((o) => {
    const see = o instanceof THREE.Sprite || o instanceof THREE.Points;
    const glass = o instanceof THREE.Mesh && (o.material as THREE.Material).transparent;
    if (see || glass) o.layers.set(1);
  });
  const contact = createContactShading(renderer, small ? 10 : 16);
  let shading = true;

  const size = { w: 1, h: 1 };
  /** The part of the screen the model may use. It changes with the text of each step. */
  let safeAt = (_: number): Box => ({ x: 0, y: 0, w: size.w, h: size.h });
  const deviceRatio = () => Math.min(window.devicePixelRatio || 1, 2);
  let dpr = deviceRatio();
  let quality = 1;
  /** Pixels we are willing to draw per frame: generous on desktop, leaner on mobile. */
  const BUDGET = small ? 3e6 : 9e6;
  const ratio = () => Math.min(dpr, Math.max(1, Math.sqrt(BUDGET / (size.w * size.h)))) * quality;
  function applyResolution() {
    renderer.setPixelRatio(ratio());
    renderer.setSize(size.w, size.h, false);
    dirty = true;
  }
  let target = 0;
  let s = 0;
  let night = 0;
  /* Below zero the finished lift just stands there for a moment, then it comes apart. */
  let opening = calm ? 1 : -0.3;
  let focus = 0;
  let focusY = 0;
  let grip = 0;
  let time = 0;
  let last = 0;
  let raf = 0;
  let running = false;
  let dirty = true;
  let rode = false;
  /** Seconds covered by the frame being drawn. Zero places everything at rest. */
  let step = 0;
  let hanging = false;
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const view: View = { ...viewAt(0, calm) };

  const ride = createRide((status) => {
    lift.setIndicator(floorName(status.floor), status.arrow);
    options.onRide(status);
  });

  /* ---------- one frame ---------- */

  const spot = new THREE.Vector3();
  function locate(part: string, at: V3): Point | null {
    const object = lift.parts.get(part);
    if (!object || !object.visible) return null;
    spot.set(...at);
    object.localToWorld(spot).project(camera);
    if (spot.z > 1) return null;
    return { x: (spot.x * 0.5 + 0.5) * size.w, y: (0.5 - spot.y * 0.5) * size.h };
  }

  function aim() {
    Object.assign(view, viewAt(s, calm));
    if (focus > 0) {
      /* First the whole car, to see the ropes go. Then in on the safety gear as it bites. */
      const whole: View = { x: 0, y: focusY + 1.05, z: 0, az: 34, el: 3, w: 2.9, h: 4.8 };
      const gear: View = { x: 0.62, y: focusY - 0.5, z: 0, az: 33, el: 2, w: 1.7, h: 1.9 };
      for (const c of Object.keys(whole) as (keyof View)[]) {
        view[c] = lerp(view[c], lerp(whole[c], gear[c], smooth(grip)), smooth(focus));
      }
    }
    const intro = 1 - Math.pow(1 - Math.max(0, opening), 3);
    const safe = safeAt(s);
    const perMetre = Math.min(safe.w / view.w, safe.h / view.h) * lerp(1.22, 1, intro);
    const distance = size.h / (2 * Math.tan(rad(FOV / 2)) * perMetre);
    const az = rad(view.az + pointer.x * 5 + (1 - intro) * -14);
    const el = rad(view.el - pointer.y * 2.5);
    camera.position.set(
      view.x + Math.sin(az) * Math.cos(el) * distance,
      view.y + Math.sin(el) * distance,
      view.z + Math.cos(az) * Math.cos(el) * distance,
    );
    camera.near = Math.max(0.1, distance - 12);
    camera.far = distance + 24;
    camera.lookAt(view.x, view.y, view.z);
    const shiver = Math.sin(time * 78) * knock * 3.4;
    camera.setViewOffset(
      size.w,
      size.h,
      size.w / 2 - (safe.x + safe.w / 2) + shiver * 0.25,
      size.h / 2 - (safe.y + safe.h / 2) + shiver,
      size.w,
      size.h,
    );
    camera.updateMatrixWorld();

    lift.halo.position.set(Math.sin(az) * -0.95, 1.15, Math.cos(az) * -0.95);

    const turn = rad(view.az) - 0.6;
    rig.position.set(0, view.y, 0);
    rig.rotation.y = turn * 0.7;
    scene.environmentRotation.y = turn * 0.45;
    const reach = Math.min(7.4, Math.max(3.2, view.h * 0.62));
    const cam = key.shadow.camera;
    if (Math.abs(cam.top - reach) > 0.02) {
      cam.top = cam.right = reach;
      cam.bottom = cam.left = -reach;
      cam.updateProjectionMatrix();
    }
  }

  function pose() {
    const ropes = applyTimeline(s, Math.max(0, opening), time, calm ? 0 : step);
    hanging = ropes.hanging;

    const powered = smooth(ramp(s, 7.36, 7.66));
    const y = ride.y * powered;
    const doorAtStep = smooth(ramp(s, 6.92, 7.2)) * (1 - smooth(ramp(s, 7.3, 7.52)));
    const door = Math.max(doorAtStep, smooth(ride.door) * powered * (rode ? 1 : 0));
    lift.setCar(y, ride.cwtY);
    const sideLength = D.SHEAVE.y - y - D.CAR_HITCH;
    lift.setRopes(
      ropes.carRope * Math.max(0.02, 1 - ride.ropeGap / sideLength),
      ropes.topRope,
      ropes.cwtRope,
    );
    lift.setDoors(door, ride.floor);

    const dark = smooth(ramp(night, 0, 0.6));
    const cabin = calm ? smooth(ramp(night, 0.5, 1)) : strike(ramp(night, 0.42, 1));
    lift.setPower(cabin, door);
    scene.environmentIntensity = lerp(0.92, 0.3, dark);
    key.intensity = lerp(3, 0.85, dark);
    key.color.copy(day).lerp(moon, dark);
    return dark;
  }

  function draw() {
    const dark = pose();
    aim();
    if (shading) contact.prepare(scene, camera);
    renderer.render(scene, camera);
    if (shading) contact.apply(lerp(1, 0.75, dark));
    step = 0;
    options.onFrame({ s, night: dark, focus, locate });
  }

  /* Only rendered frames count: idle rAF ticks are not a measure of render cost. */
  const SLOW_FRAME = 0.028;
  const FAST_FRAME = 0.020;
  const DEGRADE_AFTER = 40;
  const RECOVER_AFTER = 80;
  const COOLDOWN_FRAMES = 90;
  let streak = 0;
  let cooldown = 0;
  function watchSpeed(dt: number) {
    if (cooldown > 0) {
      cooldown--;
      return;
    }
    if (dt > SLOW_FRAME) streak = Math.min(DEGRADE_AFTER, streak + 1);
    else if (dt < FAST_FRAME) streak = Math.max(-RECOVER_AFTER, streak - 1);
    else streak = 0;

    if (streak >= DEGRADE_AFTER) {
      streak = 0;
      cooldown = COOLDOWN_FRAMES;
      if (quality > 0.5) {
        quality = Math.max(0.5, quality - 0.25);
        applyResolution();
      } else if (shading) {
        shading = false;
        dirty = true;
      }
    } else if (streak <= -RECOVER_AFTER) {
      streak = 0;
      cooldown = COOLDOWN_FRAMES;
      if (!shading) {
        shading = true;
        dirty = true;
      } else if (quality < 1) {
        quality = Math.min(1, quality + 0.25);
        applyResolution();
      }
    }
  }

  /** Move everything on by dt seconds. Returns whether there is anything new to draw. */
  function update(dt: number) {
    time += dt;
    step += dt;

    let busy = dirty;
    dirty = false;

    if (s !== target) {
      s += (target - s) * (1 - Math.exp(-dt * (calm ? 30 : 8)));
      if (Math.abs(target - s) < 0.0005) s = target;
      busy = true;
    }
    if (opening < 1) {
      /* Hurry up if someone starts scrolling straight away. */
      opening = Math.min(1, opening + dt / (target > 0.04 ? 0.5 : 1.8));
      busy = true;
    }
    const nightGoal = s > NIGHT_AT ? 1 : 0;
    if (night !== nightGoal) {
      const stepBy = dt / (calm ? 0.5 : 1.5);
      night = nightGoal > night ? Math.min(1, night + stepBy) : Math.max(0, night - stepBy);
      busy = true;
    }
    for (const axis of ["x", "y"] as const) {
      const goal = axis === "x" ? pointer.tx : pointer.ty;
      if (Math.abs(goal - pointer[axis]) > 0.001) {
        pointer[axis] += (goal - pointer[axis]) * (1 - Math.exp(-dt * 4));
        busy = true;
      }
    }

    if (s > RIDE_AT && !rode) {
      rode = true;
      ride.call(D.FLOORS.length - 1);
    } else if (s < 7.3 && rode) {
      rode = false;
      ride.home();
      focus = grip = 0;
      flash.intensity = 0;
    }
    if (rode) {
      ride.step(dt);
      if (ride.moving) busy = true;
      const goal = ride.dramatic ? 1 : 0;
      if (goal && focus < 0.02) focusY = ride.y;
      if (focus !== goal) {
        focus = goal > focus ? Math.min(1, focus + dt / 1.05) : Math.max(0, focus - dt / 1.2);
        busy = true;
      }
      const gripGoal = ride.gripping ? 1 : 0;
      if (grip !== gripGoal) {
        grip = gripGoal > grip ? Math.min(1, grip + dt / 1.5) : Math.max(0, grip - dt / 0.8);
        busy = true;
      }
      if (ride.biting) {
        for (const side of [-1, 1]) sparks.emit(side * 0.79, ride.y - 0.36, 0.03, 9);
        flash.position.set(1.15, ride.y - 0.2, 0.7);
        flash.intensity = 5 + Math.random() * 4;
      } else {
        const rest = ride.gripping ? 3.4 : 0;
        if (flash.intensity !== rest) {
          flash.intensity = Math.max(rest, flash.intensity - dt * 16);
          busy = true;
        }
      }
    }
    if (sparks.step(dt)) busy = true;
    if (dust.step(dt)) busy = true;
    if (knock > 0) {
      knock = knock < 0.01 ? 0 : knock * Math.exp(-dt * 11);
      busy = true;
    }
    if (!calm && (s < 0.6 || hanging)) busy = true;
    return busy;
  }

  function tick(now: number) {
    if (!running) return;
    raf = requestAnimationFrame(tick);
    const elapsed = (now - last) / 1000;
    last = now;
    if (update(Math.min(elapsed, 0.1))) {
      draw();
      if (elapsed < 0.2) watchSpeed(Math.min(elapsed, 0.1));
    }
  }

  /* ---------- outside world ---------- */

  function start() {
    if (running) return;
    running = true;
    last = performance.now();
    dirty = true;
    raf = requestAnimationFrame(tick);
  }

  function stop() {
    running = false;
    cancelAnimationFrame(raf);
  }

  function resize(w: number, h: number, safe: (s: number) => Box) {
    size.w = w;
    size.h = h;
    safeAt = safe;
    camera.aspect = w / h;
    dpr = deviceRatio();
    applyResolution();
  }

  renderer.compile(scene, camera);

  Promise.all([
    document.fonts.load('400 40px "Special Gothic Expanded One"'),
    document.fonts.load('600 30px "Special Gothic Variable"'),
  ])
    .then(() => {
      materials.tex.redrawText();
      dirty = true;
    })
    .catch(() => undefined);

  return {
    start,
    stop,
    resize,
    setScroll(value: number) {
      target = value;
    },
    /** Skip the easing and go straight to the current scroll position. */
    settle() {
      s = target;
      night = s > NIGHT_AT ? 1 : 0;
      opening = 1;
      dirty = true;
    },
    setPointer(x: number, y: number) {
      if (calm) return;
      pointer.tx = x;
      pointer.ty = y;
    },
    setFinish(id: FinishId) {
      materials.setFinish(id);
      dirty = true;
    },
    call: ride.call,
    cut: ride.cut,
    reset: ride.reset,
    dispose() {
      stop();
      sparks.dispose();
      dust.dispose();
      contact.dispose();
      lift.dispose();
      materials.dispose();
      studio.dispose();
      key.shadow.map?.dispose();
      renderer.dispose();
    },
  };
}

export type Stage = Awaited<ReturnType<typeof createStage>>;

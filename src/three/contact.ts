import * as THREE from "three";
import { FullScreenQuad } from "three/examples/jsm/postprocessing/Pass.js";

/**
 * Contact shading: the soft darkness in corners and where one part touches another.
 * Reads a half-size depth image of the scene and multiplies the result over the finished frame.
 */

const VERT = "varying vec2 at; void main(){ at = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";

const SHADE = /* glsl */ `
precision highp float;
uniform highp sampler2D depth;
uniform mat4 unproject;
uniform vec2 texel;
uniform float reach;
uniform float radius;
varying vec2 at;
vec3 place(vec2 uv) {
  vec4 p = unproject * vec4(vec3(uv, texture2D(depth, uv).x) * 2.0 - 1.0, 1.0);
  return p.xyz / p.w;
}
void main() {
  float d = texture2D(depth, at).x;
  if (d > 0.99999) { gl_FragColor = vec4(1.0); return; }
  vec3 P = place(at);
  vec3 r = place(at + vec2(texel.x, 0.0)) - P;
  vec3 l = P - place(at - vec2(texel.x, 0.0));
  vec3 u = place(at + vec2(0.0, texel.y)) - P;
  vec3 b = P - place(at - vec2(0.0, texel.y));
  vec3 N = normalize(cross(abs(r.z) < abs(l.z) ? r : l, abs(u.z) < abs(b.z) ? u : b));
  float R = radius * reach / -P.z;
  float spin = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.2831853;
  float sum = 0.0;
  for (int i = 0; i < TAPS; i++) {
    float a = (float(i) + 0.5) / float(TAPS);
    float w = a * 43.98 + spin;
    vec3 V = place(at + vec2(cos(w), sin(w)) * a * R * texel) - P;
    float vv = dot(V, V);
    float vn = dot(V, N) + P.z * 0.00065;
    float f = max(radius * radius - vv, 0.0);
    sum += f * f * f * max(vn / (vv + 0.0008), 0.0);
  }
  float open = max(0.35, 1.0 - sum * 5.0 * 0.16 / (pow(radius, 6.0) * float(TAPS)));
  gl_FragColor = vec4(open, open, open, 1.0);
}`;

const BLUR = /* glsl */ `
precision highp float;
uniform sampler2D source;
uniform highp sampler2D depth;
uniform mat4 unproject;
uniform vec2 stride;
varying vec2 at;
float z(vec2 uv) {
  vec4 p = unproject * vec4(vec3(uv, texture2D(depth, uv).x) * 2.0 - 1.0, 1.0);
  return p.z / p.w;
}
void main() {
  float here = z(at);
  float sum = texture2D(source, at).r * 0.24;
  float all = 0.24;
  for (int i = 1; i <= 3; i++) {
    float g = 0.24 - float(i) * 0.055;
    for (int s = -1; s <= 1; s += 2) {
      vec2 uv = at + stride * float(i * s);
      float w = g * max(0.0, 1.0 - abs(z(uv) - here) * 30.0);
      sum += texture2D(source, uv).r * w;
      all += w;
    }
  }
  gl_FragColor = vec4(vec3(sum / all), 1.0);
}`;

const LAY = /* glsl */ `
uniform sampler2D source;
uniform float strength;
varying vec2 at;
void main() {
  float open = texture2D(source, at).r;
  float k = (1.0 - open) * strength;
  gl_FragColor = vec4(mix(vec3(1.0), vec3(0.2, 0.23, 0.21), clamp(k, 0.0, 1.0)), 1.0);
}`;

export function createContactShading(renderer: THREE.WebGLRenderer, taps: number) {
  const depth = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType);
  const near = { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter } as const;
  const solid = new THREE.WebGLRenderTarget(4, 4, { ...near, depthTexture: depth });
  const a = new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false });
  const b = new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false });
  const texel = new THREE.Vector2();
  const unproject = { value: new THREE.Matrix4() };

  const pass = (fragmentShader: string, uniforms: Record<string, THREE.IUniform>, extra = {}) =>
    new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader,
      uniforms,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
      ...extra,
    });

  const shade = pass(
    SHADE,
    {
      depth: { value: depth },
      unproject,
      texel: { value: texel },
      reach: { value: 1 },
      radius: { value: 0.18 },
    },
    { defines: { TAPS: taps } },
  );
  const blur = pass(BLUR, {
    source: { value: null },
    depth: { value: depth },
    unproject,
    stride: { value: new THREE.Vector2() },
  });
  const lay = pass(
    LAY,
    { source: { value: a.texture }, strength: { value: 1 } },
    {
      transparent: true,
      blending: THREE.CustomBlending,
      blendSrc: THREE.DstColorFactor,
      blendDst: THREE.ZeroFactor,
      blendSrcAlpha: THREE.ZeroFactor,
      blendDstAlpha: THREE.OneFactor,
    },
  );
  const quad = new FullScreenQuad();
  const plain = new THREE.MeshBasicMaterial({ colorWrite: false });
  const buffer = new THREE.Vector2();

  function draw(material: THREE.ShaderMaterial, target: THREE.WebGLRenderTarget | null) {
    quad.material = material;
    renderer.setRenderTarget(target);
    quad.render(renderer);
  }

  return {
    /** Before the main picture: work out the shading. Layer 0 holds everything solid. */
    prepare(scene: THREE.Scene, camera: THREE.PerspectiveCamera) {
      renderer.getDrawingBufferSize(buffer);
      const w = Math.max(2, Math.floor(buffer.x / 2));
      const h = Math.max(2, Math.floor(buffer.y / 2));
      if (solid.width !== w || solid.height !== h) for (const t of [solid, a, b]) t.setSize(w, h);
      texel.set(1 / w, 1 / h);
      const stride = 0.55;

      const layers = camera.layers.mask;
      camera.layers.set(0);
      renderer.shadowMap.autoUpdate = false;
      scene.overrideMaterial = plain;
      renderer.setRenderTarget(solid);
      renderer.clear();
      renderer.render(scene, camera);
      scene.overrideMaterial = null;
      renderer.shadowMap.autoUpdate = true;
      camera.layers.mask = layers;

      unproject.value.copy(camera.projectionMatrixInverse);
      shade.uniforms.reach.value = (h / 2) * camera.projectionMatrix.elements[5];
      draw(shade, a);
      blur.uniforms.source.value = a.texture;
      blur.uniforms.stride.value.set(texel.x * stride, 0);
      draw(blur, b);
      blur.uniforms.source.value = b.texture;
      blur.uniforms.stride.value.set(0, texel.y * stride);
      draw(blur, a);
      renderer.setRenderTarget(null);
    },
    /** After the main picture: lay it on. */
    apply(strength: number) {
      lay.uniforms.strength.value = strength;
      renderer.autoClear = false;
      draw(lay, null);
      renderer.autoClear = true;
    },
    dispose() {
      for (const t of [solid, a, b]) t.dispose();
      depth.dispose();
      for (const m of [shade, blur, lay, plain]) m.dispose();
      quad.dispose();
    },
  };
}

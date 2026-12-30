/* ==========================================================================
   CHIRANJIB DAS — PORTFOLIO / 3D SCENE
   Three.js scene: liquid-metal core, orbit rings, shards, particles,
   floating code panels and a perspective grid floor.
   ========================================================================== */
import * as THREE from './vendor/three.module.min.js';

const DESKTOP_POSES = [
  { pos: [0.15, 0.2, 7.4], look: [-0.5, 0.05, 0.05], energy: 0.72, panel: 0.9, scale: 0.98 },
  { pos: [0.4, 0.55, 8.2], look: [-0.35, 0.15, 0], energy: 0.5, panel: 0.45, scale: 0.96 },
  { pos: [0.0, 0.15, 7.0], look: [-0.45, 0.05, 0], energy: 0.96, panel: 0.7, scale: 1.06 },
  { pos: [0.25, 0.8, 8.0], look: [-0.4, 0.35, 0], energy: 0.62, panel: 0.55, scale: 0.98 },
  { pos: [0.1, 0.35, 8.5], look: [-0.3, 0.3, 0], energy: 0.52, panel: 0.35, scale: 0.92 },
  { pos: [0.1, 0.0, 7.4], look: [-0.5, 0.0, 0], energy: 1.1, panel: 0.7, scale: 1.05 }
];

const COMPACT_POSES = [
  { pos: [0.0, 0.2, 9.2], look: [-0.28, 0.15, 0], energy: 0.72, panel: 0.85, scale: 1.02 },
  { pos: [0.12, 0.35, 9.9], look: [-0.32, 0.25, 0], energy: 0.52, panel: 0.45, scale: 0.95 },
  { pos: [0.0, 0.1, 9.0], look: [-0.26, 0.12, 0], energy: 0.95, panel: 0.7, scale: 1.06 },
  { pos: [0.15, 0.5, 9.7], look: [-0.3, 0.3, 0], energy: 0.62, panel: 0.55, scale: 0.98 },
  { pos: [0.0, 0.3, 10.0], look: [-0.34, 0.3, 0], energy: 0.5, panel: 0.35, scale: 0.92 },
  { pos: [0.0, 0.1, 9.2], look: [-0.28, 0.15, 0], energy: 1.1, panel: 0.7, scale: 1.05 }
];

const STAGE = {
  desktop: { x: 2.55, y: 0.0, z: 0, scale: 1 },
  compact: { x: 0.38, y: 1.86, z: 0, scale: 0.76 }
};

const CORE_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uEnergy;
  uniform float uPulse;
  varying vec3 vNormalW;
  varying vec3 vWorldPos;
  varying vec3 vPos;

  float wave(vec3 p) {
    float n1 = sin(p.x * 2.4 + uTime * 0.7) * sin(p.y * 2.7 + uTime * 0.55) * sin(p.z * 2.1 - uTime * 0.6);
    float n2 = sin(p.x * 5.2 - uTime * 0.4 + p.y * 2.0) * sin(p.y * 4.7 + uTime * 0.35) * sin(p.z * 5.8 + uTime * 0.3);
    float n3 = sin(p.x * 9.0 + uTime * 0.9) * sin(p.z * 8.0 - uTime * 0.7);
    return n1 * 0.62 + n2 * 0.24 + n3 * 0.08;
  }

  void main() {
    float amp = 0.16 + uEnergy * 0.17 + uPulse * 0.14;
    vec3 pos = position + normal * wave(position) * amp;
    pos *= 1.0 + uPulse * 0.05;
    vPos = pos;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vec4 world = modelMatrix * vec4(pos, 1.0);
    vWorldPos = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const CORE_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uEnergy;
  uniform float uPulse;
  uniform vec3 uAccent;
  uniform vec3 uSecond;
  varying vec3 vNormalW;
  varying vec3 vWorldPos;
  varying vec3 vPos;

  void main() {
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 N = normalize(vNormalW);
    float ndv = clamp(dot(N, V), 0.0, 1.0);
    float fres = pow(1.0 - ndv, 2.3);

    float band = sin(vPos.y * 9.0 + sin(vPos.x * 5.0 + uTime * 0.8) * 2.0 + vPos.z * 3.0 - uTime * 1.2) * 0.5 + 0.5;
    float ridge = smoothstep(0.8, 0.97, sin(vPos.y * 25.0 + sin(vPos.x * 8.0 + uTime) * 1.6) * 0.5 + 0.5);
    float pulse = 0.5 + 0.5 * sin(uTime * 2.0 + vPos.x * 4.0 + vPos.z * 3.0);

    vec3 dark = vec3(0.016, 0.017, 0.030);
    vec3 col = mix(dark, uAccent * 0.45, 0.10 + band * 0.26);
    col = mix(col, uAccent, fres * 0.86);
    col += vec3(1.0) * pow(fres, 4.0) * 0.5;
    col += uSecond * band * fres * 0.28;
    col += uAccent * ridge * 0.18;
    col += uAccent * pulse * uPulse * 0.28;

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const PARTICLE_VERT = /* glsl */ `
  attribute float aScale;
  attribute float aSeed;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uEnergy;
  uniform float uPulse;
  varying float vSeed;

  void main() {
    vec3 p = position;
    float radius = length(p.xz);
    float angle = uTime * 0.022 * (0.35 + uEnergy + uPulse * 1.5) * (1.2 - radius * 0.06) + aSeed * 6.283 + radius * 0.13;
    float c = cos(angle);
    float s = sin(angle);
    p.xz = mat2(c, -s, s, c) * p.xz;
    p.y += sin(uTime * 0.32 + aSeed * 9.0) * 0.25 + uPulse * 0.5 * sin(aSeed * 30.0 + uTime);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aScale * uPixelRatio * (30.0 / max(0.2, -mv.z));
    vSeed = aSeed;
  }
`;

const PARTICLE_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uPulse;
  uniform vec3 uAccent;
  varying float vSeed;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.06, d);
    if (a < 0.01) discard;
    vec3 col = mix(vec3(0.86, 0.9, 1.0), uAccent, smoothstep(0.52, 0.95, fract(vSeed * 7.31)));
    float twinkle = 0.5 + 0.5 * sin(uTime * 1.8 + vSeed * 42.0);
    gl_FragColor = vec4(col, a * (0.42 + twinkle * 0.4 + uPulse * 0.25));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const PANEL_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const PANEL_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uSeed;
  uniform float uVisibility;
  uniform vec3 uAccent;
  varying vec2 vUv;

  float roundedBox(vec2 uv, float r) {
    vec2 p = abs(uv - 0.5) - (0.5 - r);
    return length(max(p, 0.0)) + min(max(p.x, p.y), 0.0) - r;
  }

  void main() {
    float sd = roundedBox(vUv, 0.07);
    if (sd > 0.0) discard;

    float border = smoothstep(0.014, 0.0, abs(sd + 0.01));
    vec2 g = abs(fract(vUv * vec2(14.0, 8.0) + vec2(0.0, uTime * 0.04 + uSeed)) - 0.5);
    float gridLine = smoothstep(0.46, 0.5, max(g.x, g.y));

    float rowId = floor(vUv.y * 11.0);
    float sy = fract(vUv.y * 11.0);
    float inRow = smoothstep(0.24, 0.31, sy) * smoothstep(0.76, 0.69, sy);
    float rowHash = fract(sin((rowId + uSeed * 13.0) * 45.13) * 437.5);
    float rowLen = 0.16 + rowHash * 0.56;
    float bar = smoothstep(rowLen, rowLen - 0.02, vUv.x) * smoothstep(0.1, 0.13, vUv.x);
    float code = inRow * bar * step(0.24, fract(rowHash * 7.0 + uSeed));

    float scanY = fract(uTime * 0.1 + uSeed);
    float scan = exp(-pow((vUv.y - scanY) * 16.0, 2.0));

    float alpha = 0.055 + border * 0.55 + code * 0.3 + gridLine * 0.07 + scan * 0.32;
    alpha *= uVisibility;
    vec3 col = uAccent * (0.9 + scan * 0.9) + vec3(1.0) * border * 0.22;
    gl_FragColor = vec4(col, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const FLOOR_VERT = /* glsl */ `
  varying vec3 vWorld;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const FLOOR_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uEnergy;
  uniform vec3 uAccent;
  varying vec3 vWorld;

  float grid(vec2 p, float s) {
    vec2 g = abs(fract(p * s - 0.5) - 0.5) / fwidth(p * s);
    return 1.0 - min(min(g.x, g.y), 1.0);
  }

  void main() {
    vec2 p = vWorld.xz;
    p.y += uTime * 0.22;
    float line = grid(p, 0.55);
    float dist = length(vWorld.xz - vec2(3.0, 0.0));
    float fade = smoothstep(20.0, 1.5, dist);
    float pulse = 0.55 + 0.45 * sin(vWorld.z * 1.2 - uTime * 0.8 + vWorld.x * 0.3);
    float alpha = line * fade * (0.16 + uEnergy * 0.12) * pulse;
    vec3 col = mix(uAccent, vec3(0.55, 0.65, 1.0), 0.3);
    gl_FragColor = vec4(col, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

function clamp(v, a, b) {
  return Math.min(b, Math.max(a, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function initScene(canvas) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x060608, 0.026);

  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 90);

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- State ---------- */
  let compact = window.innerWidth < 1050;
  let section = 0;
  let time = reduceMotion ? 3.2 : 0;
  let boostTarget = 0;
  let boostCur = 0;
  let lastAccentHex = '#c9ff3d';

  const pointer = { x: 0, y: 0 };
  const pointerSmooth = { x: 0, y: 0 };
  const accentCur = new THREE.Color('#c9ff3d');
  const accentTarget = new THREE.Color('#c9ff3d');
  const secondCur = new THREE.Color('#6e7bff');
  const secondTarget = new THREE.Color('#6e7bff');
  const white = new THREE.Color('#f4f1ea');
  const colorScratch = new THREE.Color();

  const camPos = new THREE.Vector3(0.15, 0.2, 7.4);
  const camLook = new THREE.Vector3(-0.5, 0.05, 0.05);

  /* ---------- Stage ---------- */
  const stage = new THREE.Group();
  scene.add(stage);

  const pivot = new THREE.Group();
  stage.add(pivot);

  /* ---------- Core ---------- */
  const coreUniforms = {
    uTime: { value: 0 },
    uEnergy: { value: 0.72 },
    uPulse: { value: 0 },
    uAccent: { value: accentCur },
    uSecond: { value: secondCur }
  };

  const coreGeo = new THREE.IcosahedronGeometry(1.38, 22);
  const coreMat = new THREE.ShaderMaterial({
    vertexShader: CORE_VERT,
    fragmentShader: CORE_FRAG,
    uniforms: coreUniforms
  });
  const core = new THREE.Mesh(coreGeo, coreMat);
  pivot.add(core);

  const shellGeo = new THREE.IcosahedronGeometry(1.56, 3);
  const shellMat = new THREE.MeshBasicMaterial({
    color: 0xf4f1ea,
    wireframe: true,
    transparent: true,
    opacity: 0.11,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const shell = new THREE.Mesh(shellGeo, shellMat);
  pivot.add(shell);

  // Thin outer faceted shell
  const outerGeo = new THREE.IcosahedronGeometry(1.9, 1);
  const outerMat = new THREE.MeshBasicMaterial({
    color: 0xf4f1ea,
    wireframe: true,
    transparent: true,
    opacity: 0.055,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const outer = new THREE.Mesh(outerGeo, outerMat);
  pivot.add(outer);

  /* ---------- Orbit rings ---------- */
  const ringMats = [];
  const rings = [];
  const ringDefs = [
    { r: 1.78, rx: 1.18, ry: 0.2, rz: 0.4, sp: 0.16, ph: 0.2, op: 0.6, second: false },
    { r: 2.02, rx: -0.62, ry: 0.9, rz: 0.1, sp: -0.12, ph: 1.8, op: 0.4, second: true },
    { r: 2.28, rx: 1.55, ry: -0.5, rz: 0.8, sp: 0.09, ph: 3.1, op: 0.28, second: false },
    { r: 2.56, rx: 0.35, ry: 1.4, rz: 0.3, sp: -0.07, ph: 4.4, op: 0.16, second: true }
  ];

  ringDefs.forEach((d, i) => {
    const mat = new THREE.MeshBasicMaterial({
      color: d.second ? secondCur : accentCur,
      transparent: true,
      opacity: d.op,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const mesh = new THREE.Mesh(new THREE.TorusGeometry(d.r, i === 0 ? 0.016 : 0.009, 6, 220), mat);
    mesh.userData = d;
    ringMats.push({ mat, second: d.second });
    rings.push(mesh);
    pivot.add(mesh);
  });

  // Small luminous beads riding on two rings
  const beadGeo = new THREE.SphereGeometry(0.055, 12, 12);
  const beadMatA = new THREE.MeshBasicMaterial({ color: accentCur, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false });
  const beadMatB = new THREE.MeshBasicMaterial({ color: white, blending: THREE.AdditiveBlending, transparent: true, opacity: 0.85, depthWrite: false });
  const beadA = new THREE.Mesh(beadGeo, beadMatA);
  const beadB = new THREE.Mesh(beadGeo, beadMatB);
  beadB.scale.setScalar(0.7);
  pivot.add(beadA, beadB);

  /* ---------- Orbit shards (instanced) ---------- */
  const SHARD_COUNT = 84;
  const shardGeo = new THREE.OctahedronGeometry(1, 0);
  const shardMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const shardsMesh = new THREE.InstancedMesh(shardGeo, shardMat, SHARD_COUNT);
  shardsMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  pivot.add(shardsMesh);

  const shards = [];
  for (let i = 0; i < SHARD_COUNT; i++) {
    const radius = 1.55 + Math.random() * 2.25;
    shards.push({
      radius,
      speed: (0.18 + Math.random() * 0.42) * (Math.random() > 0.5 ? 1 : -1),
      phase: Math.random() * Math.PI * 2,
      yBase: (Math.random() - 0.5) * 2.2,
      yAmp: 0.2 + Math.random() * 0.8,
      tilt: (Math.random() - 0.5) * 1.3,
      size: 0.035 + Math.random() * 0.1,
      colorMix: Math.random()
    });
  }
  const dummy = new THREE.Object3D();

  /* ---------- Floating code panels ---------- */
  const panelGroup = new THREE.Group();
  stage.add(panelGroup);
  const panelMats = [];
  const panelData = [];
  const panelDefs = [
    { pos: [-1.65, 1.0, -1.25], rot: [0.05, 0.34, -0.06], size: [2.25, 1.35], seed: 0.13, ph: 0.2 },
    { pos: [1.55, -1.1, -1.0], rot: [-0.04, -0.32, 0.07], size: [2.35, 1.4], seed: 0.47, ph: 1.4 },
    { pos: [0.95, 1.5, -1.85], rot: [0.1, -0.2, -0.04], size: [2.0, 1.2], seed: 0.72, ph: 2.7 },
    { pos: [-1.35, -1.38, -0.8], rot: [-0.08, 0.26, 0.05], size: [2.1, 1.25], seed: 0.31, ph: 3.9 },
    { pos: [1.85, 0.55, -2.3], rot: [0.02, -0.4, 0.02], size: [1.8, 1.1], seed: 0.88, ph: 5.0 }
  ];

  panelDefs.forEach((d) => {
    const mat = new THREE.ShaderMaterial({
      vertexShader: PANEL_VERT,
      fragmentShader: PANEL_FRAG,
      uniforms: {
        uTime: { value: 0 },
        uSeed: { value: d.seed },
        uVisibility: { value: 0 },
        uAccent: { value: accentCur }
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(d.size[0], d.size[1]), mat);
    mesh.position.set(d.pos[0], d.pos[1], d.pos[2]);
    mesh.rotation.set(d.rot[0], d.rot[1], d.rot[2]);
    panelGroup.add(mesh);
    panelMats.push(mat);
    panelData.push({
      mesh,
      base: { x: d.pos[0], y: d.pos[1], z: d.pos[2], rx: d.rot[0], ry: d.rot[1], rz: d.rot[2] },
      ph: d.ph
    });
  });

  /* ---------- Particle field ---------- */
  const PARTICLE_COUNT = window.innerWidth < 800 ? 900 : 1600;
  const particleGeo = new THREE.BufferGeometry();
  const positions = new Float32Array(PARTICLE_COUNT * 3);
  const scales = new Float32Array(PARTICLE_COUNT);
  const seeds = new Float32Array(PARTICLE_COUNT);

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const r = 2.4 + Math.pow(Math.random(), 0.62) * 10.5;
    const theta = Math.random() * Math.PI * 2;
    const y = (Math.random() - 0.5) * (2.2 + r * 0.5);
    positions[i * 3] = Math.cos(theta) * r;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = Math.sin(theta) * r - 1.0;
    scales[i] = 0.5 + Math.random() * 2.3;
    seeds[i] = Math.random();
  }
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particleGeo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
  particleGeo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));

  const particleUniforms = {
    uTime: { value: 0 },
    uPixelRatio: { value: 1 },
    uEnergy: { value: 0.7 },
    uPulse: { value: 0 },
    uAccent: { value: accentCur }
  };
  const particleMat = new THREE.ShaderMaterial({
    vertexShader: PARTICLE_VERT,
    fragmentShader: PARTICLE_FRAG,
    uniforms: particleUniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  particles.frustumCulled = false;
  scene.add(particles);

  /* ---------- Grid floor ---------- */
  const floorUniforms = {
    uTime: { value: 0 },
    uEnergy: { value: 0.72 },
    uAccent: { value: accentCur }
  };
  const floorMat = new THREE.ShaderMaterial({
    vertexShader: FLOOR_VERT,
    fragmentShader: FLOOR_FRAG,
    uniforms: floorUniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(70, 70), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, -2.45, -3);
  scene.add(floor);

  /* ---------- Resize ---------- */
  function resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    compact = w < 1050;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, compact ? 1.5 : 1.75));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = compact ? 50 : 42;
    camera.updateProjectionMatrix();
    particleUniforms.uPixelRatio.value = renderer.getPixelRatio();
    if (reduceMotion) renderFrame(0.016);
  }
  window.addEventListener('resize', resize);

  /* ---------- Frame ---------- */
  const clock = new THREE.Clock();

  function renderFrame(delta) {
    const dt = Math.min(delta, 0.05) || 0.016;
    time += dt * (reduceMotion ? 0.25 : 1);

    const poses = compact ? COMPACT_POSES : DESKTOP_POSES;
    const pose = poses[clamp(section, 0, poses.length - 1)];
    const stageCfg = compact ? STAGE.compact : STAGE.desktop;

    // Smooth pointer
    pointerSmooth.x = lerp(pointerSmooth.x, pointer.x, 1 - Math.exp(-dt * 4));
    pointerSmooth.y = lerp(pointerSmooth.y, pointer.y, 1 - Math.exp(-dt * 4));

    // Boost (hold to pulse)
    boostCur = lerp(boostCur, boostTarget, 1 - Math.exp(-dt * 5));
    const energy = pose.energy + boostCur * 1.05;

    // Accent colours
    const k = 1 - Math.exp(-dt * 2.6);
    accentCur.lerp(accentTarget, k);
    secondCur.lerp(secondTarget, k);

    // Stage transform
    stage.position.x = lerp(stage.position.x, stageCfg.x, 1 - Math.exp(-dt * 3));
    stage.position.y = lerp(stage.position.y, stageCfg.y, 1 - Math.exp(-dt * 3));
    stage.position.z = stageCfg.z;
    const stageScale = pose.scale * stageCfg.scale + Math.sin(time * 1.4) * 0.008 + boostCur * 0.045;
    stage.scale.setScalar(lerp(stage.scale.x, stageScale, 1 - Math.exp(-dt * 2.2)));

    // Camera (pose + gentle pointer parallax)
    const parallax = compact ? 0.35 : 1;
    const targetPosX = pose.pos[0] + pointerSmooth.x * 0.32 * parallax;
    const targetPosY = pose.pos[1] - pointerSmooth.y * 0.2 * parallax + Math.sin(time * 0.24) * 0.05;
    const camK = 1 - Math.exp(-dt * (reduceMotion ? 6 : 1.9));
    camPos.x = lerp(camPos.x, targetPosX, camK);
    camPos.y = lerp(camPos.y, targetPosY, camK);
    camPos.z = lerp(camPos.z, pose.pos[2], camK);
    camLook.x = lerp(camLook.x, pose.look[0], camK);
    camLook.y = lerp(camLook.y, pose.look[1], camK);
    camLook.z = lerp(camLook.z, pose.look[2], camK);
    camera.position.copy(camPos);
    camera.lookAt(camLook);

    // Core motion
    const spin = reduceMotion ? 0.15 : 1;
    pivot.rotation.y = time * 0.11 * spin + pointerSmooth.x * 0.34;
    pivot.rotation.x = Math.sin(time * 0.23) * 0.09 - pointerSmooth.y * 0.18;
    pivot.rotation.z = Math.sin(time * 0.17) * 0.035;
    core.rotation.y = -time * 0.08 * spin;
    core.rotation.z = time * 0.03 * spin;
    shell.rotation.y = time * 0.05 * spin;
    shell.rotation.x = -time * 0.04 * spin;
    outer.rotation.y = -time * 0.035 * spin;
    outer.rotation.z = time * 0.02 * spin;
    shellMat.opacity = 0.09 + boostCur * 0.1;
    outerMat.opacity = 0.045 + Math.sin(time * 0.8) * 0.015;

    // Uniforms
    coreUniforms.uTime.value = time;
    coreUniforms.uEnergy.value = energy;
    coreUniforms.uPulse.value = boostCur;
    particleUniforms.uTime.value = time;
    particleUniforms.uEnergy.value = energy;
    particleUniforms.uPulse.value = boostCur;
    floorUniforms.uTime.value = time;
    floorUniforms.uEnergy.value = energy;

    // Rings
    rings.forEach((ring, i) => {
      const d = ring.userData;
      ring.rotation.x = d.rx + Math.sin(time * 0.19 + d.ph) * 0.22;
      ring.rotation.y = d.ry + time * d.sp * (reduceMotion ? 0.25 : 1);
      ring.rotation.z = d.rz + Math.cos(time * 0.16 + d.ph) * 0.18;
      ringMats[i].mat.color.copy(d.second ? secondCur : accentCur);
      ringMats[i].mat.opacity = d.op * (0.78 + 0.22 * Math.sin(time * 0.6 + d.ph)) + boostCur * 0.12;
    });

    // Beads
    const ba = time * 0.55;
    beadA.position.set(Math.cos(ba) * 2.02, Math.sin(ba) * 0.75, Math.sin(ba) * 1.6);
    const bb = -time * 0.4 + 1.3;
    beadB.position.set(Math.cos(bb) * 2.28, Math.sin(bb * 0.8) * 1.2, Math.sin(bb) * 1.2);
    beadMatA.color.copy(accentCur);

    // Shards
    shards.forEach((s, i) => {
      const a = time * s.speed * spin + s.phase;
      dummy.position.set(
        Math.cos(a) * s.radius,
        s.yBase + Math.sin(a * 1.25 + s.phase) * s.yAmp,
        Math.sin(a) * s.radius * Math.sin(s.tilt + 0.75)
      );
      dummy.rotation.set(time * 0.5 + s.phase, a, 0.4);
      dummy.scale.setScalar(s.size * (0.85 + energy * 0.3));
      dummy.updateMatrix();
      shardsMesh.setMatrixAt(i, dummy.matrix);

      if (i % 5 === 0) colorScratch.copy(white);
      else if (i % 5 === 1) colorScratch.copy(secondCur);
      else colorScratch.copy(accentCur);
      colorScratch.multiplyScalar(0.72 + s.colorMix * 0.45);
      shardsMesh.setColorAt(i, colorScratch);
    });
    shardsMesh.instanceMatrix.needsUpdate = true;
    if (shardsMesh.instanceColor) shardsMesh.instanceColor.needsUpdate = true;

    // Panels
    panelData.forEach((p, i) => {
      p.mesh.position.x = p.base.x + Math.sin(time * 0.22 + p.ph) * 0.1;
      p.mesh.position.y = p.base.y + Math.sin(time * 0.42 + p.ph) * 0.12;
      p.mesh.rotation.y = p.base.ry + Math.sin(time * 0.26 + p.ph) * 0.1;
      p.mesh.rotation.x = p.base.rx + Math.cos(time * 0.3 + p.ph) * 0.04;
      panelMats[i].uniforms.uTime.value = time;
      panelMats[i].uniforms.uVisibility.value = lerp(
        panelMats[i].uniforms.uVisibility.value,
        pose.panel * (0.85 + 0.15 * Math.sin(time * 0.5 + p.ph)),
        1 - Math.exp(-dt * 2)
      );
    });

    renderer.render(scene, camera);
  }

  function loop() {
    renderFrame(clock.getDelta() * (reduceMotion ? 0.35 : 1));
  }

  // Initial placement
  const start = compact ? STAGE.compact : STAGE.desktop;
  stage.position.set(start.x, start.y, start.z);
  stage.scale.setScalar(start.scale);
  accentCur.set(lastAccentHex);
  accentTarget.set(lastAccentHex);
  resize();
  renderFrame(0.016);
  renderer.setAnimationLoop(loop);

  return {
    setSection(i) {
      section = clamp(i, 0, 5);
    },
    setAccent(hex) {
      lastAccentHex = hex;
      accentTarget.set(hex);
      // A cool complementary note for depth
      secondTarget.set(hex).offsetHSL(0.42, -0.05, 0.02);
    },
    setPointer(x, y) {
      pointer.x = clamp(x, -1, 1);
      pointer.y = clamp(y, -1, 1);
    },
    setBoost(on) {
      boostTarget = on ? 1 : 0;
    },
    dispose() {
      renderer.setAnimationLoop(null);
      window.removeEventListener('resize', resize);
    }
  };
}

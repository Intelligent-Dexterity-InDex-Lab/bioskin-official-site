// Bio-Skin interactive exploded view
// Geometry follows the IROS 2025 paper: 26x26 mm PCB with five Hall sensors,
// four springs, silicone body with five 5x2 mm magnets, a 20x20x12 mm frame
// (4 mm walls) carrying four 20x12 mm piezoresistive films, a heating-wire
// layer, a thermistor layer and the silicone contact surface.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const stage = document.getElementById('model-stage');
const slider = document.getElementById('explode');
const tip = document.getElementById('model-tip');
const layerItems = [...document.querySelectorAll('[data-layer]')];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

const COLORS = {
  normal: new THREE.Color('#2c5bd6'),
  shear: new THREE.Color('#8a43c7'),
  temp: new THREE.Color('#f08a18'),
  surface: new THREE.Color('#5d7a72'),
};

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
} catch (e) {
  stage.classList.add('no-webgl');
  throw e;
}
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
stage.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

const camera = new THREE.PerspectiveCamera(32, 1, 1, 1000);
const VIEW_DIR = new THREE.Vector3(0.6, 0.58, 0.66).normalize();
let viewDist = 128;
camera.position.copy(VIEW_DIR).multiplyScalar(viewDist);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.enablePan = false;
controls.minDistance = 55;
controls.maxDistance = 260;
controls.target.set(0, 15, 0);
controls.autoRotate = !reduceMotion;
controls.autoRotateSpeed = 0.7;

const key = new THREE.DirectionalLight(0xffffff, 1.6);
key.position.set(30, 60, 25);
scene.add(key, new THREE.HemisphereLight(0xffffff, 0x8fa39d, 0.6));

// ---------- materials ----------
const mat = {
  pcb: new THREE.MeshStandardMaterial({ color: '#1d6a45', roughness: 0.55 }),
  pad: new THREE.MeshStandardMaterial({ color: '#d6b36a', metalness: 0.9, roughness: 0.3 }),
  chip: new THREE.MeshStandardMaterial({ color: '#1c1d20', roughness: 0.45 }),
  conn: new THREE.MeshStandardMaterial({ color: '#efece4', roughness: 0.5 }),
  steel: new THREE.MeshStandardMaterial({ color: '#c9ccd0', metalness: 1, roughness: 0.28 }),
  magnet: new THREE.MeshStandardMaterial({ color: '#b9bcc0', metalness: 1, roughness: 0.22 }),
  silicone: new THREE.MeshPhysicalMaterial({
    color: '#f3f1ec', roughness: 0.55, transmission: 0.35, thickness: 2,
    transparent: true, opacity: 0.93,
  }),
  frame: new THREE.MeshStandardMaterial({ color: '#2b2e33', roughness: 0.9 }),
  nichrome: new THREE.MeshStandardMaterial({ color: '#c58a3a', metalness: 0.85, roughness: 0.32 }),
  bead: new THREE.MeshStandardMaterial({ color: '#111214', roughness: 0.25 }),
};

function filmTexture() {
  const c = document.createElement('canvas');
  c.width = 400; c.height = 240;
  const g = c.getContext('2d');
  g.fillStyle = '#e9e6df'; g.fillRect(0, 0, 400, 240);
  g.strokeStyle = '#6d6f73'; g.lineWidth = 16; g.lineJoin = 'round';
  g.beginPath();
  let x = 40; g.moveTo(x, 200);
  for (let i = 0; i < 8; i++) {
    g.lineTo(x, 40); x += 20; g.lineTo(x, 40); g.lineTo(x, 200); x += 20; g.lineTo(x, 200);
  }
  g.stroke();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// ---------- parts ----------
const MAG_POS = [[0, 0], [6.5, 6.5], [-6.5, 6.5], [6.5, -6.5], [-6.5, -6.5]];
const layers = {}; // name -> { group, base: Vector3, explode: Vector3, modality }

function addLayer(name, group, baseY, explodeVec, modality) {
  group.position.y = baseY;
  group.userData.layer = name;
  group.traverse((o) => { if (o.isMesh) { o.userData.layer = name; o.material = o.material.clone(); } });
  scene.add(group);
  layers[name] = { group, base: group.position.clone(), explode: explodeVec, modality };
}

// 1. PCB with Hall-effect sensors
{
  const g = new THREE.Group();
  const s = new THREE.Shape();
  const h = 13, r = 1.5;
  s.moveTo(-h + r, -h); s.lineTo(h - r, -h); s.quadraticCurveTo(h, -h, h, -h + r);
  s.lineTo(h, h - r); s.quadraticCurveTo(h, h, h - r, h); s.lineTo(-h + r, h);
  s.quadraticCurveTo(-h, h, -h, h - r); s.lineTo(-h, -h + r); s.quadraticCurveTo(-h, -h, -h + r, -h);
  for (const [x, z] of [[10.5, 10.5], [-10.5, 10.5], [10.5, -10.5], [-10.5, -10.5]]) {
    const p = new THREE.Path(); p.absarc(x, z, 1.5, 0, Math.PI * 2, true); s.holes.push(p);
  }
  const board = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 1.6, bevelEnabled: false }), mat.pcb);
  board.rotation.x = -Math.PI / 2; board.position.y = 0;
  g.add(board);
  for (const [x, z] of MAG_POS) {
    const chip = new THREE.Mesh(new THREE.BoxGeometry(2.9, 1.1, 1.6), mat.chip);
    chip.position.set(x, 2.15, z); g.add(chip);
    for (const dx of [-1, 0, 1]) {
      const pad = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.08, 1), mat.pad);
      pad.position.set(x + dx * 0.95, 1.64, z + (dx === 0 ? -1.1 : 1.1)); g.add(pad);
    }
  }
  const conn = new THREE.Mesh(new THREE.BoxGeometry(12, 1.2, 2.4), mat.conn);
  conn.position.set(0, 2.2, 11.2); g.add(conn);
  addLayer('pcb', g, 0, new THREE.Vector3(0, 0, 0), 'normal');
}

// 2. springs
{
  const g = new THREE.Group();
  class Helix extends THREE.Curve {
    getPoint(t) {
      const a = t * Math.PI * 2 * 4;
      return new THREE.Vector3(Math.cos(a) * 1.1, t * 3, Math.sin(a) * 1.1);
    }
  }
  const geo = new THREE.TubeGeometry(new Helix(), 160, 0.16, 8, false);
  for (const [x, z] of [[0, 9], [0, -9], [9, 0], [-9, 0]]) {
    const sp = new THREE.Mesh(geo, mat.steel); sp.position.set(x, 0, z); g.add(sp);
  }
  addLayer('springs', g, 1.6, new THREE.Vector3(0, 7, 0), 'normal');
}

// 3. silicone body with five magnets
{
  const g = new THREE.Group();
  const slab = new THREE.Mesh(new RoundedBoxGeometry(20, 3, 20, 3, 0.6), mat.silicone);
  slab.position.y = 2.5; g.add(slab);
  for (const [x, z] of MAG_POS) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 2.5, 2, 40), mat.magnet);
    m.position.set(x, 1, z); g.add(m);
  }
  addLayer('magnets', g, 4.6, new THREE.Vector3(0, 15, 0), 'normal');
}

// 4. frame with piezoresistive films (four walls move outward)
const walls = [];
{
  const tex = filmTexture();
  const filmMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6, metalness: 0.2 });
  const defs = [
    { pos: [0, 12], rot: 0 }, { pos: [0, -12], rot: Math.PI },
    { pos: [12, 0], rot: Math.PI / 2 }, { pos: [-12, 0], rot: -Math.PI / 2 },
  ];
  for (const d of defs) {
    const g = new THREE.Group();
    const wall = new THREE.Mesh(new THREE.BoxGeometry(28, 12, 4), mat.frame);
    g.add(wall);
    const film = new THREE.Mesh(new THREE.PlaneGeometry(19.6, 11.4), filmMat);
    film.position.z = -2.02; film.rotation.y = Math.PI; g.add(film);
    if (d.rot === 0 || d.rot === Math.PI) {
      for (const sx of [-10.5, 10.5]) {
        const peg = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 1.6, 20), mat.frame);
        peg.position.set(sx, -6.8, -1.5); g.add(peg);
      }
    }
    g.rotation.y = d.rot;
    g.position.set(d.pos[0], 0, d.pos[1]);
    const out = new THREE.Vector3(d.pos[0], 0, d.pos[1]).normalize().multiplyScalar(16);
    out.y = 8;
    addLayer('frame-' + walls.length, g, 7.6, out, 'shear');
    walls.push(layers['frame-' + walls.length]);
  }
}

// 5. heating wire layer
{
  const g = new THREE.Group();
  const slab = new THREE.Mesh(new RoundedBoxGeometry(20, 2.6, 20, 3, 0.6), mat.silicone);
  slab.position.y = 1.3; g.add(slab);
  const pts = [];
  const rows = 6;
  for (let i = 0; i < rows; i++) {
    const z = -7.5 + i * 3;
    const a = i % 2 === 0 ? -8 : 8;
    pts.push(new THREE.Vector3(a, 2.75, z), new THREE.Vector3(-a, 2.75, z));
  }
  const path = new THREE.CurvePath();
  for (let i = 0; i < pts.length - 1; i++) path.add(new THREE.LineCurve3(pts[i], pts[i + 1]));
  const wire = new THREE.Mesh(new THREE.TubeGeometry(path, 400, 0.35, 8, false), mat.nichrome);
  g.add(wire);
  addLayer('heater', g, 8.6, new THREE.Vector3(0, 27, 0), 'temp');
}

// 6. thermistor layer
{
  const g = new THREE.Group();
  const slab = new THREE.Mesh(new RoundedBoxGeometry(20, 2.4, 20, 3, 0.6), mat.silicone);
  slab.position.y = 1.2; g.add(slab);
  const bead = new THREE.Mesh(new THREE.SphereGeometry(1.2, 32, 20), mat.bead);
  bead.position.set(0, 3.0, 0); g.add(bead);
  addLayer('thermistor', g, 11.2, new THREE.Vector3(0, 36, 0), 'temp');
}

// 7. contact surface
{
  const g = new THREE.Group();
  const cap = new THREE.Mesh(new RoundedBoxGeometry(20, 4, 20, 5, 1.8), mat.silicone);
  cap.position.y = 2; g.add(cap);
  addLayer('surface', g, 13.6, new THREE.Vector3(0, 46, 0), 'surface');
}

// ---------- explode / highlight ----------
let explodeT = 0;
function applyExplode(t) {
  explodeT = t;
  const e = t * t * (3 - 2 * t);
  for (const L of Object.values(layers)) {
    L.group.position.copy(L.base).addScaledVector(L.explode, e);
  }
  controls.target.y = 8 + e * 22;
}

function layerKey(name) { return name.startsWith('frame') ? 'frame' : name; }

let active = null;
function highlight(key) {
  if (key === active) return;
  active = key;
  for (const [name, L] of Object.entries(layers)) {
    const on = key && layerKey(name) === key;
    const col = COLORS[L.modality];
    L.group.traverse((o) => {
      if (!o.isMesh) return;
      o.material.emissive?.copy(on ? col : new THREE.Color(0));
      o.material.emissiveIntensity = on ? 0.55 : 0;
    });
  }
  layerItems.forEach((li) => li.classList.toggle('is-active', li.dataset.layer === key));
  needsRender = true;
}

// read live, so the label follows the page language
const layerName = (k) => layerItems.find((li) => li.dataset.layer === k)?.querySelector('.layer-name').textContent || '';

layerItems.forEach((li) => {
  li.addEventListener('mouseenter', () => highlight(li.dataset.layer));
  li.addEventListener('focus', () => highlight(li.dataset.layer));
  li.addEventListener('mouseleave', () => highlight(null));
  li.addEventListener('blur', () => highlight(null));
});

// ---------- pointer picking ----------
const ray = new THREE.Raycaster();
const ptr = new THREE.Vector2();
const meshes = [];
scene.traverse((o) => { if (o.isMesh) meshes.push(o); });

renderer.domElement.addEventListener('pointermove', (ev) => {
  const r = renderer.domElement.getBoundingClientRect();
  ptr.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ptr, camera);
  const hit = ray.intersectObjects(meshes, false)[0];
  if (hit) {
    const k = layerKey(hit.object.userData.layer);
    highlight(k);
    tip.textContent = layerName(k);
    tip.style.transform = `translate(${ev.clientX - r.left + 14}px, ${ev.clientY - r.top + 14}px)`;
    tip.hidden = false;
  } else {
    highlight(null);
    tip.hidden = true;
  }
});
renderer.domElement.addEventListener('pointerleave', () => { highlight(null); tip.hidden = true; });

// ---------- slider + intro ----------
slider.addEventListener('input', () => { applyExplode(slider.value / 100); needsRender = true; });

function stopAuto() { controls.autoRotate = false; }
renderer.domElement.addEventListener('pointerdown', stopAuto);
slider.addEventListener('pointerdown', stopAuto);

let intro = reduceMotion ? null : { t0: performance.now() + 500, dur: 1800, to: 0.72 };
applyExplode(reduceMotion ? 0.72 : 0);
slider.value = reduceMotion ? 72 : 0;

// ---------- render loop ----------
let needsRender = true;
let visible = true;
new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(stage);

function resize() {
  const w = stage.clientWidth, h = stage.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  const want = 128 * Math.max(1, 1.05 / camera.aspect);
  if (Math.abs(want - viewDist) > 1) {
    const off = camera.position.clone().sub(controls.target).setLength(want);
    camera.position.copy(controls.target).add(off);
    viewDist = want;
  }
  needsRender = true;
}
new ResizeObserver(resize).observe(stage);
resize();

controls.addEventListener('change', () => { needsRender = true; });

function frame(now) {
  requestAnimationFrame(frame);
  if (!visible) return;
  if (intro && now >= intro.t0) {
    const k = Math.min(1, (now - intro.t0) / intro.dur);
    applyExplode(k * intro.to);
    slider.value = Math.round(k * intro.to * 100);
    if (k === 1) intro = null;
    needsRender = true;
  }
  controls.update();
  if (needsRender || controls.autoRotate) {
    renderer.render(scene, camera);
    needsRender = false;
  }
}
requestAnimationFrame(frame);
stage.classList.add('is-ready');
window.__bioskin = { applyExplode, highlight, renderer, scene, camera, controls };

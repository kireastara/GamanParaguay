// Aquaterra · motor de render 3D (three.js r170 local). Construye la casa desde un plano «aq-plano» y permite recorrerla.
// Incluye: texturas PBR, entorno exterior, ciclo día/noche con luces por estancia, puertas que se abren y cierran,
// altura de techo editable en vivo y colocación de muebles que nunca atraviesa paredes.
import * as THREE from './vendor/three/three.module.min.js';
import { GLTFLoader } from './vendor/three/GLTFLoader.js';
import { OrbitControls } from './vendor/three/OrbitControls.js';
import { Sky } from './vendor/three/Sky.js';
import { EffectComposer } from './vendor/three/EffectComposer.js';
import { RenderPass } from './vendor/three/RenderPass.js';
import { UnrealBloomPass } from './vendor/three/UnrealBloomPass.js';
import { OutputPass } from './vendor/three/OutputPass.js';
import { analyze } from './aq-plan.js?v=6';
import { makeTextures, loadManifest, applyRealTextures } from './aq-r3d-mats.js';
import { buildExterior, buildNight, wind, windify } from './aq-r3d-env.js?v=3';

export const STEPS = ['Leyendo el plano', 'Terreno y cielo', 'Levantando muros', 'Puertas y ventanas', 'Suelos y techos', 'Muebles 3D', 'Amueblando', 'Luces y sombras'];
const BASE = new URL('.', import.meta.url).href;
// modelos 3D: cada hueco prueba sus candidatos en orden (assets/aq-assets.json + modelos ya incluidos)
const LEGACY = { sofa_03: {}, modern_coffee_table_01: { rot: 90 }, dining_chair_02: {}, round_wooden_table_01: {}, ClassicNightstand_01: {}, modern_ceiling_lamp_01: { hang: true }, wooden_display_shelves_01: { rot: -90 }, potted_plant_02: {} };
const PICK = {
  sofaL: ['sofa_03'], sofaM: ['sofa_02'], sofaS: ['sofa_2p_156'], armchair: ['modern_arm_chair_01', 'mid_century_lounge_chair'], ottoman: ['Ottoman_01'],
  coffee: ['coffee_table_round_01', 'modern_coffee_table_01'], coffeeR: ['modern_coffee_table_01'], chair: ['dining_chair_02'], table: ['round_wooden_table_01'], tableR: ['wooden_table_02'], stool: ['bar_chair_round_01'],
  night: ['side_table_01', 'ClassicNightstand_01'], bedD: ['bed_double_160'], bedS: ['bed_single_90'], wardL: ['wardrobe_150'], wardS: ['wardrobe_100'], dresser: ['drawer_cabinet'], sideboard: ['modern_wooden_cabinet'],
  shelf: ['wooden_display_shelves_01'], outdoor: ['outdoor_table_chair_set_01'],
  lamp: ['modern_ceiling_lamp_01'], pendant: ['lamp_pendant_01'], pendantI: ['hanging_industrial_lamp'], fan: ['ceiling_fan'], tlamp: ['lamp_table_01'], flamp: ['lamp_floor_01'], dlamp: ['desk_lamp_arm_01'],
  wallLamp: ['industrial_wall_lamp', 'industrial_wall_sconce'], street: ['street_lamp_01'], doorIn: ['door_interior_80'], doorEntry: ['door_entry_90']
};
const EXT_CATS = ['tree', 'shrub', 'hedge', 'grass', 'flower', 'rock', 'mountains'];
const EYE = 1.62, UP = new THREE.Vector3(0, 1, 0), PI = Math.PI, D2R = PI / 180;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const back = t => { const c = 1.4; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const angDiff = (a, b) => { let d = b - a; while (d > PI) d -= 2 * PI; while (d < -PI) d += 2 * PI; return d; };
const r2 = v => Math.round(v * 100) / 100;

function materials(T) {
  const S = o => new THREE.MeshStandardMaterial(o);
  const tex = (t, o = {}) => S(Object.assign({ map: t.map, normalMap: t.normalMap, roughnessMap: t.roughnessMap, roughness: 1 }, o));
  const foliage = (map, o = {}) => { const m = S(Object.assign({ map, alphaTest: 0.42, side: THREE.DoubleSide, roughness: 0.78 }, o)); return m; };
  const glow = (color, emissive, base, o = {}) => { const m = S(Object.assign({ color, emissive, emissiveIntensity: 0, roughness: 0.6 }, o)); m.userData.glow = base; return m; };
  const M = {
    paint: tex(T.paint), facade: tex(T.stucco), ceil: tex(T.paint, { color: 0xfbfaf7, normalScale: new THREE.Vector2(0.4, 0.4) }), roof: tex(T.roof),
    wallTile: tex(T.btile), wood: tex(T.wood), tile: tex(T.ktile), bathFloor: tex(T.ktile), deck: tex(T.deck), pavers: tex(T.pavers), sidewalk: tex(T.pavers), rug: S({ map: T.rug.map, roughness: 1 }),
    rock: tex(T.rock), bark: tex(T.bark), forest: S({ color: 0x9aa88a, roughness: 0.95 }),
    leaf: foliage(T.leaf), leaf2: foliage(T.leaf2), lapacho: foliage(T.lapacho), lapachoY: foliage(T.lapachoY), hibisco: foliage(T.hibisco), frond: foliage(T.frond),
    tuft: foliage(T.tuft, { alphaTest: 0.5, roughness: 0.9 }), flowers: foliage(T.flowers, { alphaTest: 0.5 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0xe2eff2, roughness: 0.03, metalness: 0, transparent: true, opacity: 0.16, depthWrite: false, envMapIntensity: 1.6 }),
    frame: S({ color: 0x2a2b2d, roughness: 0.38, metalness: 0.65 }), oak: tex(T.veneer), front: tex(T.veneer, { color: 0x7a5236 }),
    white: S({ color: 0xf3f1ec, roughness: 0.45 }), stone: S({ color: 0x3b3936, roughness: 0.25 }), steel: S({ color: 0xc7c9cb, roughness: 0.28, metalness: 1 }), brass: S({ color: 0xc9a46a, roughness: 0.3, metalness: 1 }),
    black: S({ color: 0x141517, roughness: 0.15, metalness: 0.2 }), ceramic: S({ color: 0xfbfbf9, roughness: 0.12 }), linen: S({ color: 0xe8e1d5, roughness: 1 }), fabric: S({ color: 0x9a8e7e, roughness: 1 }),
    pillow: S({ color: 0xf7f4ef, roughness: 1 }), accent: S({ color: 0xb8653a, roughness: 1 }), sage: S({ color: 0x7a8a5e, roughness: 0.95 }), duvet: S({ color: 0xece6dc, roughness: 1 }),
    mirror: S({ color: 0xffffff, roughness: 0.02, metalness: 1 }), dome: S({ color: 0x1d1e20, roughness: 0.35, metalness: 0.6, side: THREE.DoubleSide }), tv: S({ color: 0x0b0c0e, roughness: 0.08, metalness: 0.3 }),
    bulb: glow(0xfff6e8, 0xffe2b8, 6), shade: glow(0xf1e9dc, 0xffc98a, 1.4, { side: THREE.DoubleSide, roughness: 1 }), led: glow(0xffffff, 0xfff0d4, 3), glowOut: glow(0xfff3dc, 0xffd59a, 5), diffuser: glow(0xf7f5f0, 0xfff1dc, 3.5)
  };
  M.render = M.facade;
  M.bark.userData.span = 1;
  return M;
}
function boxGeo(w, h, d) {
  const g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv, dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { const i = f * 4 + k; uv.setXY(i, uv.getX(i) * dims[f][0], uv.getY(i) * dims[f][1]); }
  g.translate(0, h / 2, 0); return g;
}
// UV en coordenadas de mundo (metros): la textura continúa entre tramos de muro y entre estancias
function worldUV(g, ox, oy, oz) {
  const p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i)), x = p.getX(i) + ox, y = p.getY(i) + oy, z = p.getZ(i) + oz;
    if (ay >= ax && ay >= az) uv.setXY(i, x, z); else if (ax >= az) uv.setXY(i, z * Math.sign(n.getX(i) || 1), y); else uv.setXY(i, -x * Math.sign(n.getZ(i) || 1), y);
  }
  return g;
}
function mesh(geo, mat, x = 0, y = 0, z = 0) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; return m; }
const add = (g, geo, mat, x, y, z) => { const m = mesh(geo, mat, x, y, z); g.add(m); return m; };
const cyl = (r, h, seg = 28, r2b) => { const g = new THREE.CylinderGeometry(r, r2b ?? r, h, seg); g.translate(0, h / 2, 0); return g; };
const sub = (ivs, a, b) => ivs.flatMap(([p, q]) => (b <= p || a >= q) ? [[p, q]] : [[p, a], [b, q]].filter(([x, y]) => y - x > 0.05));
const rounded = (w, h, d, r) => { const s = new THREE.Shape(), x = -w / 2, y = -d / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + d - r); s.quadraticCurveTo(x + w, y + d, x + w - r, y + d); s.lineTo(x + r, y + d); s.quadraticCurveTo(x, y + d, x, y + d - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: true, bevelThickness: Math.min(0.03, h / 4), bevelSize: Math.min(0.03, r / 2), bevelSegments: 3, curveSegments: 6 }); g.rotateX(-PI / 2); g.translate(0, 0, 0); g.computeVertexNormals(); return g; };

// — muebles e iluminación procedurales (frente hacia +Z, base en y=0) —
const F = {
  bed(M, W) {
    const g = new THREE.Group(), L = 2.05;
    add(g, boxGeo(W + 0.08, 0.28, L), M.oak, 0, 0.04, 0); add(g, boxGeo(W, 0.24, L - 0.06), M.pillow, 0, 0.32, 0.02);
    const du = add(g, rounded(W + 0.1, 0.09, L * 0.7, 0.06), M.duvet, 0, 0.52, L / 2 - L * 0.35); void du;
    add(g, rounded(W + 0.14, 0.06, 0.5, 0.04), M.accent, 0, 0.6, L / 2 - 0.4);
    const n = W > 1.2 ? 2 : 1; for (let i = 0; i < n; i++) add(g, rounded(W > 1.2 ? 0.62 : 0.7, 0.13, 0.4, 0.08), M.pillow, n > 1 ? (i ? 1 : -1) * W / 4 : 0, 0.56, -L / 2 + 0.32);
    add(g, rounded(W + 0.18, 1.0, 0.1, 0.04), M.fabric, 0, 0.12, -L / 2 - 0.05);
    return { g, w: W + 0.18, d: L + 0.1, h: 1.12 };
  },
  wardrobe(M, W) { const g = new THREE.Group(); add(g, boxGeo(W, 2.3, 0.6), M.white, 0, 0, 0); const n = Math.max(2, Math.round(W / 0.6)); for (let i = 1; i < n; i++) add(g, boxGeo(0.006, 2.24, 0.004), M.black, -W / 2 + i * W / n, 0.03, 0.301); for (let i = 0; i < n; i++) add(g, boxGeo(0.02, 0.35, 0.025), M.steel, -W / 2 + (i + 0.5) * W / n + (i % 2 ? -1 : 1) * (W / n / 2 - 0.06), 1.0, 0.31); return { g, w: W, d: 0.6, h: 2.3 }; },
  kitchen(M, L, upper, fridge) { const g = new THREE.Group(); let x0 = -L / 2; if (fridge) { add(g, boxGeo(0.66, 2.05, 0.64), M.steel, x0 + 0.33, 0, 0.01); x0 += 0.68; } const cl = L / 2 - x0, cx = (x0 + L / 2) / 2; add(g, boxGeo(cl, 0.1, 0.55), M.black, cx, 0, -0.02); add(g, boxGeo(cl, 0.76, 0.6), M.white, cx, 0.1, 0); add(g, boxGeo(cl + 0.02, 0.04, 0.63), M.stone, cx, 0.86, 0.015); for (let i = 1; i < Math.round(cl / 0.6); i++) add(g, boxGeo(0.005, 0.74, 0.004), M.black, x0 + i * cl / Math.round(cl / 0.6), 0.11, 0.301); add(g, boxGeo(0.58, 0.008, 0.5), M.black, cx - cl * 0.22, 0.9, 0); add(g, boxGeo(0.5, 0.012, 0.4), M.steel, cx + cl * 0.22, 0.895, 0); add(g, cyl(0.015, 0.3, 12), M.steel, cx + cl * 0.22, 0.9, -0.24); let led = null; if (upper) { add(g, boxGeo(cl, 0.72, 0.35), M.white, cx, 1.48, -0.125); led = add(g, boxGeo(cl - 0.1, 0.012, 0.03), M.led, cx, 1.465, 0.02); led.castShadow = false; } return { g, w: L, d: 0.63, h: 2.2, led: upper ? { x: cx, y: 1.4, z: 0.1, len: cl } : null }; },
  island(M, stools = true) { const g = new THREE.Group(); add(g, boxGeo(1.8, 0.88, 0.9), M.white, 0, 0, 0); add(g, boxGeo(1.95, 0.04, 1.05), M.stone, 0, 0.88, 0); if (stools) [-0.45, 0.45].forEach(x => { add(g, cyl(0.025, 0.62, 12), M.steel, x, 0.02, 0.85); add(g, cyl(0.2, 0.02), M.steel, x, 0, 0.85); add(g, cyl(0.19, 0.05), M.oak, x, 0.64, 0.85); }); return { g, w: 1.95, d: 1.05 + 0.4, h: 0.92 }; },
  tv(M) { const g = new THREE.Group(); add(g, boxGeo(1.8, 0.42, 0.42), M.oak, 0, 0.08, 0); [-0.8, 0.8].forEach(x => add(g, boxGeo(0.04, 0.08, 0.3), M.black, x, 0, 0)); add(g, boxGeo(0.3, 0.06, 0.18), M.black, 0, 0.5, -0.02); add(g, boxGeo(1.3, 0.76, 0.045), M.tv, 0, 0.56, -0.02); return { g, w: 1.8, d: 0.42, h: 1.32 }; },
  vanity(M) { const g = new THREE.Group(); add(g, boxGeo(0.8, 0.45, 0.46), M.oak, 0, 0.4, 0.02); add(g, boxGeo(0.82, 0.03, 0.5), M.ceramic, 0, 0.85, 0.02); add(g, cyl(0.17, 0.11), M.ceramic, 0, 0.88, 0.05); add(g, cyl(0.014, 0.22, 12), M.steel, 0, 0.88, -0.17); add(g, boxGeo(0.7, 0.8, 0.02), M.mirror, 0, 1.12, -0.23); const bar = add(g, boxGeo(0.6, 0.04, 0.05), M.diffuser, 0, 1.98, -0.22); bar.castShadow = false; return { g, w: 0.82, d: 0.5, h: 2.0, sconce: { x: 0, y: 1.9, z: 0 } }; },
  toilet(M) { const g = new THREE.Group(); const b = add(g, cyl(0.19, 0.4), M.ceramic, 0, 0, 0.06); b.scale.z = 1.35; add(g, boxGeo(0.36, 0.03, 0.46), M.white, 0, 0.4, 0.06); add(g, boxGeo(0.4, 0.42, 0.12), M.ceramic, 0, 0.3, -0.24); add(g, boxGeo(0.2, 0.14, 0.012), M.steel, 0, 1.0, -0.3); return { g, w: 0.42, d: 0.62, h: 0.75 }; },
  shower(M) { const g = new THREE.Group(); add(g, boxGeo(0.9, 0.05, 0.9), M.ceramic, 0, 0, 0); const gl = add(g, boxGeo(0.012, 2.0, 0.9), M.glass, 0.44, 0.05, 0); gl.castShadow = false; add(g, cyl(0.12, 0.012), M.steel, 0, 2.05, -0.15); add(g, boxGeo(0.02, 0.8, 0.02), M.steel, 0, 1.3, -0.44); return { g, w: 0.9, d: 0.9, h: 2.1 }; },
  desk(M) { const g = new THREE.Group(); add(g, boxGeo(1.4, 0.03, 0.7), M.oak, 0, 0.72, 0); [[-0.66, -0.31], [0.66, -0.31], [-0.66, 0.31], [0.66, 0.31]].forEach(([x, z]) => add(g, boxGeo(0.035, 0.72, 0.035), M.black, x, 0, z)); add(g, boxGeo(0.36, 0.015, 0.25), M.steel, 0.2, 0.75, 0.05); return { g, w: 1.4, d: 0.7, h: 0.75 }; },
  console(M) { const g = new THREE.Group(); add(g, boxGeo(1.0, 0.03, 0.34), M.oak, 0, 0.8, 0); [-0.46, 0.46].forEach(x => add(g, boxGeo(0.03, 0.8, 0.3), M.black, x, 0, 0)); return { g, w: 1.0, d: 0.34, h: 0.83 }; },
  washer(M) { const g = new THREE.Group(); [-0.31, 0.31].forEach(x => { add(g, boxGeo(0.6, 0.85, 0.6), M.white, x, 0, 0); const d = add(g, new THREE.CylinderGeometry(0.19, 0.19, 0.03, 28), M.black, x, 0.45, 0.3); d.rotation.x = PI / 2; }); add(g, boxGeo(1.24, 0.03, 0.62), M.stone, 0, 0.85, 0); return { g, w: 1.24, d: 0.62, h: 0.88 }; },
  rug(M, w, d) { const g = new THREE.Group(); const p = new THREE.Mesh(new THREE.PlaneGeometry(w, d), M.rug); p.rotation.x = -PI / 2; p.position.y = 0.006; p.receiveShadow = true; g.add(p); return { g, w, d, h: 0.01 }; },
  sofa(M, W) {
    const g = new THREE.Group(), D = 0.92;
    add(g, rounded(W, 0.42, D, 0.06), M.fabric, 0, 0.08, 0); add(g, rounded(W - 0.04, 0.5, 0.22, 0.08), M.fabric, 0, 0.42, -D / 2 + 0.13);
    [-1, 1].forEach(s => add(g, rounded(0.2, 0.62, D, 0.07), M.fabric, s * (W / 2 - 0.1), 0.06, 0));
    const n = W > 1.8 ? 3 : 2, cw = (W - 0.4) / n; for (let i = 0; i < n; i++) add(g, rounded(cw - 0.02, 0.13, D - 0.3, 0.06), M.linen, -W / 2 + 0.2 + cw * (i + 0.5), 0.5, 0.1);
    [-1, 1].forEach(s => [-1, 1].forEach(t => add(g, cyl(0.02, 0.08, 8), M.black, s * (W / 2 - 0.08), 0, t * (D / 2 - 0.08))));
    return { g, w: W, d: D, h: 0.9 };
  },
  fallback(M, k) { const g = new THREE.Group(); const b = { sofa: [2.1, 0.8, 0.9, M.linen], coffee: [1.1, 0.4, 0.6, M.oak], chair: [0.45, 0.85, 0.5, M.oak], table: [1.1, 0.75, 1.1, M.oak], night: [0.45, 0.55, 0.4, M.oak], shelf: [1.0, 1.8, 0.35, M.oak], plant: [0.5, 1.1, 0.5, M.sage], lamp: [0.4, 0.3, 0.4, M.shade] }[k]; add(g, boxGeo(b[0], b[1], b[2]), b[3], 0, k === 'lamp' ? -b[1] : 0, 0); return { g, w: b[0], d: b[2], h: b[1] }; },
  // luminarias: devuelven la posición local de la luz (lx, ly, lz)
  tableLamp(M) { const g = new THREE.Group(); add(g, cyl(0.07, 0.02, 20), M.brass, 0, 0, 0); add(g, cyl(0.06, 0.22, 20, 0.085), M.ceramic, 0, 0.02, 0); add(g, cyl(0.008, 0.12, 8), M.brass, 0, 0.24, 0); const sh = add(g, new THREE.CylinderGeometry(0.11, 0.15, 0.2, 28, 1, true).translate(0, 0.1, 0), M.shade, 0, 0.3, 0); sh.castShadow = false; const b = add(g, new THREE.SphereGeometry(0.035, 12, 8), M.bulb, 0, 0.38, 0); b.castShadow = false; return { g, w: 0.3, d: 0.3, h: 0.5, lx: 0, ly: 0.4, lz: 0 }; },
  floorLamp(M) { const g = new THREE.Group(); add(g, cyl(0.16, 0.025, 28), M.black, 0, 0, 0); add(g, cyl(0.014, 1.45, 10), M.black, 0, 0.02, 0); const sh = add(g, new THREE.CylinderGeometry(0.17, 0.22, 0.3, 32, 1, true).translate(0, 0.15, 0), M.shade, 0, 1.38, 0); sh.castShadow = false; const b = add(g, new THREE.SphereGeometry(0.04, 12, 8), M.bulb, 0, 1.5, 0); b.castShadow = false; return { g, w: 0.45, d: 0.45, h: 1.7, lx: 0, ly: 1.5, lz: 0 }; },
  pendant(M, drop) { const g = new THREE.Group(); add(g, cyl(0.06, 0.02, 20), M.black, 0, -0.02, 0); add(g, cyl(0.004, drop, 6), M.black, 0, -drop, 0); const sh = add(g, new THREE.SphereGeometry(0.22, 32, 12, 0, PI * 2, 0, PI / 2).scale(1, 0.75, 1), M.dome, 0, -drop - 0.02, 0); sh.castShadow = false; const b = add(g, new THREE.SphereGeometry(0.05, 12, 8), M.bulb, 0, -drop - 0.06, 0); b.castShadow = false; const ring = add(g, new THREE.CircleGeometry(0.205, 32).rotateX(PI / 2), M.diffuser, 0, -drop - 0.025, 0); ring.castShadow = false; return { g, w: 0.45, d: 0.45, h: drop + 0.2, lx: 0, ly: -drop - 0.15, lz: 0 }; },
  pendants3(M, drop, L) { const g = new THREE.Group(); add(g, boxGeo(L, 0.03, 0.08), M.black, 0, -0.03, 0); [-1, 0, 1].forEach(i => { add(g, cyl(0.004, drop, 6), M.black, i * L / 3, -drop, 0); const gl = add(g, new THREE.SphereGeometry(0.11, 24, 16), M.diffuser, i * L / 3, -drop - 0.1, 0); gl.castShadow = false; }); return { g, w: L, d: 0.25, h: drop + 0.2, lx: 0, ly: -drop - 0.2, lz: 0 }; },
  plafon(M, r = 0.2) { const g = new THREE.Group(); add(g, cyl(r, 0.03, 32), M.white, 0, -0.03, 0); const d = add(g, new THREE.CylinderGeometry(r - 0.02, r - 0.02, 0.012, 32), M.diffuser, 0, -0.036, 0); d.castShadow = false; return { g, w: r * 2, d: r * 2, h: 0.04, lx: 0, ly: -0.25, lz: 0 }; },
  lantern(M) { const g = new THREE.Group(); add(g, boxGeo(0.14, 0.04, 0.12), M.frame, 0, 0.3, -0.06); const gl = add(g, boxGeo(0.12, 0.24, 0.12), M.glowOut, 0, 0.06, 0); gl.castShadow = false; add(g, boxGeo(0.16, 0.03, 0.16), M.frame, 0, 0.3, 0); add(g, boxGeo(0.16, 0.03, 0.16), M.frame, 0, 0.03, 0); return { g, w: 0.16, d: 0.16, h: 0.35, lx: 0, ly: 0.18, lz: 0.15 }; }
};

// — caché compartida de modelos y manifiesto: se reutiliza entre visores y permite precargar —
const SHARED = { gltf: null, cache: new Map(), man: null };
const manifestOnce = () => SHARED.man || (SHARED.man = loadManifest(BASE).catch(() => null));
const metaIn = (man, id) => (man && man.models && man.models[id]) || LEGACY[id] || null;
const fileIn = (id, m) => m && m.file ? `${BASE}assets/${m.file}` : `${BASE}assets/models/${id}/${id}.gltf.json`;
function loadShared(id, m) {
  if (!SHARED.gltf) SHARED.gltf = new GLTFLoader();
  if (!SHARED.cache.has(id)) SHARED.cache.set(id, new Promise(res => SHARED.gltf.load(fileIn(id, m), g => res(g.scene), undefined, () => res(null))));
  return SHARED.cache.get(id);
}
// — texturas procedurales: se generan una vez (en un Web Worker si se puede) y se reutilizan —
const TEXC = {};
function decodeTextures(msg) {
  const made = msg.texs.map(tx => {
    const c = document.createElement('canvas'); c.width = tx.w; c.height = tx.h;
    c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(tx.data.buffer || tx.data), tx.w, tx.h), 0, 0);
    const t = new THREE.CanvasTexture(c), p = tx.p;
    Object.keys(p).forEach(k => { if (k === 'repeat' || k === 'offset' || k === 'center') t[k].set(p[k][0], p[k][1]); else t[k] = p[k]; });
    t.needsUpdate = true; return t;
  });
  const dec = v => { if (v && typeof v === 'object') { if ('__tex' in v) return made[v.__tex]; if ('__color' in v) return new THREE.Color(v.__color[0], v.__color[1], v.__color[2]); if (Array.isArray(v)) return v.map(dec); const o = {}; for (const k in v) o[k] = dec(v[k]); return o; } return v; };
  return dec(msg.tree);
}
function texturesFor(low, bg) {
  if (TEXC[low]) return TEXC[low];
  if (!bg) return (TEXC[low] = Promise.resolve(makeTextures(low)));
  return (TEXC[low] = new Promise(res => {
    const local = () => res(makeTextures(low));
    if (typeof Worker === 'undefined' || typeof OffscreenCanvas === 'undefined') return local();
    let w; try { w = new Worker(new URL('./aq-r3d-tex-worker.js?v=1', import.meta.url), { type: 'module' }); } catch (_) { return local(); }
    const end = fn => { clearTimeout(to); try { w.terminate(); } catch (_) {} fn(); };
    const to = setTimeout(() => end(local), 30000);
    w.onmessage = e => end(() => { if (!e.data || !e.data.ok) return local(); try { res(decodeTextures(e.data)); } catch (_) { local(); } });
    w.onerror = () => end(local);
    w.postMessage({ low });
  }));
}
const isLow = () => matchMedia('(pointer:coarse)').matches || innerWidth < 800;

// Precarga en segundo plano (misma calidad: los mismos modelos y texturas que usará el visor).
export async function warmup() {
  texturesFor(isLow(), true);
  const man = await manifestOnce();
  Object.values(PICK).forEach(ids => { const id = ids.find(i => metaIn(man, i)); if (id) loadShared(id, metaIn(man, id)); });
}

export async function createViewer(el, input, cb = {}) {
  const low = isLow();
  const renderer = new THREE.WebGLRenderer({ antialias: !!low, preserveDrawingBuffer: false, powerPreference: 'high-performance' });
  const PR = Math.min(devicePixelRatio || 1, low ? 1.5 : 2);
  renderer.setPixelRatio(PR);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.8; renderer.outputColorSpace = THREE.SRGBColorSpace;
  const cv = renderer.domElement; cv.style.cssText = 'display:block;width:100%;height:100%;touch-action:none;outline:none'; cv.tabIndex = 0; el.appendChild(cv);
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0xdfe6ea);
  const camera = new THREE.PerspectiveCamera(60, 1, 0.05, 30000);
  const controls = new OrbitControls(camera, cv); controls.enableDamping = true; controls.maxPolarAngle = PI / 2 - 0.04; controls.autoRotate = true; controls.autoRotateSpeed = 0.7;
  controls.addEventListener('start', () => { controls.autoRotate = false; });
  // posprocesado: resplandor de las lámparas (bloom) en equipos de escritorio
  let composer = null, bloom = null;
  if (!low) {
    try {
      const rt = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 });
      composer = new EffectComposer(renderer, rt); composer.addPass(new RenderPass(scene, camera));
      bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.2, 0.55, 0.9); composer.addPass(bloom); composer.addPass(new OutputPass());
    } catch (e) { composer = null; bloom = null; renderer.dispose(); }
  }
  const resize = () => { const w = el.clientWidth || 1, h = el.clientHeight || 1; renderer.setSize(w, h, false); if (composer) { composer.setPixelRatio(PR); composer.setSize(w, h); } camera.aspect = w / h; camera.updateProjectionMatrix(); };
  const ro = new ResizeObserver(resize); ro.observe(el); resize();
  const draw = () => { if (composer) composer.render(); else renderer.render(scene, camera); };

  const anims = [];
  const anim = (ms, fn) => new Promise(res => anims.push({ t0: performance.now(), ms, fn, res }));
  const wait = ms => anim(ms, () => {});
  const frame = () => new Promise(r => requestAnimationFrame(() => r()));
  const prog = (step, f, extra) => cb.onProgress && cb.onProgress({ step, pct: Math.round(((step + clamp(f, 0, 1)) / STEPS.length) * 100), label: extra || STEPS[step] });

  let mode = 'orbit', tw = null, tour = null, dead = false, lift = 0, curRoom = null, mmFrame = 0;
  const P = { pos: new THREE.Vector3(), yaw: 0, pitch: 0, lv: 0 }, keys = new Set(), joy = { id: null, x: 0, y: 0, ox: 0, oy: 0 }, look = { id: null, x: 0, y: 0 };
  let solids = [], ceilings = [], rooms = [], an = null, plan = null, cx = 0, cz = 0, size = 12, center = new THREE.Vector3();
  // segunda planta: BASE1 = altura del suelo de arriba (0 si no hay); STAIRS = tramos de escalera de la planta baja
  let BASE1 = 0, STAIRS = [], upG = [], upperOn = true, curLv = 0; const anL = [];
  const lvOf = R => (R && R.planta) || 0, yLv = y => BASE1 && y > BASE1 + 0.8 ? 1 : 0;
  const stairAt = (px, pz) => STAIRS.find(S => px >= S.R.x && px <= S.R.x + S.R.w && pz >= S.R.y && pz <= S.R.y + S.R.d);
  const stairT = (S, px, pz) => { const d = (S.alongX ? px : pz) - S.lo; return clamp(((S.up > 0 ? d : S.L - d) - S.foot) / (S.L - S.land - S.foot), 0, 1); };
  // hueco en el suelo de arriba: la parte con peldaños (el último tramo es el rellano)
  const holeOf = S => { const a = S.up > 0 ? S.lo : S.lo + S.land, b = S.up > 0 ? S.lo + S.L - S.land : S.lo + S.L, R = S.R; return S.alongX ? [a, b, R.y, R.y + R.d] : [R.x, R.x + R.w, a, b]; };
  let roofOn = false;

  // — texturas y materiales —
  prog(0, 0.1, 'Preparando texturas');
  await new Promise(r => setTimeout(r, 30));
  const T = await texturesFor(low), M = materials(T); windify(M);
  const facadeKeys = { revoque: 'stucco', ladrillo: 'brick', piedra: 'stone' };
  let facade = 'revoque', wallColor = null;
  const manifest = await manifestOnce(), REAL = {};
  if (manifest) applyRealTextures(BASE, manifest, {
    revoque: { ids: ['plastered_wall_02', 'white_plaster_02'], target: 0xe4d9c6 }, ladrillo: { ids: ['red_brick_03', 'brick_wall_001'] }, piedra: { ids: ['stacked_stone_wall'] },
    paint: { ids: ['painted_plaster_wall', 'white_plaster_02'], mats: [M.paint], target: 0xebe7e0, mapless: true }, ceil: { ids: ['white_plaster_02', 'painted_plaster_wall'], mats: [M.ceil], target: 0xf4f2ee, mapless: true },
    btile: { ids: ['long_white_tiles', 'square_tiles_03'], mats: [M.wallTile], target: 0xeeece6 }, bathFloor: { ids: ['marble_tiles', 'square_tiles_03'], mats: [M.bathFloor] }, ktile: { ids: ['floor_tiles_06', 'terrazzo_tiles'], mats: [M.tile] },
    wood: { ids: ['wood_floor', 'wooden_floor_02'], mats: [M.wood] }, deck: { ids: ['terracotta_floor_tiles', 'oak_wood_planks'], mats: [M.deck] }, roof: { ids: ['concrete'], mats: [M.roof] },
    path: { ids: ['brick_pavement', 'sandy_gravel'], mats: [M.pavers] }, sidewalk: { ids: ['brushed_concrete', 'concrete'], mats: [M.sidewalk] }, rock: { ids: ['rocky_terrain_02'], mats: [M.rock] },
    veneer: { ids: ['fine_grained_wood'], mats: [M.oak] }, front: { ids: ['fine_grained_wood'], mats: [M.front], tint: 0x8a5e3e }, fabric: { ids: ['fabric_pattern_07'], mats: [M.fabric], target: 0xa89c8a },
    stone: { ids: ['granite_tile'], mats: [M.stone] }, grass: { ids: ['grass_ground'], target: 0x5b6f36 }, terrainRock: { ids: ['rocky_terrain_02'] }
  }, renderer, (k, set) => { REAL[k] = set; if (k === facade) refreshFacade(); if (k === 'paint' && wallColor) M.paint.color.set(wallColor); if ((k === 'grass' || k === 'terrainRock') && ext && ext.setGround) ext.setGround(k, set); });
  const setFacadeMat = k => { const t = REAL[k] || T[facadeKeys[k] || 'stucco']; M.facade.map = t.map; M.facade.normalMap = t.normalMap; M.facade.roughnessMap = t.roughnessMap; M.facade.color.copy(t.color || new THREE.Color(0xffffff)); if (t.roughnessMap) M.facade.roughness = 1; M.facade.needsUpdate = true; };
  const refreshFacade = () => setFacadeMat(facade);

  // — sol, luna, cielo y entorno —
  const sky = new Sky(); sky.scale.setScalar(10000); const su = sky.material.uniforms; su.turbidity.value = 5; su.rayleigh.value = 1.4; su.mieCoefficient.value = 0.004; su.mieDirectionalG.value = 0.8;
  const skyEnv = new Sky(); skyEnv.material = sky.material; skyEnv.scale.setScalar(10000); const envScene = new THREE.Scene(); envScene.add(skyEnv);
  const pmrem = new THREE.PMREMGenerator(renderer); let envRT = null, envDirty = true, envAt = 0;
  const sunDir = new THREE.Vector3(), moonDir = new THREE.Vector3();
  const sun = new THREE.DirectionalLight(0xfff1de, 3.2); sun.castShadow = true; sun.shadow.mapSize.set(low ? 1024 : 2048, low ? 1024 : 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03;
  const hemi = new THREE.HemisphereLight(0xdfeaf2, 0x8a7a62, 0.55);
  const night = buildNight(T); scene.add(night.group);
  scene.fog = new THREE.FogExp2(0xc5d3dc, 0.0011);
  let hour = cb.hour ?? 10.5, lightsMode = 'on', lightK = 1, lf = 0, lTarget = 0, dayF = 1;
  const fogDay = new THREE.Color(0xc4d2dc), fogDusk = new THREE.Color(0xd8a77e), fogNight = new THREE.Color(0x0b1222), tmpC = new THREE.Color();
  function applyTime() {
    const lat = -25.3 * D2R, dec = -9 * D2R, H = (hour - 12.25) * 15 * D2R;
    const E = -Math.cos(dec) * Math.sin(H), Nn = Math.sin(dec) * Math.cos(lat) - Math.cos(dec) * Math.sin(lat) * Math.cos(H), U = Math.sin(dec) * Math.sin(lat) + Math.cos(dec) * Math.cos(lat) * Math.cos(H);
    sunDir.set(E, U, -Nn).normalize(); moonDir.set(-sunDir.x * 0.7, Math.max(0.35, -sunDir.y), -sunDir.z * 0.7 + 0.25).normalize();
    const day = smooth(-0.1, 0.1, U), gold = 1 - smooth(0.04, 0.4, U); dayF = day;
    su.sunPosition.value.copy(sunDir); su.turbidity.value = 4 + gold * 6; su.rayleigh.value = 1.2 + gold * 1.6 + (1 - day) * 1.5; su.mieCoefficient.value = 0.004 + gold * 0.004;
    const sI = 3.4 * smooth(-0.02, 0.22, U), mI = 0.32 * (1 - smooth(-0.16, -0.02, U));
    if (sI >= mI) { sun.color.setHex(0xfff3e4).lerp(tmpC.setHex(0xff9a52), gold * 0.85); sun.intensity = sI; sun.position.copy(sunDir).multiplyScalar(size + 30); }
    else { sun.color.setHex(0x8fa6ff); sun.intensity = mI; sun.position.copy(moonDir).multiplyScalar(size + 30); }
    hemi.intensity = 0.2 + 0.36 * day; hemi.color.setHex(0x2a3a5c).lerp(tmpC.setHex(0xdfeaf2), day); hemi.groundColor.setHex(0x14120f).lerp(tmpC.setHex(0x8a7a62), day);
    scene.environmentIntensity = 0.04 + 0.34 * day;
    renderer.toneMappingExposure = 0.82 + (1 - day) * 0.34;
    scene.fog.color.copy(fogNight).lerp(fogDusk, smooth(-0.12, 0.02, U)).lerp(fogDay, smooth(0.05, 0.3, U));
    night.set(1 - smooth(-0.16, 0.0, U), moonDir);
    if (bloom) { bloom.strength = 0.06 + 0.32 * (1 - day); bloom.threshold = 0.9 + 1.6 * day; }
    lTarget = (lightsMode === 'on' ? 1 : lightsMode === 'off' ? 0 : (U < 0.14 ? 1 : 0)) * lightK;
    envDirty = true;
    cb.onTime && cb.onTime({ hour, day: U > 0, sunElevation: Math.round(Math.asin(clamp(U, -1, 1)) / D2R) });
  }
  function regenEnv() { if (envRT) envRT.dispose(); envRT = pmrem.fromScene(envScene, 0.02); scene.environment = envRT.texture; envDirty = false; envAt = performance.now(); }

  // — luces: reserva fija (no se recompilan sombreadores al cambiar) —
  const POOL = low ? 8 : 20, pool = [], LP = 0.55; // luces interiores más potentes
  for (let i = 0; i < POOL; i++) { const l = new THREE.PointLight(0xffd6a6, 0, 6, 2); l.userData.base = 0; pool.push(l); scene.add(l); }
  const glowMats = [M.bulb, M.shade, M.led, M.glowOut, M.diffuser];
  let fixtures = []; const fans = [];
  function assignLights() {
    const list = fixtures.slice().sort((a, b) => b.prio - a.prio);
    pool.forEach((l, i) => { const f = list[i]; if (!f) { l.userData.base = 0; l.intensity = 0; return; } l.position.copy(f.pos); l.color.setHex(f.color || 0xffd6a6); l.distance = (f.dist || 6) * 1.35; l.userData.base = (f.power || 12) * LP; });
  }

  // — puertas —
  const doors = [], doorState = new Map(), fdoors = [];
  const doorKey = o => curLv + o.seg.o + o.seg.c + ':' + o.mid;
  const setDoorPose = d => { if (d.kind === 'drawer') d.pv.position.copy(d.p0).addScaledVector(d.dir, d.dist * ease(d.a)); else if (d.kind === 'garage') d.pane.position.y = d.lift * ease(d.a); else if (d.kind === 'furn') d.pv.rotation.y = d.base + d.maxA * ease(d.a); else if (d.kind === 'slide') d.pane.position.x = d.closedX + (d.openX - d.closedX) * ease(d.a); else d.pv.rotation.y = d.maxA * ease(d.a); };
  function toggleDoor(d, v) { d.open = v === undefined ? !d.open : v; if (d.kind === 'furn' || d.kind === 'drawer') return; doorState.set(d.key, d.open); cb.onDoors && cb.onDoors(doorSummary()); }
  const doorSummary = () => ({ total: doors.length, open: doors.filter(d => d.open).length });

  const loop = () => {
    if (dead) return;
    const now = performance.now(), dt = Math.min(0.05, (now - (loop.t || now)) / 1000); loop.t = now;
    for (let i = anims.length - 1; i >= 0; i--) { const a = anims[i], k = clamp((now - a.t0) / a.ms, 0, 1); a.fn(k); if (k >= 1) { anims.splice(i, 1); a.res(); } }
    if (tw) stepTween(now); else if (tour) stepTour(dt); else if (mode === 'orbit') controls.update(); else stepWalk(dt);
    if (mode !== 'orbit' || tour) detectRoom();
    for (const d of fdoors) { const t = d.open ? 1 : 0; if (d.a !== t) { d.a = d.a < t ? Math.min(t, d.a + dt * 2) : Math.max(t, d.a - dt * 2); setDoorPose(d); } }
    if (cb.onNearDoor && mode !== 'orbit' && !tour && now - (loop.nd || 0) > 250) { loop.nd = now; const nd = nearestDoor(); const st = nd ? (nd.open ? 'close' : 'open') : ''; if (st !== loop.ns) { loop.ns = st; cb.onNearDoor(st); } } else if (cb.onNearDoor && (mode === 'orbit' || tour) && loop.ns) { loop.ns = ''; cb.onNearDoor(''); }
    for (const d of doors) { const t = d.open ? 1 : 0; if (d.a !== t) { d.a = d.a < t ? Math.min(t, d.a + dt * 1.6) : Math.max(t, d.a - dt * 1.6); setDoorPose(d); } }
    if (lf !== lTarget) { lf += clamp(lTarget - lf, -dt * 1.5, dt * 1.5); }
    for (const l of pool) l.intensity = l.userData.base * lf;
    for (const m of glowMats) m.emissiveIntensity = m.userData.glow * lf;
    wind.value = now / 1000; for (const b of fans) b.rotation.y += dt * 2.4;
    if (envDirty && now - envAt > (low ? 400 : 160)) regenEnv();
    if (cb.minimap && ++mmFrame % 2 === 0) drawMinimap();
    draw();
  };
  renderer.setAnimationLoop(loop);

  // — utilidades de mundo —
  const wx = x => x - cx, wz = z => z - cz;
  const doorBlocks = (x, z, r, lv = P.lv) => doors.some(d => (d.lv || 0) === lv && d.a < 0.6 && d.box && x > d.box[0] - r && x < d.box[1] + r && z > d.box[2] - r && z < d.box[3] + r);
  const collide = (x, z, r = 0.22, lv = P.lv) => solids.some(b => (b[4] || 0) === lv && x > b[0] - r && x < b[1] + r && z > b[2] - r && z < b[3] + r) || doorBlocks(x, z, r, lv);
  const roomAt = (x, z, lv = yLv(camera.position.y)) => rooms.find(R => lvOf(R) === lv && x + cx >= R.x && x + cx <= R.x + R.w && z + cz >= R.y && z + cz <= R.y + R.d) || null;
  const into = (o, R) => { const s = o.seg, sg = s.pos === R ? 1 : -1; return s.o === 'h' ? [0, sg] : [sg, 0]; };
  function viewOf(R) {
    const ctr = [R.x + R.w / 2, R.y + R.d / 2];
    const lv = lvOf(R), A = anL[lv] || an, by = lv * BASE1;
    const o = (A ? A.ops : []).find(o => o.rooms && o.rooms.includes(R) && o.kind !== 'window');
    let p = ctr;
    if (o) { const n = into(o, R); p = [o.x + n[0] * 0.9, o.y + n[1] * 0.9]; }
    for (let i = 0; i < 12 && collide(wx(p[0]), wz(p[1]), 0.22, lv); i++) p = [p[0] + (ctr[0] - p[0]) * 0.2, p[1] + (ctr[1] - p[1]) * 0.2];
    return { pos: new THREE.Vector3(wx(p[0]), EYE + by, wz(p[1])), look: new THREE.Vector3(wx(ctr[0]), 1.3 + by, wz(ctr[1])) };
  }
  function tweenTo(pos, lookAt, ms = 1100, after) {
    const m = new THREE.Matrix4().lookAt(pos, lookAt, UP);
    tw = { p0: camera.position.clone(), q0: camera.quaternion.clone(), p1: pos.clone(), q1: new THREE.Quaternion().setFromRotationMatrix(m), t0: performance.now(), ms, after, look: lookAt.clone() };
  }
  function stepTween(now) {
    const k = ease(clamp((now - tw.t0) / tw.ms, 0, 1));
    camera.position.lerpVectors(tw.p0, tw.p1, k); camera.quaternion.slerpQuaternions(tw.q0, tw.q1, k);
    if (k >= 1) { const t = tw; tw = null; syncPlayer(); if (mode === 'orbit') { controls.target.copy(t.look); controls.update(); } if (t.after) t.after(); }
  }
  function syncPlayer() { const e = new THREE.Euler().setFromQuaternion(camera.quaternion, 'YXZ'); P.pos.copy(camera.position); P.yaw = e.y; P.pitch = e.x; P.lv = yLv(camera.position.y); }
  function applyPlayer() { camera.position.copy(P.pos); camera.rotation.set(P.pitch, P.yaw, 0, 'YXZ'); }
  function stepWalk(dt) {
    const f = (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) - (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0) - joy.y;
    const r = (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0) + joy.x;
    const run = keys.has('ShiftLeft') || keys.has('ShiftRight') ? 2 : 1, len = Math.hypot(f, r), k = len > 1 ? 1 / len : 1;
    const sy = Math.sin(P.yaw), cy = Math.cos(P.yaw);
    if (mode === 'walk') {
      const sp = 1.7 * run * dt * k, dx = (-sy * f + cy * r) * sp, dz = (-cy * f - sy * r) * sp;
      if (!collide(P.pos.x + dx, P.pos.z)) P.pos.x += dx;
      if (!collide(P.pos.x, P.pos.z + dz)) P.pos.z += dz;
      const S = BASE1 && stairAt(P.pos.x + cx, P.pos.z + cz); if (S) P.lv = stairT(S, P.pos.x + cx, P.pos.z + cz) > 0.5 ? 1 : 0; // en la escalera se cambia de planta a mitad del tramo
      P.pos.y += (EYE + groundAt(P.pos.x, P.pos.z) - P.pos.y) * Math.min(1, dt * 6);
    } else {
      const sp = 3.2 * run * dt * k, cp = Math.cos(P.pitch);
      P.pos.x += (-sy * cp * f + cy * r) * sp; P.pos.z += (-cy * cp * f - sy * r) * sp; P.pos.y += Math.sin(P.pitch) * f * sp;
      const v = (keys.has('KeyE') || keys.has('Space') ? 1 : 0) - (keys.has('KeyQ') || keys.has('KeyC') ? 1 : 0) + lift;
      P.lv = yLv(P.pos.y); P.pos.y = clamp(P.pos.y + v * 2.4 * run * dt, groundAt(P.pos.x, P.pos.z) + 0.35, 80);
    }
    applyPlayer();
  }
  let ext = null; const groundAt = (x, z) => {
    const S = BASE1 && stairAt(x + cx, z + cz); if (S) return stairT(S, x + cx, z + cz) * BASE1;
    if (P.lv) { const R0 = roomAt(x, z, 0); if (roomAt(x, z, 1) || (R0 && R0.tipo !== 'terraza')) return BASE1; } // planta alta o azotea
    return (roomAt(x, z, 0) || !ext) ? 0 : Math.max(0, ext.gh(x, z) + 0.06);
  };
  function detectRoom() { const R = roomAt(camera.position.x, camera.position.z); if (R !== curRoom) { curRoom = R; cb.onRoom && cb.onRoom(R ? { id: R.id, nombre: R.nombre, area: R.w * R.d, dbl: R.dbl } : null); } }

  // — entrada: teclado, ratón/táctil, clic en puertas —
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  function pickDoor(clientX, clientY) {
    const rc = cv.getBoundingClientRect(); ndc.set(((clientX - rc.left) / rc.width) * 2 - 1, -((clientY - rc.top) / rc.height) * 2 + 1);
    ray.setFromCamera(ndc, camera); ray.far = 60;
    for (const h of ray.intersectObjects([house, furn], true)) {
      let vis = true; for (let q = h.object; q; q = q.parent) if (!q.visible) { vis = false; break; } if (!vis) continue; let o = h.object; while (o && !o.userData.door) o = o.parent;
      if (o) return o.userData.door; if (h.object.material === M.glass) continue; return null;
    }
    return null;
  }
  function nearestDoor(maxD = 2.4) {
    const p = camera.position, f = new THREE.Vector3(); camera.getWorldDirection(f); let best = null, bs = Infinity;
    const lv = yLv(p.y); doors.concat(fdoors.filter(d => furnOn || d.win)).forEach(d => { if ((d.lv || 0) !== lv) return; const dx = d.wx - p.x, dz = d.wz - p.z, dist = Math.hypot(dx, dz); if (dist > maxD) return; const facing = (dx * f.x + dz * f.z) / (dist || 1); const s = dist - facing * 0.8; if (facing > -0.2 && s < bs) { bs = s; best = d; } });
    return best;
  }
  const onKey = e => {
    if (/INPUT|TEXTAREA|SELECT/.test((e.target && e.target.tagName) || '')) return;
    if (e.type === 'keydown') {
      if (mode !== 'orbit' && /^(Arrow|Space)/.test(e.code)) e.preventDefault(); keys.add(e.code); if (tour && /Key[WASD]|Arrow/.test(e.code)) api.stopTour();
      if (e.code === 'KeyF' && !e.repeat && mode !== 'orbit') { const d = nearestDoor(); if (d) toggleDoor(d); }
    } else keys.delete(e.code);
  };
  const ring = document.createElement('div'); ring.style.cssText = 'position:absolute;width:110px;height:110px;margin:-55px 0 0 -55px;border-radius:50%;border:2px solid rgba(255,255,255,.55);background:rgba(20,20,20,.18);pointer-events:none;display:none;z-index:3';
  const knob = document.createElement('div'); knob.style.cssText = 'position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:rgba(255,255,255,.85)'; ring.appendChild(knob);
  el.style.position = el.style.position || 'relative'; el.appendChild(ring);
  const click = { x: 0, y: 0, t: 0, id: null };
  const onDownAll = e => { click.x = e.clientX; click.y = e.clientY; click.t = performance.now(); click.id = e.pointerId; };
  const onUpAll = e => {
    if (e.pointerId !== click.id || Math.hypot(e.clientX - click.x, e.clientY - click.y) > 7 || performance.now() - click.t > 450 || tw) return;
    const d = pickDoor(e.clientX, e.clientY); if (d) toggleDoor(d);
  };
  let hoverT = 0;
  const onHover = e => { if (e.buttons || e.pointerType === 'touch') return; const now = performance.now(); if (now - hoverT < 90) return; hoverT = now; cv.style.cursor = pickDoor(e.clientX, e.clientY) ? 'pointer' : ''; };
  const onDown = e => {
    if (mode === 'orbit' || tw) return;
    if (tour) api.stopTour();
    const rc = cv.getBoundingClientRect(), lx = e.clientX - rc.left;
    if (e.pointerType === 'touch' && lx < rc.width * 0.45 && joy.id === null) { joy.id = e.pointerId; joy.ox = e.clientX; joy.oy = e.clientY; ring.style.display = 'block'; ring.style.left = lx + 'px'; ring.style.top = (e.clientY - rc.top) + 'px'; knob.style.transform = ''; }
    else if (look.id === null) { look.id = e.pointerId; look.x = e.clientX; look.y = e.clientY; }
    cv.setPointerCapture && cv.setPointerCapture(e.pointerId);
  };
  const onMove = e => {
    if (e.pointerId === joy.id) { let dx = (e.clientX - joy.ox) / 50, dy = (e.clientY - joy.oy) / 50; const l = Math.hypot(dx, dy); if (l > 1) { dx /= l; dy /= l; } joy.x = dx; joy.y = dy; knob.style.transform = `translate(${dx * 32}px,${dy * 32}px)`; }
    else if (e.pointerId === look.id) { P.yaw -= (e.clientX - look.x) * 0.0045; P.pitch = clamp(P.pitch - (e.clientY - look.y) * 0.0038, -1.35, 1.35); look.x = e.clientX; look.y = e.clientY; }
  };
  const onUp = e => { if (e.pointerId === joy.id) { joy.id = null; joy.x = joy.y = 0; ring.style.display = 'none'; } if (e.pointerId === look.id) look.id = null; };
  addEventListener('keydown', onKey); addEventListener('keyup', onKey);
  cv.addEventListener('pointerdown', onDownAll, true); cv.addEventListener('pointerup', onUpAll, true); cv.addEventListener('pointermove', onHover);
  cv.addEventListener('pointerdown', onDown); cv.addEventListener('pointermove', onMove); cv.addEventListener('pointerup', onUp); cv.addEventListener('pointercancel', onUp);
  const onBlur = () => keys.clear(); addEventListener('blur', onBlur);

  // — minimapa —
  let mm = null;
  const onMM = e => { const m = mm && mm._map; if (!m) return; const r = mm.getBoundingClientRect(), x = (e.clientX - r.left - m.ox) / m.s, y = (e.clientY - r.top - m.oy) / m.s; const lv = mode === 'orbit' ? 0 : yLv(camera.position.y), R = rooms.find(R => lvOf(R) === lv && x >= R.x && x <= R.x + R.w && y >= R.y && y <= R.y + R.d); if (R) api.goRoom(R.id); };
  function drawMinimap() {
    const el2 = typeof cb.minimap === 'function' ? cb.minimap() : cb.minimap; if (el2 !== mm) { if (mm) mm.removeEventListener('click', onMM); mm = el2; if (mm) mm.addEventListener('click', onMM); }
    if (!an || !mm) return; const mlv = mode === 'orbit' ? 0 : yLv(camera.position.y), A = anL[mlv] || an;
    const dpr = devicePixelRatio || 1, W = mm.clientWidth, H = mm.clientHeight; if (!W) return;
    if (mm.width !== Math.round(W * dpr)) { mm.width = Math.round(W * dpr); mm.height = Math.round(H * dpr); }
    const g = mm.getContext('2d'), b = an.bounds, pad = 10, s = Math.min((W - pad * 2) / (b.x1 - b.x0), (H - pad * 2) / (b.y1 - b.y0));
    const ox = (W - (b.x1 - b.x0) * s) / 2 - b.x0 * s, oy = (H - (b.y1 - b.y0) * s) / 2 - b.y0 * s, X = x => ox + x * s, Y = y => oy + y * s;
    mm._map = { ox, oy, s };
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    rooms.forEach(R => { if (lvOf(R) !== mlv) return; g.fillStyle = R === curRoom ? '#f0c9a6' : (R.tipo === 'terraza' ? '#c6d1b1' : '#f4ede1'); g.fillRect(X(R.x), Y(R.y), R.w * s, R.d * s); });
    g.lineCap = 'butt'; g.strokeStyle = '#2d2924';
    A.segs.forEach(sg => { g.lineWidth = Math.max(1.5, sg.t * s); g.beginPath(); if (sg.o === 'h') { g.moveTo(X(sg.a), Y(sg.c)); g.lineTo(X(sg.b), Y(sg.c)); } else { g.moveTo(X(sg.c), Y(sg.a)); g.lineTo(X(sg.c), Y(sg.b)); } g.stroke(); });
    A.ops.forEach(o => { const sg = o.seg, d = doors.find(d => d.o === o), shut = d && d.a < 0.5; g.strokeStyle = o.kind === 'window' ? '#8db3c2' : shut ? '#8a6a4a' : (o.kind === 'entry' ? '#c67139' : '#f4ede1'); g.lineWidth = Math.max(2, sg.t * s + 1); g.beginPath(); if (sg.o === 'h') { g.moveTo(X(o.s), Y(sg.c)); g.lineTo(X(o.e), Y(sg.c)); } else { g.moveTo(X(sg.c), Y(o.s)); g.lineTo(X(sg.c), Y(o.e)); } g.stroke(); });
    const px = X(camera.position.x + cx), py = Y(camera.position.z + cz), e = new THREE.Euler().setFromQuaternion(camera.quaternion, 'YXZ'), a = -e.y - PI / 2;
    g.fillStyle = 'rgba(198,113,57,.25)'; g.beginPath(); g.moveTo(px, py); g.arc(px, py, 26, a - 0.5, a + 0.5); g.fill();
    g.fillStyle = '#c67139'; g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(px, py, 5, 0, PI * 2); g.fill(); g.stroke();
  }

  // — modelos 3D —
  const loaded = {}, metaOf = id => metaIn(manifest, id);
  const loadId = id => loadShared(id, metaOf(id));
  // las bombillas y pantallas de los modelos se iluminan al encender las luces
  const glowify = sc => sc.traverse(o => {
    if (!o.isMesh) return; const n = (o.name + ' ' + (o.material && o.material.name || '')).toLowerCase();
    const bulb = /bombilla|bulb|light_bulb|foco/.test(n), shade = /pantalla_int|cupula_int|shade_in|difus|glass|cristal|vidrio/.test(n);
    if (!bulb && !shade) return; const m = o.material.clone(); m.emissive = new THREE.Color(bulb ? 0xffe2b8 : 0xffc98a); m.emissiveIntensity = 0; m.userData.glow = bulb ? 7 : 1.2; o.material = m; glowMats.push(m); o.castShadow = false;
  });
  const loadModels = onP => {
    const want = Object.entries(PICK).map(([slot, ids]) => [slot, ids.find(id => metaOf(id))]).filter(q => q[1]);
    let done = 0; if (!want.length) return Promise.resolve();
    return Promise.all(want.map(([slot, id]) => loadId(id).then(sc => { if (sc) { const m = metaOf(id) || {}; if (/lamp|sconce|street|fan/.test(slot + ' ' + (m.cat || ''))) glowify(sc); loaded[slot] = { sc, meta: m, id }; } onP(++done / want.length); })));
  };
  let vr = 1; const vrand = () => (vr = (vr * 16807) % 2147483647) / 2147483647;
  function inst(k, opt = {}) {
    const L = loaded[k]; if (!L) { const fb = { sofaL: 'sofa', coffee: 'coffee', coffeeR: 'coffee', chair: 'chair', table: 'table', night: 'night', shelf: 'shelf', plant: 'plant', plantB: 'plant', lamp: 'lamp' }[k]; return fb ? F.fallback(M, fb) : null; }
    const o = L.sc.clone(true), meta = L.meta, vs = meta.variants;
    if (vs && vs.length) { const keep = vs[(opt.v ?? Math.floor(vrand() * vs.length)) % vs.length]; vs.forEach(n => { if (n === keep) return; const x = o.getObjectByName(n); if (x && x.parent) x.parent.remove(x); }); }
    o.position.set(0, 0, 0); o.rotation.set(0, (meta.rot || 0) * D2R, 0); o.updateMatrixWorld(true);
    // caja exacta por vértices; si el modelo tiene patas, el suelo es la base de las patas (el edredón o la tela pueden colgar más abajo)
    const box = new THREE.Box3().setFromObject(o, true), c = box.getCenter(new THREE.Vector3()), s = box.getSize(new THREE.Vector3());
    let floorY = box.min.y; if (!meta.hang) { const lb = new THREE.Box3(); o.traverse(m => { if (m.isMesh && /^(pata|patas|leg|legs|feet|pie)(\b|_|\d|$)/i.test(m.name)) lb.expandByObject(m, true); }); if (!lb.isEmpty()) floorY = lb.min.y; }
    o.position.set(-c.x, meta.hang ? -box.max.y : -floorY, -c.z); o.updateMatrixWorld(true);
    o.traverse(m => { if (m.isMesh) { m.castShadow = !(m.material && m.material.userData && m.material.userData.glow); m.receiveShadow = true; } });
    const g = new THREE.Group(); g.userData.model = true; g.add(o); g.updateMatrixWorld(true);
    const it = { g, w: s.x, d: s.z, h: s.y, model: true, meta, root: o };
    // plantas de interior sin maceta (calathea, anturio): se plantan en una maceta para que no salgan del suelo
    if (meta.cat === 'plant_indoor' && !/potted/.test(L.id)) {
      const ph = 0.34, rT = clamp(Math.max(s.x, s.z) * 0.3, 0.14, 0.24), pot = mesh(new THREE.CylinderGeometry(rT, rT * 0.78, ph, 28).translate(0, ph / 2, 0), M.ceramic, 0, 0, 0);
      const soil = mesh(new THREE.CylinderGeometry(rT - 0.015, rT - 0.015, 0.02, 28), M.black, 0, ph - 0.04, 0); pot.castShadow = true; soil.castShadow = false;
      g.add(pot, soil); o.position.y += ph - 0.05; it.h += ph - 0.05; it.w = Math.max(it.w, rT * 2); it.d = Math.max(it.d, rT * 2);
      if (it.ly !== undefined) it.ly += ph - 0.05;
    }
    // puertas de armarios y muebles: se abren y cierran con clic/toque (o tecla F al caminar)
    { const dr = []; o.traverse(n => { if (/_drawer_\d+$/i.test(n.name)) dr.push(n); }); if (dr.length) { it.fd = it.fd || []; dr.forEach((n, i) => {
      const q = n.parent.getWorldQuaternion(new THREE.Quaternion()).invert(), sc = n.parent.getWorldScale(new THREE.Vector3()).z || 1;
      const d = { kind: 'drawer', pv: n, p0: n.position.clone(), dir: new THREE.Vector3(0, 0, 1).applyQuaternion(q), dist: (0.26 + 0.02 * i) / sc, open: false, a: 0 }; n.userData.door = d; it.fd.push(d); }); } }
    if (Array.isArray(meta.doors) && meta.cat !== 'door') { it.fd = it.fd || []; meta.doors.forEach(dd => { const n = o.getObjectByName(dd.node); if (!n || n.name === 'door_pivot') return; const d = { kind: 'furn', pv: n, base: n.rotation.y, maxA: (+dd.open_y || -1.5708) * 0.92, open: false, a: 0 }; n.userData.door = d; it.fd.push(d); }); }
    let lp = null; if (meta.light === 'node:light' || meta.light === undefined) { const n = o.getObjectByName('light'); if (n) lp = n.getWorldPosition(new THREE.Vector3()); } else if (Array.isArray(meta.light)) lp = new THREE.Vector3(...meta.light).applyMatrix4(o.matrixWorld);
    if (lp) { it.lx = lp.x; it.ly = lp.y; it.lz = lp.z; }
    return it;
  }
  const has = k => !!loaded[k];
  const sizeOf = k => { const L = loaded[k]; if (!L) return null; const sz = L.meta.size; if (sz) { const r = Math.abs(Math.sin((L.meta.rot || 0) * D2R)) > 0.5; return { w: r ? sz[2] : sz[0], h: sz[1], d: r ? sz[0] : sz[2] }; } const it = inst(k); return { w: it.w, h: it.h, d: it.d }; };

  // — construcción —
  const world = new THREE.Group(), house = new THREE.Group(), furn = new THREE.Group(); world.add(house, furn); scene.add(world);
  let items = [], furnOn = true;
  // contexto de encaje por estancia: interior útil y huellas ocupadas (muebles y barrido de puertas)
  let ctx = null;
  const fpOf = (w, d, x, z, ry) => { const c = Math.abs(Math.cos(ry)), s = Math.abs(Math.sin(ry)), hw = (w * c + d * s) / 2, hd = (w * s + d * c) / 2; return [x - hw, x + hw, z - hd, z + hd]; };
  const over = (a, b, t = 0.015) => a[0] < b[1] - t && a[1] > b[0] + t && a[2] < b[3] - t && a[3] > b[2] + t;
  function place(it, x, z, ry, solid, y = 0, o = {}) {
    if (it.w0 === undefined) { it.w0 = it.w; it.d0 = it.d; it.h0 = it.h; }
    if (!o.keepScale) { const s0 = o.scale || 1; it.w = it.w0 * s0; it.d = it.d0 * s0; it.h = (it.h0 || 0) * s0; it.g.scale.setScalar(s0); }
    if (ctx && !o.free) {
      const I = ctx.inner; let fp = fpOf(it.w, it.d, x, z, ry); const fw = fp[1] - fp[0], fd = fp[3] - fp[2], iw = I[1] - I[0], id = I[3] - I[2];
      if (fw > iw || fd > id) { const s = Math.min(iw / fw, id / fd) * 0.99; if (it.g.scale.x * s < (o.minScale ?? 0.8)) return null; it.g.scale.multiplyScalar(s); it.w *= s; it.d *= s; if (it.h) it.h *= s; fp = fpOf(it.w, it.d, x, z, ry); }
      const dx = Math.max(0, I[0] - fp[0]) - Math.max(0, fp[1] - I[1]), dz = Math.max(0, I[2] - fp[2]) - Math.max(0, fp[3] - I[3]);
      x += dx; z += dz; fp = [fp[0] + dx, fp[1] + dx, fp[2] + dz, fp[3] + dz];
      if (!o.rug && ctx.occ.some(q => !(o.ignore && o.ignore.includes(q)) && !(q.tag === 'door' && o.overDoor) && over(fp, q.b))) return null;
      if (!o.rug && y < 1.6) { const rec = { b: fp, tag: o.tag || 'f' }; ctx.occ.push(rec); it.rec = rec; }
    }
    it.g.position.set(wx(x), y, wz(z)); it.g.rotation.y = ry; it.g.visible = false; furn.add(it.g); items.push({ g: it.g, y, hang: y >= 1.6 }); it.x = x; it.z = z; it.ry = ry;
    if (it.fd) { it.g.updateMatrixWorld(true); it.fd.forEach(d => { const wp = d.pv.getWorldPosition(new THREE.Vector3()); d.wx = wp.x; d.wz = wp.z; d.lv = curLv; fdoors.push(d); }); }
    // los muebles se pueden atravesar al caminar: solo muros, vidrios y puertas cerradas bloquean el paso
    void solid;
    return it;
  }
  const IN = { N: [0, 1], S: [0, -1], W: [1, 0], E: [-1, 0] }, RY = { N: 0, S: PI, W: PI / 2, E: -PI / 2 }, OPP = { N: 'S', S: 'N', W: 'E', E: 'W' };
  function sidesOf(R) {
    const defs = { N: ['h', R.y, 'pos', R.x, R.x + R.w], S: ['h', r2(R.y + R.d), 'neg', R.x, R.x + R.w], W: ['v', R.x, 'pos', R.y, R.y + R.d], E: ['v', r2(R.x + R.w), 'neg', R.y, R.y + R.d] }, sd = {};
    for (const k in defs) { const [o, c, side, lo, hi] = defs[k], pass = [], win = []; let t = 0.12, glass = 0, any = false; an.segs.forEach(s => { if (s.o !== o || Math.abs(s.c - c) > 1e-6 || s[side] !== R) return; any = true; t = Math.max(t, s.t); s.ops.forEach(op => { (op.kind === 'window' ? win : pass).push([op.s, op.e]); if (op.kind === 'window' || op.kind === 'slide') glass += op.e - op.s; }); }); sd[k] = { k, c, lo, hi, t: any ? t : 0.04, pass, win, glass }; }
    const near = 1.05;
    [['N', R.y, R.y + near], ['S', R.y + R.d - near, R.y + R.d]].forEach(([k, z0, z1]) => { sd.W.pass.forEach(([s, e]) => { if (e > z0 && s < z1) sd[k].pass.push([R.x, R.x + near]); }); sd.E.pass.forEach(([s, e]) => { if (e > z0 && s < z1) sd[k].pass.push([R.x + R.w - near, R.x + R.w]); }); });
    [['W', R.x, R.x + near], ['E', R.x + R.w - near, R.x + R.w]].forEach(([k, x0, x1]) => { sd.N.pass.forEach(([s, e]) => { if (e > x0 && s < x1) sd[k].pass.push([R.y, R.y + near]); }); sd.S.pass.forEach(([s, e]) => { if (e > x0 && s < x1) sd[k].pass.push([R.y + R.d - near, R.y + R.d]); }); });
    for (const k in sd) { const S = sd[k]; let low = [[S.lo + S.t / 2 + 0.02, S.hi - S.t / 2 - 0.02]]; S.pass.forEach(([a, b]) => { low = sub(low, a - 0.15, b + 0.15); }); let tall = low; S.win.forEach(([a, b]) => { tall = sub(tall, a - 0.05, b + 0.05); }); S.low = low; S.tall = tall; }
    return sd;
  }
  const depthOf = (R, sd, k) => (k === 'N' || k === 'S') ? R.d - (sd.N.t + sd.S.t) / 2 : R.w - (sd.W.t + sd.E.t) / 2;
  function cands(R, sd, tall, need, excl = [], depth = 0) {
    const out = [];
    for (const k in sd) { if (excl.includes(k) || depthOf(R, sd, k) < depth) continue; (tall ? sd[k].tall : sd[k].low).forEach(iv => { const L = iv[1] - iv[0]; if (L >= need) out.push({ k, iv, L }); }); }
    return out.sort((a, b) => b.L - a.L);
  }
  const best = (sd, tall, need, excl = []) => { let r = null; for (const k in sd) { if (excl.includes(k)) continue; (tall ? sd[k].tall : sd[k].low).forEach(iv => { const L = iv[1] - iv[0]; if (L >= need && (!r || L > r.L)) r = { k, iv, L }; }); } return r; };
  function against(R, sd, k, iv, it, at, solid = true, gap = 0.02, o = {}) {
    const S = sd[k], L = iv[1] - iv[0]; if (it.w0 === undefined) { it.w0 = it.w; it.d0 = it.d; it.h0 = it.h; }
    const dep = depthOf(R, sd, k) - 0.05, sc = Math.min(1, L / it.w0, dep / it.d0);
    if (sc < (o.minScale ?? 0.8)) return null;
    const w = it.w0 * sc, d = it.d0 * sc;
    let along = at ?? (iv[0] + iv[1]) / 2; along = clamp(along, iv[0] + w / 2, iv[1] - w / 2);
    const off = S.t / 2 + gap + d / 2, n = IN[k];
    const x = k === 'N' || k === 'S' ? along : S.c + n[0] * off, z = k === 'N' || k === 'S' ? S.c + n[1] * off : along;
    const p = place(it, x, z, RY[k], solid, 0, Object.assign({}, o, { scale: sc, minScale: o.minScale ?? 0.8 })); if (!p) return null;
    const a2 = k === 'N' || k === 'S' ? p.x : p.z;
    S.low = sub(S.low, a2 - p.w / 2 - 0.05, a2 + p.w / 2 + 0.05); S.tall = sub(S.tall, a2 - p.w / 2 - 0.05, a2 + p.w / 2 + 0.05);
    return { x: p.x, z: p.z, n, it: p, k };
  }
  // prueba cada pared libre (de la más larga a la más corta) hasta que el mueble quepa sin chocar con nada
  function tryWalls(R, sd, { tall = false, need = 0, excl = [], depth = 0, at, gap, solid = true, minScale } = {}, make) {
    for (const c of cands(R, sd, tall, need, excl, depth)) { const it = make(c); if (!it) continue; const p = against(R, sd, c.k, c.iv, it, at ? at(c) : undefined, solid, gap, { minScale }); if (p) return p; }
    return null;
  }
  const W2 = (R, x, z) => new THREE.Vector3(wx(x), 0, wz(z));
  function addFixture(R, it, x, z, y, ry, o = {}) {
    const p = place(it, x, z, ry, false, y, { free: true, scale: o.scale }); if (!p) return null;
    const c = Math.cos(ry), s = Math.sin(ry), lx = (it.lx || 0) * p.g.scale.x, lz = (it.lz || 0) * p.g.scale.x;
    const pos = W2(R, x + lx * c + lz * s, z - lx * s + lz * c); pos.y = y + (it.ly || 0) * p.g.scale.y;
    fixtures.push({ pos, prio: o.prio ?? 5, power: o.power ?? 14, dist: o.dist ?? 5, color: o.color ?? 0xffd2a0, room: R });
    return p;
  }
  // primer modelo de la lista que entra en el largo (y fondo) disponibles
  const pickFit = (keys, L, D = 99) => keys.find(k => { const s = sizeOf(k); return s && s.w <= L && s.d <= D; });
  // local (x, z) de un mueble girado ry → planta
  const rot = (x, z, ry) => [x * Math.cos(ry) + z * Math.sin(ry), -x * Math.sin(ry) + z * Math.cos(ry)];
  // lámpara colgante de modelo: alarga el cable hasta que el borde inferior quede a 'bottom' m del suelo
  function hangLamp(R, k, x, z, bottom, o = {}) {
    if (!has(k)) return null; const it = inst(k), room = R.h - bottom; if (room < 0.25) return null;
    const s = Math.min(1, room / it.h), ext = Math.max(0, room - it.h * s);
    if (ext > 0.03) {
      const e = ext / s, cord = mesh(new THREE.CylinderGeometry(0.004 / s, 0.004 / s, e, 6).translate(0, e / 2, 0), M.black, 0, 0, 0); cord.castShadow = false; it.g.add(cord);
      const top = it.root.getObjectByName('florón') || it.root.getObjectByName('floron'); if (top) top.position.y += e; else { const cp = mesh(new THREE.CylinderGeometry(0.05 / s, 0.05 / s, 0.025 / s, 20), M.black, 0, e - 0.0125 / s, 0); it.g.add(cp); }
    }
    return addFixture(R, it, x, z, R.h - ext, o.ry || 0, Object.assign({ scale: s }, o));
  }
  function ceilingLight(R, kind, at) {
    const x = at ? at[0] : R.x + R.w / 2, z = at ? at[1] : R.y + R.d / 2, A = R.w * R.d, dist = Math.hypot(R.w, R.d) * 0.62 + 1.2;
    const power = clamp(6 + A * 1.0, 8, 40) * (R.dbl ? 1.8 : 1), prio = 10 + Math.min(A, 40) / 4 + (R.dbl ? 3 : 0);
    if (kind === 'model' && has('lamp')) {
      const it = inst('lamp'), drop = Math.min(it.h, R.h - 2.0); if (drop >= 0.35) { const s = drop / it.h; const p = place(it, x, z, 0, false, R.h, { free: true, scale: s }); if (p) { fixtures.push({ pos: W2(R, x, z).setY(R.h - drop * 0.8), prio, power, dist, room: R }); return; } }
    }
    if (kind === 'pendant' || kind === 'model') { if (hangLamp(R, R.h > 3.3 ? 'pendantI' : 'pendant', x, z, Math.max(2.05, R.h - 1.0), { prio, power, dist })) return; const drop = clamp(R.h - 2.25, 0.25, R.dbl ? 2.6 : 0.9), it = F.pendant(M, drop); addFixture(R, it, x, z, R.h, 0, { prio, power, dist }); return; }
    addFixture(R, F.plafon(M, A > 12 ? 0.25 : 0.19), x, z, R.h, 0, { prio, power: power * 0.9, dist });
  }
  // ventilador de techo (dormitorios) con plafón desplazado; si no entra, lámpara normal
  function fanAndLight(R) {
    const cX = R.x + R.w / 2, cZ = R.y + R.d / 2, alongX = R.w >= R.d, half = (alongX ? R.w : R.d) / 2;
    if (has('fan') && R.h >= 2.45 && Math.min(R.w, R.d) >= 2.4 && half >= 1.35) {
      const it = inst('fan'), p = place(it, cX, cZ, 0, false, R.h, { free: true });
      if (p) { const b = it.root.getObjectByName('ceiling_fan_blades'); if (b) fans.push(b); ceilingLight(R, 'plafon', alongX ? [cX + 1.1, cZ] : [cX, cZ + 1.1]); return; }
    }
    ceilingLight(R, 'model');
  }
  function furnish(R) {
    const sd = sidesOf(R), cX = R.x + R.w / 2, cZ = R.y + R.d / 2, t = R.tipo;
    const tN = sd.N.t / 2 + 0.01, tS = sd.S.t / 2 + 0.01, tW = sd.W.t / 2 + 0.01, tE = sd.E.t / 2 + 0.01;
    ctx = { R, inner: [R.x + tW, R.x + R.w - tE, R.y + tN, R.y + R.d - tS], occ: [] };
    if (lvOf(R)) STAIRS.forEach(S => ctx.occ.push({ b: holeOf(S), tag: 'hole' })); // nada de muebles sobre el hueco de la escalera
    // barrido de puertas y pasos libres: ningún mueble puede ocuparlos
    an.ops.forEach(o => {
      if (o.kind === 'window' || !(o.rooms && o.rooms.includes(R))) return; const n = into(o, R), s = o.seg;
      const dep = o.kind === 'door' ? o.w + 0.1 : o.kind === 'entry' ? 1.2 : o.kind === 'slide' ? 0.8 : 0.55;
      const a0 = o.s - 0.05, a1 = o.e + 0.05, c0 = s.c, c1 = s.c + (s.o === 'h' ? n[1] : n[0]) * dep;
      ctx.occ.push({ tag: 'door', b: s.o === 'h' ? [a0, a1, Math.min(c0, c1), Math.max(c0, c1)] : [Math.min(c0, c1), Math.max(c0, c1), a0, a1] });
    });
    const plant = () => null; // sin plantas decorativas dentro de la casa ni en la parcela
    const isNS = k => k === 'N' || k === 'S';
    if (t === 'salon') {
      const mkSofa = c => { const k = pickFit(['sofaL', 'sofaM', 'sofaS'], c.L - 0.1); if (k) return inst(k); return F.sofa(M, clamp(c.L - 0.25, 1.4, 2.3)); };
      const s1 = tryWalls(R, sd, { need: 1.55, depth: 1.6, minScale: 0.85 }, mkSofa);
      if (s1) {
        const sofa = s1.it, d2 = depthOf(R, sd, s1.k);
        if (d2 >= sofa.d + 1.8) {
          const big = sofa.w >= 1.9 && d2 >= sofa.d + 2.7;
          for (const k of (big ? ['coffee', 'coffeeR'] : ['coffeeR', 'coffee'])) {
            const tb = inst(k), dist = sofa.d / 2 + 0.42 + tb.d / 2, tx = s1.x + s1.n[0] * dist, tz = s1.z + s1.n[1] * dist, p = place(tb, tx, tz, RY[s1.k], true, 0, { minScale: 0.7 }); if (!p) continue;
            place(F.rug(M, Math.min(sofa.w + 0.6, 2.8), Math.min(2.0, d2 - 0.6)), s1.x + s1.n[0] * (dist - 0.1), s1.z + s1.n[1] * (dist - 0.1), RY[s1.k], false, 0, { rug: true });
            // butaca a un lado de la mesa, mirando hacia ella
            if (has('armchair')) for (const sg of [1, -1]) { const a = inst('armchair'), off = p.w / 2 + 0.3 + a.d / 2, x = isNS(s1.k) ? p.x + sg * off : p.x, z = isNS(s1.k) ? p.z : p.z + sg * off; if (place(a, x, z, Math.atan2(p.x - x, p.z - z), true, 0, { minScale: 0.85, tag: 'chair' })) break; }
            break;
          }
        }
        const o = OPP[s1.k]; if (d2 >= sofa.d + 2.2) tryWalls(R, sd, { tall: true, need: 1.9, excl: ['N', 'S', 'W', 'E'].filter(k => k !== o), at: c => isNS(s1.k) ? clamp(s1.x, c.iv[0] + 0.95, c.iv[1] - 0.95) : clamp(s1.z, c.iv[0] + 0.95, c.iv[1] - 0.95) }, () => F.tv(M));
        // lámpara de pie junto al sofá
        const along = isNS(s1.k) ? s1.x : s1.z;
        for (const sg of [1, -1]) { const fl = has('flamp') ? inst('flamp') : F.floorLamp(M), a = along + sg * (sofa.w / 2 + 0.3), x = isNS(s1.k) ? a : s1.x - s1.n[0] * (sofa.d / 2 - 0.25), z = isNS(s1.k) ? s1.z - s1.n[1] * (sofa.d / 2 - 0.25) : a; const p = place(fl, x, z, RY[s1.k], false, 0, { tag: 'lamp' }); if (p) { const lp = W2(R, p.x, p.z); lp.y = (fl.ly || 1.45) * p.g.scale.y; fixtures.push({ pos: lp, prio: 8, power: 10, dist: 4.5, room: R }); break; } }
        plant('end', 'plantB');
      } else {
        const k = pickFit(['sofaS', 'sofaM'], Math.min(R.w, R.d) - 0.4), sofa = k ? inst(k) : F.sofa(M, clamp(Math.min(R.w, R.d) - 0.6, 1.4, 2.1)); place(sofa, cX, cZ, 0, true, 0, { minScale: 0.7 });
      }
      tryWalls(R, sd, { tall: true, need: 1.1 }, () => inst('shelf'));
      ceilingLight(R, 'model');
    } else if (t === 'comedor') {
      const roundFirst = Math.min(R.w, R.d) >= 3.0 && Math.abs(R.w - R.d) < 1.2, ryT = R.w >= R.d ? 0 : PI / 2; let p = null, kind = null;
      for (const k of (roundFirst ? ['table', 'tableR'] : ['tableR', 'table'])) {
        for (const [ox, oz] of [[0, 0], [0.35, 0], [-0.35, 0], [0, 0.35], [0, -0.35], [0.6, 0.6], [-0.6, -0.6], [0.6, -0.6], [-0.6, 0.6]]) { p = place(inst(k), cX + ox, cZ + oz, k === 'tableR' ? ryT : 0, true, 0, { minScale: 0.7 }); if (p) break; }
        if (p) { kind = k; break; }
      }
      if (p) {
        const tX = p.x, tZ = p.z, sc = p.g.scale.x;
        const seats = kind === 'tableR' ? (() => { const L = p.w0 * sc, D = p.d0 * sc, n = L >= 1.5 ? 3 : 2, out = []; for (let i = 0; i < n; i++) { const lx = (i - (n - 1) / 2) * (L / n); [-1, 1].forEach(sg => out.push([lx, sg * (D / 2 + 0.2), lx, 0])); } if (Math.min(R.w, R.d) >= 3.2) [-1, 1].forEach(sg => out.push([sg * (L / 2 + 0.2), 0, 0, 0])); return out.map(([x, z, ax, az]) => { const [a, b] = rot(x, z, p.ry), [c2, d2] = rot(ax, az, p.ry); return [tX + a, tZ + b, tX + c2, tZ + d2]; }); })()
          : (() => { const r = Math.max(p.w, p.d) / 2, out = []; for (let i = 0; i < 4; i++) { const a = i * PI / 2, dd = r + 0.22 * Math.min(1, p.w / 1.2); out.push([tX + Math.sin(a) * dd, tZ + Math.cos(a) * dd, tX, tZ]); } return out; })();
        seats.forEach(([x, z, ax, az]) => place(inst('chair'), x, z, Math.atan2(ax - x, az - z), false, 0, { ignore: [p.rec], tag: 'chair', minScale: 0.9 }));
        const bottom = 0.75 + 0.85, P0 = { prio: 14 + R.w * R.d / 6, power: 16, dist: 5 };
        if (has('pendant')) { if (kind === 'tableR') { const L = p.w0 * sc; [-1, 1].forEach(sg => { const [a, b] = rot(sg * L / 4, 0, p.ry); hangLamp(R, 'pendant', tX + a, tZ + b, bottom, Object.assign({}, P0, { power: 10 })); }); } else hangLamp(R, 'pendant', tX, tZ, bottom, P0); }
        else { const drop = clamp(R.h - 1.62, 0.3, R.dbl ? 3 : 1.2), L = Math.min(1.1, p.w * 0.85); addFixture(R, F.pendants3(M, drop, L), tX, tZ, R.h, 0, P0); }
      } else ceilingLight(R, 'pendant');
      if (has('sideboard')) tryWalls(R, sd, { need: 1.75, depth: 2.6, minScale: 0.7 }, () => inst('sideboard'));
      plant('start', 'plantB');
    } else if (t === 'terraza') {
      let p = null;
      if (has('outdoor')) { const ry = R.w >= R.d ? PI / 2 : 0; for (const [ox, oz] of [[0, 0], [0.4, 0], [-0.4, 0], [0, 0.4], [0, -0.4]]) { p = place(inst('outdoor'), cX + ox, cZ + oz, ry, true, 0, { minScale: 0.8 }); if (p) break; } }
      if (!p) { const tb = inst('table'); for (const [ox, oz] of [[0, 0], [0.35, 0], [-0.35, 0], [0, 0.35], [0, -0.35]]) { p = place(tb, cX + ox, cZ + oz, 0, true, 0, { minScale: 0.62 }); if (p) break; } if (p) { const r = Math.max(p.w, p.d) / 2; [PI / 2, -PI / 2].forEach(a => { const x = p.x + Math.sin(a) * (r + 0.2), z = p.z + Math.cos(a) * (r + 0.2); place(inst('chair'), x, z, Math.atan2(p.x - x, p.z - z), false, 0, { ignore: [p.rec], tag: 'chair', minScale: 0.9 }); }); } }
      plant('start', 'plantB'); plant('end', 'plantB');
    } else if (t === 'cocina') {
      const k = tryWalls(R, sd, { need: 1.5, depth: 1.3 }, c => { const L = Math.min(c.L, 4.2), upper = !sd[c.k].win.some(([a, b]) => b > c.iv[0] && a < c.iv[1]), fr = L >= 2.4 && upper; return F.kitchen(M, L, upper, fr); });
      let island = null;
      if (k) {
        const depth = depthOf(R, sd, k.k), wide = isNS(k.k) ? R.w : R.d;
        if (depth >= 3.7 && wide >= 2.6) {
          const st = has('stool'), is = F.island(M, !st), dd = 0.63 / 2 + 1.05 + 0.45, ry = RY[k.k] + PI;
          island = place(is, isNS(k.k) ? cX : k.x + k.n[0] * dd, isNS(k.k) ? k.z + k.n[1] * dd : cZ, ry, true);
          if (island && st) [-0.45, 0.45].forEach(lx => { const [a, b] = rot(lx, 0.82, ry), x = island.x + a, z = island.z + b, [c2, d2] = rot(lx, 0, ry); place(inst('stool'), x, z, Math.atan2(island.x + c2 - x, island.z + d2 - z), false, 0, { ignore: [island.rec], tag: 'chair', free: true }); });
        }
        if (k.it.led) { const c = Math.cos(RY[k.k]), s = Math.sin(RY[k.k]); const lp = W2(R, k.x + k.it.led.x * c + k.it.led.z * s, k.z - k.it.led.x * s + k.it.led.z * c); lp.y = 1.4; fixtures.push({ pos: lp, prio: 6, power: 6, dist: 2.5, room: R, color: 0xfff0dc }); }
      }
      if (island && (has('pendantI') || has('pendant'))) { const kk = has('pendantI') ? 'pendantI' : 'pendant'; [-0.5, 0.5].forEach(lx => { const [a, b] = rot(lx, 0, island.ry); hangLamp(R, kk, island.x + a, island.z + b, 1.75, { prio: 12, power: 9, dist: 4 }); }); }
      else ceilingLight(R, 'plafon');
    } else if (t === 'dormitorio') {
      const minD = Math.min(R.w, R.d); let bed = null;
      const opts = (minD >= 3.0 ? ['bedD', 1.6, 'bedS', 0.9] : minD >= 2.5 ? ['bedD', 1.4, 'bedS', 0.9] : ['bedS', 0.9]);
      for (const o of opts) {
        if (typeof o === 'string' && !has(o)) continue;
        const sz = typeof o === 'string' ? sizeOf(o) : { w: o, d: 2.15 }, dbl = sz.w > 1.3;
        const mk = () => typeof o === 'string' ? inst(o) : F.bed(M, o);
        bed = tryWalls(R, sd, { tall: true, need: sz.w + 0.1 + (dbl ? 0.9 : 0.45), depth: sz.d + 0.55, minScale: 0.9 }, mk) || tryWalls(R, sd, { need: sz.w + 0.1 + (dbl ? 0.9 : 0.45), depth: sz.d + 0.55, minScale: 0.9 }, mk) || tryWalls(R, sd, { need: sz.w + 0.05, depth: sz.d + 0.05, minScale: 0.85 }, mk);
        if (bed) break;
      }
      if (bed) {
        const along = isNS(bed.k) ? bed.x : bed.z;
        [-1, 1].forEach(sg => {
          const ns = inst('night'), a = along + sg * (bed.it.w / 2 + 0.3), iv = sd[bed.k].low.find(([x, y]) => a >= x && a <= y && y - x >= 0.4); if (!iv) return;
          const p = against(R, sd, bed.k, iv, ns, a, true, 0.02, { minScale: 0.7 }); if (!p) return;
          const lamp = has('tlamp') ? inst('tlamp') : F.tableLamp(M), y = p.it.h || 0.55;
          addFixture(R, lamp, p.x, p.z, y, RY[bed.k], { prio: 7, power: 5, dist: 3 });
        });
      }
      const mkW = c => { const k = pickFit(['wardL', 'wardS'], c.L - 0.05); return k ? inst(k) : F.wardrobe(M, Math.min(c.L - 0.1, 2.4)); };
      const wr = tryWalls(R, sd, { tall: true, need: 1.0, excl: bed ? [bed.k] : [], depth: 1.4, at: c => { const s = sizeOf(pickFit(['wardL', 'wardS'], c.L - 0.05)) || { w: Math.min(c.L - 0.1, 2.4) }; return c.iv[1] - s.w / 2 - 0.05; } }, mkW);
      if (has('dresser') && R.w * R.d >= 11) tryWalls(R, sd, { tall: true, need: 1.25, excl: [bed && bed.k, wr && wr.k].filter(Boolean), depth: 1.6, minScale: 0.85 }, () => inst('dresser'));
      if (R.w * R.d >= 12) plant('start', 'plant');
      fanAndLight(R);
    } else if (t === 'bano') {
      const v = tryWalls(R, sd, { tall: true, need: 0.9, depth: 1.2 }, () => F.vanity(M)) || tryWalls(R, sd, { need: 0.9, depth: 1.2 }, () => F.vanity(M)); // el espejo no tapa la ventana
      if (v) { const lp = W2(R, v.x, v.z); lp.y = 1.9; fixtures.push({ pos: lp, prio: 6, power: 6, dist: 2.5, room: R, color: 0xfff2e0 }); }
      tryWalls(R, sd, { need: 0.8, depth: 1.25, at: c => c.iv[0] + 0.4 }, () => F.toilet(M));
      tryWalls(R, sd, { tall: true, need: 0.95, depth: 1.0, at: c => c.iv[1] - 0.47, gap: 0 }, () => F.shower(M));
      ceilingLight(R, 'plafon');
    } else if (t === 'estudio') {
      const s1 = tryWalls(R, sd, { need: 1.5, depth: 1.6 }, () => F.desk(M));
      if (s1) {
        place(inst('chair'), s1.x + s1.n[0] * 0.62, s1.z + s1.n[1] * 0.62, RY[s1.k] + PI, false, 0, { ignore: [s1.it.rec], tag: 'chair' });
        const ry = RY[s1.k], [a, b] = rot(-0.5, 0, ry);
        if (has('dlamp')) { const dl = inst('dlamp'), sc = Math.min(1, 0.6 / Math.max(dl.d, dl.w)); addFixture(R, dl, s1.x + a, s1.z + b, 0.75, ry + PI, { prio: 6, power: 5, dist: 3, scale: sc }); }
        else { const [c2, d2] = rot(-0.5, 0, ry); addFixture(R, F.tableLamp(M), s1.x + c2, s1.z + d2, 0.75, ry, { prio: 6, power: 5, dist: 3 }); }
      }
      tryWalls(R, sd, { tall: true, need: 1.1, excl: s1 ? [s1.k] : [] }, () => inst('shelf'));
      if (has('armchair') && R.w * R.d >= 9) tryWalls(R, sd, { need: 1.0, excl: s1 ? [s1.k] : [], depth: 2.2, minScale: 0.85 }, () => inst('armchair'));
      plant('end', 'plant');
      ceilingLight(R, 'model');
    } else if (t === 'lavadero') {
      tryWalls(R, sd, { need: 1.3, depth: 1.3 }, () => F.washer(M)); ceilingLight(R, 'plafon');
    } else {
      if (Math.min(R.w, R.d) >= 1.45) { tryWalls(R, sd, { need: 1.1, depth: 1.45 }, () => F.console(M)); if (t === 'recibidor') plant('end', 'plantB'); }
      const L = Math.max(R.w, R.d), n = clamp(Math.round(L / 3.2), 1, 4);
      for (let i = 0; i < n; i++) { const f = (i + 0.5) / n; ceilingLight(R, 'plafon', R.w >= R.d ? [R.x + R.w * f, cZ] : [cX, R.y + R.d * f]); if (i > 0) fixtures[fixtures.length - 1].prio = 3; }
    }
    ctx = null;
  }

  function opening(o, grp) {
    const s = o.seg, g = new THREE.Group(), w = o.e - o.s, hh = o.top - o.bot, T2 = s.t, f = 0.06, wins = [];
    let d = null;
    if (o.kind === 'window' || o.kind === 'slide') {
      add(g, boxGeo(w, f, T2 * 0.5), M.frame, 0, o.top - f, 0); if (o.bot > 0.01) add(g, boxGeo(w + 0.04, 0.03, T2 + 0.06), M.white, 0, o.bot - 0.03, 0.02); add(g, boxGeo(w, f, T2 * 0.5), M.frame, 0, o.bot, 0);
      [-1, 1].forEach(sg => add(g, boxGeo(f, hh, T2 * 0.5), M.frame, sg * (w / 2 - f / 2), o.bot, 0));
      const panes = o.kind === 'slide' ? 2 : Math.max(1, Math.round(w / 1.4));
      for (let i = 1; i < panes; i++) add(g, boxGeo(0.045, hh, 0.07), M.frame, -w / 2 + i * w / panes, o.bot, o.kind === 'slide' ? -0.04 : 0);
      if (o.kind === 'slide') {
        const gl1 = add(g, boxGeo(w / 2 - f, hh - f * 2, 0.012), M.glass, -w / 4, o.bot + f, -0.04); gl1.castShadow = false;
        const pane = new THREE.Group(); pane.position.z = 0.04; const gl2 = add(pane, boxGeo(w / 2 - f, hh - f * 2, 0.012), M.glass, 0, o.bot + f, 0); gl2.castShadow = false;
        [-1, 1].forEach(sg => add(pane, boxGeo(0.045, hh, 0.05), M.frame, sg * (w / 4 - f / 2), o.bot, 0)); add(pane, boxGeo(w / 2 - f, 0.04, 0.05), M.frame, 0, o.bot + 0.02, 0); add(pane, boxGeo(w / 2 - f, 0.04, 0.05), M.frame, 0, o.top - 0.08, 0);
        add(pane, boxGeo(0.02, 0.3, 0.03), M.steel, -(w / 4 - 0.12), 1.0, 0.035);
        g.add(pane); d = { kind: 'slide', pane, closedX: w / 4 - f / 2, openX: -w / 4 + 0.1, hit: pane };
      }
      else if (o.top - o.bot > 3) { const gl = add(g, boxGeo(w - f * 2, hh - f * 2, 0.012), M.glass, 0, o.bot + f, 0); gl.castShadow = false; add(g, boxGeo(w, 0.05, 0.07), M.frame, 0, o.bot + 2.3, 0); }
      else { // una o dos hojas abatibles con bisagra en el marco
        const nh = w > 1.5 ? 2 : 1, sw = (w - f * 2) / nh, sh = hh - f * 2;
        // lado de fuera en coordenadas locales del hueco (+z = planta +y en muros h; en muros v, +z = planta −x)
        const inZ = s.o === 'h' ? (s.pos ? 1 : -1) : (s.pos ? -1 : 1), outZ = -inZ;
        for (let k = 0; k < nh; k++) {
          const sg = k === 0 ? 1 : -1, pv = new THREE.Group(); pv.position.set(sg * -(w / 2 - f), o.bot + f, 0);
          const gl = add(pv, boxGeo(sw - 0.06, sh - 0.06, 0.012), M.glass, sg * sw / 2, 0.03, 0); gl.castShadow = false;
          [0, sh - 0.035].forEach(y => add(pv, boxGeo(sw, 0.035, 0.045), M.frame, sg * sw / 2, y, 0)); [0.0175, sw - 0.0175].forEach(x => add(pv, boxGeo(0.035, sh, 0.045), M.frame, sg * x, 0, 0));
          add(pv, boxGeo(0.02, 0.14, 0.03), M.steel, sg * (sw - 0.06), sh / 2 - 0.07, 0.035);
          g.add(pv); wins.push({ kind: 'furn', win: true, pv, base: 0, maxA: -sg * outZ * 1.25, open: false, a: 0 });
        }
      }
    } else if (o.kind === 'garage') {
      // puerta seccional: marco y paño de lamas que sube y se esconde en el muro de encima
      [-1, 1].forEach(sg => add(g, boxGeo(0.06, o.top, T2 + 0.04), M.steel, sg * (w / 2 - 0.03), 0, 0)); add(g, boxGeo(w, 0.08, T2 + 0.04), M.steel, 0, o.top - 0.08, 0);
      const pane = new THREE.Group(), pw = w - 0.12, ph = hh - 0.08; add(pane, boxGeo(pw, ph, 0.045), M.white, 0, 0.0, 0);
      for (let y = 0.45; y < ph - 0.1; y += 0.5) [-1, 1].forEach(sd => add(pane, boxGeo(pw, 0.012, 0.006), M.steel, 0, y, sd * 0.026));
      [-1, 1].forEach(sd => add(pane, boxGeo(0.3, 0.035, 0.03), M.steel, 0, 0.9, sd * 0.04));
      g.add(pane); d = { kind: 'garage', pane, lift: ph - 0.12, hit: pane };
    } else if ((o.kind === 'door' || o.kind === 'entry') && loaded[o.kind === 'entry' ? 'doorEntry' : 'doorIn']) {
      // puerta modelada (marco con tapajuntas + hoja con bisagras y manilla), adaptada al hueco y al grosor del muro
      const L = loaded[o.kind === 'entry' ? 'doorEntry' : 'doorIn'], m = L.sc.clone(true); m.userData.model = true; m.updateMatrixWorld(true);
      const fr = m.getObjectByName('door_frame'), pvN = m.getObjectByName('door_pivot'), hb = new THREE.Box3();
      (fr || m).traverse(q => { if (q.isMesh && /^(jamba|dintel)/.test(q.name)) hb.expandByObject(q); });
      const holeW = hb.isEmpty() ? w : hb.max.x - hb.min.x, holeH = hb.isEmpty() ? o.top : hb.max.y, sx = w / holeW, sy = o.top / holeH, sz = T2 / (+L.meta.wall || 0.12);
      if (fr) fr.scale.set(sx, sy, sz);
      const inner = new THREE.Group(); inner.scale.set(sx, sy, 1); [...pvN.children].forEach(c => inner.add(c)); pvN.add(inner); pvN.position.set(pvN.position.x * sx, pvN.position.y * sy, pvN.position.z * sz);
      m.traverse(q => { if (q.isMesh) { q.castShadow = q.receiveShadow = true; } }); g.add(m);
      const oy = (L.meta.doors && L.meta.doors[0] && L.meta.doors[0].open_y) || -1.5708;
      d = { kind: o.kind, pv: pvN, maxA: oy * (o.kind === 'entry' ? 0.9 : 0.98), hit: pvN };
    } else if (o.kind === 'door' || o.kind === 'entry') {
      const th = o.kind === 'entry' ? 0.05 : 0.04, lw = w - 0.06, lh = o.top - 0.03; [-1, 1].forEach(sg => add(g, boxGeo(0.05, o.top, T2 + 0.04), M.white, sg * (w / 2 - 0.025), 0, 0)); add(g, boxGeo(w, 0.05, T2 + 0.04), M.white, 0, o.top - 0.05, 0);
      const pv = new THREE.Group(); pv.position.set(-w / 2 + 0.05, 0, T2 / 2 - th / 2); const leaf = mesh(boxGeo(lw, lh, th), o.kind === 'entry' ? M.front : M.oak, lw / 2, 0, 0); pv.add(leaf);
      if (o.kind === 'entry') { [0.45, 1.05, 1.65].forEach(y => add(pv, boxGeo(lw - 0.2, 0.012, 0.012), M.black, lw / 2, y, th / 2 + 0.006)); add(pv, boxGeo(0.025, 0.9, 0.03), M.steel, lw - 0.1, 0.6, th / 2 + 0.04); add(pv, boxGeo(0.025, 0.9, 0.03), M.steel, lw - 0.1, 0.6, -th / 2 - 0.04); }
      else [1, -1].forEach(sd => { add(pv, cyl(0.012, 0.13, 10), M.steel, lw - 0.08, 1.0, sd * (th / 2 + 0.03)).rotation.z = PI / 2; add(pv, cyl(0.025, 0.012, 16), M.steel, lw - 0.08, 0.994, sd * (th / 2 + 0.006)).rotation.x = PI / 2; });
      g.add(pv); d = { kind: o.kind, pv, maxA: o.kind === 'entry' ? -1.35 : -1.55, hit: pv };
    }
    if (s.o === 'h') g.position.set(wx(o.mid), 0, wz(s.c)); else { g.position.set(wx(s.c), 0, wz(o.mid)); g.rotation.y = -PI / 2; }
    if (d) {
      const key = doorKey(o), open = doorState.has(key) ? doorState.get(key) : (o.kind === 'door' || o.kind === 'slide');
      Object.assign(d, { key, o, open, a: open ? 1 : 0, wx: g.position.x, wz: g.position.z });
      const half = 0.09, a0 = o.kind === 'slide' ? o.mid : o.s, a1 = o.e;
      d.box = s.o === 'h' ? [wx(a0), wx(a1), wz(s.c) - half, wz(s.c) + half] : [wx(s.c) - half, wx(s.c) + half, wz(a0), wz(a1)];
      d.lv = curLv; d.hit.userData.door = d; setDoorPose(d); doors.push(d);
    }
    wins.forEach(dw => { dw.wx = g.position.x; dw.wz = g.position.z; dw.lv = curLv; dw.pv.userData.door = dw; fdoors.push(dw); });
    grp.add(g); return g;
  }

  function disposeGroup(G) { G.traverse(o => { if (o.isMesh && o.geometry && !o.userData.shared) { let p = o; let model = false; while (p) { if (p.userData.model) { model = true; break; } p = p.parent; } if (!model) o.geometry.dispose(); } }); G.clear(); }
  function setHeights(Hh) {
    plan.H = Hh;
    rooms.forEach(R => { if (R.tipo === 'terraza') R.h = 0; else if (R.alt) R.h = R.dbl ? Math.max(R.alt, r2(Hh * 2)) : R.alt; else R.h = R.dbl ? r2(Hh * 2) : Hh; });
  }
  // construye muros, aberturas, suelos, techos, muebles y luminarias (sin animación)
  function stairOf(R) { // tramo recto por el lado largo; abajo = el extremo más cercano a su puerta
    const alongX = R.w >= R.d, lo = alongX ? R.x : R.y, L = alongX ? R.w : R.d;
    const o = an.ops.find(o => o.rooms && o.rooms.includes(R) && o.kind !== 'window'), at = o ? (alongX ? o.x : o.y) : lo, up = at - lo <= L / 2 ? 1 : -1;
    // si la puerta da al lateral, se deja un tramo llano para entrar y girar antes del primer peldaño
    const side = o && (o.seg.o === 'h') === alongX, foot0 = side ? Math.abs(at - (up > 0 ? lo : lo + L)) + o.w / 2 + 0.2 : 0;
    let land = Math.min(1.2, L * 0.3), foot = foot0; const need = 4.2; if (L - land - foot < need) foot = Math.max(side ? 0.9 : 0, L - land - need); if (L - land - foot < need) land = Math.max(0.8, L - foot - need);
    return { R, alongX, lo, L, land: r2(land), foot: r2(foot), up };
  }
  const minus = (p, h) => { // rectángulo p menos el hueco h → trozos [x0, x1, y0, y1]
    if (h[0] >= p[1] || h[1] <= p[0] || h[2] >= p[3] || h[3] <= p[2]) return [p];
    const o = [], xa = Math.max(p[0], h[0]), xb = Math.min(p[1], h[1]);
    if (h[0] > p[0]) o.push([p[0], h[0], p[2], p[3]]); if (h[1] < p[1]) o.push([h[1], p[1], p[2], p[3]]);
    if (h[2] > p[2]) o.push([xa, xb, p[2], h[2]]); if (h[3] < p[3]) o.push([xa, xb, h[3], p[3]]); return o;
  };
  function railAt(o, c, a, b) {
    const L = b - a, g = new THREE.Group(); const gl = add(g, boxGeo(L, 1.0, 0.02), M.glass, 0, 0, 0); gl.castShadow = false; add(g, boxGeo(L, 0.04, 0.06), M.steel, 0, 1.0, 0);
    if (o === 'h') g.position.set(wx((a + b) / 2), 0, wz(c)); else { g.position.set(wx(c), 0, wz((a + b) / 2)); g.rotation.y = PI / 2; } house.add(g);
    solids.push(o === 'h' ? [wx(a), wx(b), wz(c) - 0.05, wz(c) + 0.05] : [wx(c) - 0.05, wx(c) + 0.05, wz(a), wz(b)]); return g;
  }
  function construct() {
    disposeGroup(house); disposeGroup(furn); solids = []; ceilings = []; items = []; fixtures = []; doors.length = 0; fdoors.length = 0; fans.length = 0; upG = []; anL.length = 0;
    const ov = (A, B) => A.x < B.x + B.w && A.x + A.w > B.x && A.y < B.y + B.d && A.y + A.d > B.y;
    const autoL = plan.rooms.filter(S => S.tipo === 'escalera' && !S.planta && !plan.rooms.some(R => R.planta && ov(R, S)))
      .map(S => ({ id: S.id + '_rellano', nombre: 'Rellano', tipo: 'pasillo', planta: 1, x: S.x, y: S.y, w: S.w, d: S.d, dbl: false, alt: 0, h: plan.H, auto: true }));
    const all = plan.rooms.concat(autoL), hasUp = all.some(R => R.planta), out = { walls: [], opG: [], floors: [] };
    const upRooms = all.filter(R => R.planta);
    BASE1 = hasUp ? r2(plan.H + 0.2) : 0; let an0 = null;
    for (const lv of hasUp ? [0, 1] : [0]) {
      const lr = all.filter(R => lvOf(R) === lv); if (!lr.length) continue;
      const hole = R => STAIRS.some(S => S.R.x < R.x + R.w && S.R.x + S.R.w > R.x && S.R.y < R.y + R.d && S.R.y + S.R.d > R.y);
      let roofDoor = null; if (lv && lr.every(R => R.auto)) { const S = STAIRS.find(S => S.R.id + '_rellano' === lr[0].id); if (S) {
        const R0 = S.R, mid = S.up > 0 ? S.lo + S.L - S.land / 2 : S.lo + S.land / 2, ground = all.filter(G => !G.planta && G !== R0 && G.tipo !== 'terraza' && G.tipo !== 'escalera');
        const sides = S.alongX ? [['h', R0.y], ['h', R0.y + R0.d]] : [['v', R0.x], ['v', R0.x + R0.w]];
        const hit = sides.find(([o, c]) => ground.some(G => o === 'h' ? (Math.abs(G.y + G.d - c) < 1e-6 || Math.abs(G.y - c) < 1e-6) && G.x <= mid - 0.5 && G.x + G.w >= mid + 0.5 : (Math.abs(G.x + G.w - c) < 1e-6 || Math.abs(G.x - c) < 1e-6) && G.y <= mid - 0.5 && G.y + G.d >= mid + 0.5));
        roofDoor = hit ? { o: hit[0], c: hit[1], at: mid } : { o: S.alongX ? 'v' : 'h', c: S.up > 0 ? S.lo + S.L : S.lo };
      } }
      rooms = lr; curLv = lv; an = analyze(Object.assign({}, plan, { rooms: lr }), lv ? { upper: true, start: (lr.find(hole) || {}).id, roofDoor, holes: STAIRS.map(holeOf) } : {});
      if (!lv) { an0 = an; STAIRS = lr.filter(R => R.tipo === 'escalera').map(stairOf); }
      const h0 = house.children.length, f0 = furn.children.length, x0 = fixtures.length, s0 = solids.length;
      buildLevel(lv, hasUp, out, upRooms);
      solids.slice(s0).forEach(b => { if (b[4] === undefined) b[4] = lv; });
      if (lv) { // la planta alta se monta encima de la baja
        [[house, h0], [furn, f0]].forEach(([G, n]) => { const g = new THREE.Group(); g.position.y = BASE1; G.children.slice(n).forEach(k => g.add(k)); G.add(g); g.visible = upperOn; upG.push(g); });
        fixtures.slice(x0).forEach(f => { f.pos.y += BASE1; });
      }
      anL[lv] = an;
    }
    rooms = all; an = an0; curLv = 0;
    finishExterior();
    return out;
  }
  function buildLevel(lv, hasUp, out, upRooms) {
    const { walls, opG, floors } = out;
    // esquinas sin solapes: cada extremo se alarga o recorta para que dos muros nunca ocupen el mismo sitio (evita parpadeos)
    const near = (a, b) => Math.abs(a - b) < 1e-6;
    const endExt = (s, p) => {
      if (an.segs.some(q => q !== s && q.o === s.o && near(q.c, s.c) && (near(q.a, p) || near(q.b, p)))) return 0; // el muro sigue en línea
      const perp = an.segs.filter(q => q.o !== s.o && near(q.c, p) && q.a <= s.c + 1e-6 && q.b >= s.c - 1e-6);
      if (!perp.length) return s.t / 2;
      const pt = Math.max(...perp.map(q => q.t)), through = perp.some(q => q.a < s.c - 1e-6) && perp.some(q => q.b > s.c + 1e-6);
      return through || s.o === 'v' ? -pt / 2 : pt / 2; // en T se detiene en la cara del otro; en L solo el horizontal cubre la esquina
    };
    an.segs.forEach(s => {
      // peto de 40 cm en la cubierta salvo donde arriba sigue un muro (así no se pisan)
      const under = lv === 0 && upRooms.some(U => s.o === 'h' ? (U.y <= s.c + 1e-6 && U.y + U.d >= s.c - 1e-6 && U.x < s.b - 0.01 && U.x + U.w > s.a + 0.01) : (U.x <= s.c + 1e-6 && U.x + U.w >= s.c - 1e-6 && U.y < s.b - 0.01 && U.y + U.d > s.a + 0.01));
      const parapet = s.ext && !under; // peto de 40 cm solo en la cubierta descubierta
      const H = s.h + (under ? 0.19 : parapet ? 0.4 : 0.2), extA = endExt(s, s.a), extB = endExt(s, s.b), mat = r => !r || r.tipo === 'terraza' ? M.facade : (r.tipo === 'bano' ? M.wallTile : M.paint);
      const ops = s.ops.slice().sort((a, b) => a.s - b.s), pcs = []; let cur = s.a - extA;
      ops.forEach(o => { if (o.s > cur + 0.005) pcs.push([cur, o.s, 0, H]); if (o.bot > 0.01) pcs.push([o.s, o.e, 0, o.bot]); if (o.top < H - 0.01) pcs.push([o.s, o.e, o.top, H]); cur = Math.max(cur, o.e); });
      if (s.b + extB > cur + 0.005) pcs.push([cur, s.b + extB, 0, H]);
      pcs.forEach(([p, q, y0, y1]) => {
        const L = q - p, hh = y1 - y0, mid = (p + q) / 2, endM = s.ext ? M.facade : M.paint;
        const geo = s.o === 'h' ? boxGeo(L, hh, s.t) : boxGeo(s.t, hh, L);
        const px = s.o === 'h' ? wx(mid) : wx(s.c), pz = s.o === 'h' ? wz(s.c) : wz(mid); worldUV(geo, px + cx, y0, pz + cz);
        const m = s.o === 'h' ? new THREE.Mesh(geo, [endM, endM, M.roof, M.paint, mat(s.pos), mat(s.neg)]) : new THREE.Mesh(geo, [mat(s.pos), mat(s.neg), M.roof, M.paint, endM, endM]);
        m.castShadow = m.receiveShadow = true; m.position.set(px, y0, pz);
        house.add(m); walls.push({ m, d: (m.position.x + m.position.z + size) / (size * 2) });
        if (y0 < 0.9) solids.push(s.o === 'h' ? [wx(p), wx(q), wz(s.c) - s.t / 2, wz(s.c) + s.t / 2] : [wx(s.c) - s.t / 2, wx(s.c) + s.t / 2, wz(p), wz(q)]);
        if (!lv && hasUp && parapet && y1 >= H - 0.01) solids.push(s.o === 'h' ? [wx(p), wx(q), wz(s.c) - s.t / 2, wz(s.c) + s.t / 2, 1] : [wx(s.c) - s.t / 2, wx(s.c) + s.t / 2, wz(p), wz(q), 1]); // el peto también frena en la azotea
      });
    });
    an.rails.forEach(r => { const L = r.b - r.a, g = new THREE.Group(); const gl = add(g, boxGeo(L, 1.0, 0.02), M.glass, 0, 0, 0); gl.castShadow = false; add(g, boxGeo(L, 0.04, 0.06), M.steel, 0, 1.0, 0); if (r.o === 'h') g.position.set(wx((r.a + r.b) / 2), 0, wz(r.c)); else { g.position.set(wx(r.c), 0, wz((r.a + r.b) / 2)); g.rotation.y = PI / 2; } house.add(g); walls.push({ m: g, d: 1, rail: 1 }); solids.push(r.o === 'h' ? [wx(r.a), wx(r.b), wz(r.c) - 0.05, wz(r.c) + 0.05] : [wx(r.c) - 0.05, wx(r.c) + 0.05, wz(r.a), wz(r.b)]); });
    an.ops.forEach(o => { if (o.kind === 'open') return; const g = opening(o, house); opG.push(g); if (o.kind === 'slide') { const s = o.seg; solids.push(s.o === 'h' ? [wx(o.s), wx(o.mid), wz(s.c) - 0.1, wz(s.c) + 0.1] : [wx(s.c) - 0.1, wx(s.c) + 0.1, wz(o.s), wz(o.mid)]); } if (o.kind === 'window') { const s = o.seg; if (o.bot < 0.9) solids.push(s.o === 'h' ? [wx(o.s), wx(o.e), wz(s.c) - 0.1, wz(s.c) + 0.1] : [wx(s.c) - 0.1, wx(s.c) + 0.1, wz(o.s), wz(o.e)]); } });
    if (!lv) STAIRS.forEach(S => { // peldaños macizos de abajo arriba
      const R = S.R, n = Math.max(6, Math.round(BASE1 / 0.18)), rise = BASE1 / n, run = (S.L - S.land - S.foot) / n, wid = (S.alongX ? R.d : R.w) - 0.12, mid = S.alongX ? R.y + R.d / 2 : R.x + R.w / 2;
      for (let i = 0; i < n; i++) {
        const a = S.up > 0 ? S.lo + S.foot + (i + 0.5) * run : S.lo + S.L - S.foot - (i + 0.5) * run, hg = rise * (i + 1), nose = 0.025 * S.up;
        const px = S.alongX ? a : mid, pz = S.alongX ? mid : a;
        const body = S.alongX ? boxGeo(run, hg - 0.035, wid) : boxGeo(wid, hg - 0.035, run); worldUV(body, px, 0, pz); const m = mesh(body, M.paint, wx(px), 0, wz(pz)); m.castShadow = m.receiveShadow = true; house.add(m);
        const tr = S.alongX ? boxGeo(run + 0.03, 0.035, wid) : boxGeo(wid, 0.035, run + 0.03); worldUV(tr, px, hg, pz); const q = mesh(tr, M.oak, wx(px - (S.alongX ? nose : 0)), hg - 0.035, wz(pz - (S.alongX ? 0 : nose))); q.castShadow = q.receiveShadow = true; house.add(q);
      }
      const lp = W2(R, R.x + R.w / 2, R.y + R.d / 2); lp.y = Math.min(BASE1 + 2.2, 4.6); fixtures.push({ pos: lp, prio: 9, power: 10, dist: 6, room: R, color: 0xfff0dc });
    });
    if (lv) STAIRS.forEach(S => { // barandilla de vidrio alrededor del hueco, salvo por donde se llega y donde ya hay muro
      const [hx0, hx1, hy0, hy1] = holeOf(S), bot = S.up > 0 ? S.lo : S.lo + S.L; // por el borde del rellano se llega: ahí no va barandilla
      const edges = S.alongX ? [['h', hy0, hx0, hx1], ['h', hy1, hx0, hx1], ['v', bot, hy0, hy1]] : [['v', hx0, hy0, hy1], ['v', hx1, hy0, hy1], ['h', bot, hx0, hx1]];
      edges.forEach(([o, c, a, b]) => { if (an.segs.some(q => q.o === o && Math.abs(q.c - c) < 1e-6 && q.a <= a + 0.05 && q.b >= b - 0.05)) return; walls.push({ m: railAt(o, c, a, b), d: 1, rail: 1 }); });
    });
    rooms.forEach(R => {
      const fm = R.tipo === 'garaje' ? M.sidewalk : R.tipo === 'terraza' ? M.deck : R.tipo === 'bano' ? M.bathFloor : (['cocina', 'lavadero'].includes(R.tipo) ? M.tile : M.wood);
      let pcs = [[R.x, R.x + R.w, R.y, R.y + R.d]]; if (lv) STAIRS.forEach(S => { const h = holeOf(S); pcs = pcs.flatMap(p => minus(p, h)); });
      pcs.forEach(([a, b, c, d]) => { const fg = boxGeo(b - a, 0.03, d - c); worldUV(fg, (a + b) / 2, -0.03, (c + d) / 2); const f = mesh(fg, fm, wx((a + b) / 2), lv ? -0.025 : -0.03, wz((c + d) / 2)); f.castShadow = false; house.add(f); floors.push(f); });
      if (R.tipo !== 'terraza' && R.tipo !== 'escalera') { const cg = boxGeo(R.w, 0.2, R.d); worldUV(cg, R.x + R.w / 2, R.h, R.y + R.d / 2); const c = new THREE.Mesh(cg, [M.facade, M.facade, M.roof, M.ceil, M.facade, M.facade]); c.position.set(wx(R.x + R.w / 2), R.h, wz(R.y + R.d / 2)); c.castShadow = true; c.receiveShadow = true; c.visible = mode !== 'orbit' || !!tour || roofOn; house.add(c); ceilings.push(c); }
    });
    rooms.forEach(R => { if (R.tipo === 'escalera') return; try { if (R.tipo === 'garaje' || R.auto) { ceilingLight(R, 'plafon'); return; } furnish(R); } catch (e) { console.warn('furnish', R.id, e); ctx = null; } });
  }
  function finishExterior() {
    // farol exterior junto a la puerta de entrada
    if (an.entry) {
      const o = an.entry, n = into(o, o.room), s = o.seg, sideA = o.e + 0.25, y = 1.75;
      const lt = has('wallLamp') ? inst('wallLamp') : F.lantern(M), off = s.t / 2 + (lt.model ? lt.d / 2 + 0.005 : 0.08), x = s.o === 'h' ? sideA : s.c - n[0] * off, z = s.o === 'h' ? s.c - n[1] * off : sideA;
      const ry = s.o === 'h' ? (n[1] > 0 ? PI : 0) : (n[0] > 0 ? -PI / 2 : PI / 2);
      if (!lt.model) { lt.lx = 0; lt.ly = 0.18; lt.lz = 0.25; } else lt.lz = (lt.lz || 0) + 0.12; addFixture(null, lt, x, z, y, ry, { prio: 9, power: 9, dist: 6, color: 0xffcf94 });
    }
    // farola al principio del camino de entrada
    if (an.entry && has('street')) {
      const o = an.entry, n = into(o, o.room), px = o.x - n[0] * 8.6 - n[1] * 1.45, pz = o.y - n[1] * 8.6 + n[0] * 1.45, gy = ext && ext.gh ? Math.max(0, ext.gh(wx(px), wz(pz))) : 0;
      addFixture(null, inst('street'), px, pz, gy, Math.atan2(n[1], -n[0]), { prio: 8.5, power: 22, dist: 9, color: 0xffc98a });
    }
    if (ext) ext.fixtures.forEach(f => fixtures.push(f));
    assignLights();
    cb.onDoors && cb.onDoors(doorSummary());
  }

  async function buildPlan(p) {
    prog(0, 0.2); plan = p; rooms = plan.rooms; an = analyze(Object.assign({}, plan, { rooms: rooms.filter(R => !lvOf(R)) })); cb.onWarnings && cb.onWarnings(an.warnings);
    rooms.forEach(R => { if (R.alt === undefined) R.alt = R.altura || 0; });
    const xs = rooms.flatMap(R => [R.x, R.x + R.w]), ys = rooms.flatMap(R => [R.y, R.y + R.d]), b = { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) }; cx = (b.x0 + b.x1) / 2; cz = (b.y0 + b.y1) / 2; size = Math.max(b.x1 - b.x0, b.y1 - b.y0, 6);
    const maxH = Math.max(...rooms.map(r => r.h + (lvOf(r) ? plan.H + 0.2 : 0)), 2.7); center.set(0, maxH * 0.3, 0);
    const D = size * 0.9 + 5; camera.position.set(D * 0.62, D * 0.72, D * 0.86); controls.target.copy(center); controls.minDistance = 2; controls.maxDistance = Math.max(D * 3, 120); controls.update();
    const modelsP = loadModels(f => prog(5, f, `Muebles 3D · ${Math.round(f * 100)} %`));
    await frame(); prog(0, 1);
    // terreno, vegetación y cielo
    scene.add(sky); scene.background = null; applyTime(); regenEnv(); refreshFacade();
    const sc = sun.shadow.camera, ex = size / 2 + 6; sc.left = -ex; sc.right = ex; sc.top = ex; sc.bottom = -ex; sc.near = 1; sc.far = size * 3 + 90; sc.updateProjectionMatrix(); scene.add(sun, sun.target, hemi);
    const plinth = mesh(boxGeo(b.x1 - b.x0 + 1.6, 0.42, b.y1 - b.y0 + 1.6), M.sidewalk, 0, -0.45, 0); worldUV(plinth.geometry, 0, 0, 0); scene.add(plinth);
    let entryW = null; if (an.entry) { const o = an.entry, n = into(o, o.room); entryW = { x: wx(o.x), z: wz(o.y), nx: n[0], nz: n[1] }; }
    ext = buildExterior({ T, M, low, hx: (b.x1 - b.x0) / 2 + 0.8, hz: (b.y1 - b.y0) / 2 + 0.8, clear: 3, entry: entryW, camDir: { x: 0.62, z: 0.86 }, maxH }); scene.add(ext.group); ['grass', 'terrainRock'].forEach(k => REAL[k] && ext.setGround(k, REAL[k]));
    prog(1, 1); await frame();
    await modelsP;
    // muros, aberturas, suelos y muebles
    const { walls, opG, floors } = construct();
    // Montaje directo en su posición final (sin animación): la vista se muestra cuando todo está listo.
    walls.forEach(w => { if (w.rail) w.m.visible = true; else w.m.scale.y = 1; }); prog(2, 1); await frame();
    opG.forEach(g => g.scale.set(1, 1, 1)); prog(3, 1);
    floors.forEach(f => f.scale.set(1, 1, 1)); prog(4, 1); await frame();
    prog(5, 1);
    items.forEach(it => { it.g.position.y = it.y; it.g.visible = furnOn || it.hang; }); prog(6, 1); await frame();
    renderer.compile(scene, camera); prog(7, 1); await frame();
    // vegetación y rocas reales: se cargan después, sin bloquear la vista
    if (ext.upgrade) ext.upgrade({ load: loadId, meta: metaOf }).then(() => { envDirty = true; cb.onExterior && cb.onExterior(true); }).catch(e => console.warn('exterior', e));
    return { upper: !!BASE1, rooms: rooms.filter(R => R.tipo !== 'escalera').map(R => ({ id: R.id, nombre: R.nombre + (lvOf(R) ? ' (arriba)' : ''), tipo: R.tipo, area: Math.round(R.w * R.d * 10) / 10, dbl: R.dbl })), H: plan.H, doors: doors.length };
  }

  async function buildGlb(url) {
    prog(0, 0.3, 'Leyendo el modelo');
    scene.add(sky); scene.background = null; applyTime(); regenEnv();
    const gl = await new Promise((res, rej) => new GLTFLoader().load(url, res, e => e.total && prog(5, e.loaded / e.total, `Modelo 3D · ${Math.round(e.loaded / e.total * 100)} %`), rej));
    const o = gl.scene, box = new THREE.Box3().setFromObject(o), c = box.getCenter(new THREE.Vector3()), s = box.getSize(new THREE.Vector3());
    o.position.sub(new THREE.Vector3(c.x, box.min.y, c.z)); o.traverse(m => { if (m.isMesh) { m.castShadow = m.receiveShadow = true; } }); scene.add(o);
    size = Math.max(s.x, s.z, 4); center.set(0, s.y * 0.3, 0);
    const sc = sun.shadow.camera, ex = size / 2 + 4; sc.left = -ex; sc.right = ex; sc.top = ex; sc.bottom = -ex; sc.far = size * 3 + 60; sc.updateProjectionMatrix(); scene.add(sun, sun.target, hemi);
    ext = buildExterior({ T, M, low, hx: s.x / 2 + 0.5, hz: s.z / 2 + 0.5, entry: null, camDir: { x: 0.6, z: 0.8 }, maxH: s.y }); scene.add(ext.group); fixtures = ext.fixtures.slice(); assignLights();
    const D = size * 1.2 + 4; camera.position.set(D * 0.6, D * 0.6, D * 0.8); controls.target.copy(center); controls.maxDistance = Math.max(D * 3, 120); controls.update();
    renderer.compile(scene, camera); prog(7, 1); await frame();
    return { rooms: [], H: null, doors: 0 };
  }

  // — recorrido guiado —
  function tourPath() {
    const pts = [], seen = new Set(), wp = (x, z, extra) => pts.push(Object.assign({ p: new THREE.Vector3(wx(x), EYE, wz(z)) }, extra || {}));
    const E = an.entry;
    const visit = (R, v) => { seen.add(R.id); an.adj.get(R.id).forEach(({ to, o }) => { if (seen.has(to.id)) return; const nR = into(o, R), nT = into(o, to), ctr = [to.x + to.w / 2, to.y + to.d / 2], pin = [o.x + nT[0] * 0.6, o.y + nT[1] * 0.6], v2 = [pin[0] + (ctr[0] - pin[0]) * 0.35, pin[1] + (ctr[1] - pin[1]) * 0.35]; wp(o.x + nR[0] * 0.6, o.y + nR[1] * 0.6); wp(pin[0], pin[1]); wp(v2[0], v2[1], { room: to }); visit(to, v2); wp(pin[0], pin[1]); wp(o.x + nR[0] * 0.6, o.y + nR[1] * 0.6); wp(v[0], v[1]); }); };
    if (E) { const R = E.room, n = into(E, R), ctr = [R.x + R.w / 2, R.y + R.d / 2]; wp(E.x - n[0] * 6, E.y - n[1] * 6); wp(E.x - n[0] * 0.7, E.y - n[1] * 0.7); wp(E.x + n[0] * 0.6, E.y + n[1] * 0.6); const v = [E.x + n[0] * 0.6 + (ctr[0] - E.x - n[0] * 0.6) * 0.35, E.y + n[1] * 0.6 + (ctr[1] - E.y - n[1] * 0.6) * 0.35]; wp(v[0], v[1], { room: R }); visit(R, v); }
    else { const R = rooms[0]; wp(R.x + R.w / 2, R.y + R.d / 2, { room: R }); visit(R, [R.x + R.w / 2, R.y + R.d / 2]); }
    while (pts.length > 2 && !pts[pts.length - 1].room && pts[pts.length - 2] && !pts[pts.length - 2].room) pts.pop();
    return pts;
  }
  function stepTour(dt) {
    const T3 = tour, pts = T3.pts;
    doors.forEach(d => { if (!d.open && Math.hypot(d.wx - P.pos.x, d.wz - P.pos.z) < 2.6) toggleDoor(d, true); });
    if (T3.pause > 0) {
      const R = pts[T3.i].room, dur = 3.4, k = 1 - T3.pause / dur; T3.pause -= dt;
      const ctr = new THREE.Vector3(wx(R.x + R.w / 2), 0, wz(R.y + R.d / 2)), base = Math.atan2(-(ctr.x - P.pos.x), -(ctr.z - P.pos.z));
      P.yaw += angDiff(P.yaw, base + Math.sin(k * PI * 2) * 0.55) * Math.min(1, dt * 3);
      const up = R.dbl ? Math.sin(k * PI) : 0; P.pos.y = EYE + up * (R.h / 2 - 0.8); P.pitch += ((R.dbl ? -0.3 * up : -0.05) - P.pitch) * Math.min(1, dt * 3);
      applyPlayer(); if (T3.pause <= 0) T3.i++;
      return;
    }
    if (T3.i >= pts.length - 1) { tour = null; cb.onTour && cb.onTour(false); syncPlayer(); return; }
    const a = P.pos, b = pts[T3.i + 1].p, d = new THREE.Vector3(b.x - a.x, 0, b.z - a.z), L = d.length(), sp = (T3.i === 0 ? 2.2 : 1.35) * dt;
    if (L <= sp) { a.x = b.x; a.z = b.z; T3.i++; if (pts[T3.i].room) { T3.pause = 3.4; cb.onRoom && cb.onRoom({ id: pts[T3.i].room.id, nombre: pts[T3.i].room.nombre, area: pts[T3.i].room.w * pts[T3.i].room.d, dbl: pts[T3.i].room.dbl }); } }
    else { d.multiplyScalar(sp / L); a.add(d); }
    a.y += (EYE + groundAt(a.x, a.z) - a.y) * Math.min(1, dt * 4);
    if (L > 0.05) P.yaw += angDiff(P.yaw, Math.atan2(-(b.x - a.x), -(b.z - a.z))) * Math.min(1, dt * 3.2);
    P.pitch += (-0.04 - P.pitch) * Math.min(1, dt * 3);
    applyPlayer();
  }

  let hT = null;
  const api = {
    get mode() { return mode; },
    setMode(m) {
      if (m === mode && !tour) return; if (tour) { tour = null; cb.onTour && cb.onTour(false); }
      const prev = mode; mode = m; if (m !== 'orbit' && BASE1 && !upperOn) api.setUpper(true); ceilings.forEach(c => { c.visible = m !== 'orbit' || roofOn; }); controls.enabled = m === 'orbit'; keys.clear();
      if (m === 'orbit') { const D = size * 0.9 + 5; tweenTo(new THREE.Vector3(D * 0.62, D * 0.72, D * 0.86), center, 1300); }
      else if (prev === 'orbit') { const R = (an && (an.entry ? an.entry.room : rooms.find(r => r.tipo !== 'terraza'))) || null; if (R) { const v = viewOf(R); tweenTo(v.pos, v.look, 1600); } else tweenTo(new THREE.Vector3(0, EYE, size * 0.8), new THREE.Vector3(0, EYE, 0), 1400); }
      cb.onMode && cb.onMode(m);
    },
    goRoom(id, instant) {
      const R = rooms.find(r => r.id === id); if (!R) return; if (tour) { tour = null; cb.onTour && cb.onTour(false); }
      if (mode === 'orbit') { if (BASE1) api.setUpper(!!lvOf(R)); const t = new THREE.Vector3(wx(R.x + R.w / 2), R.h * 0.25 + lvOf(R) * BASE1, wz(R.y + R.d / 2)), dir = camera.position.clone().sub(controls.target).setY(0).normalize(), D = Math.max(R.w, R.d) * 1.3 + 4; tweenTo(t.clone().add(dir.multiplyScalar(D)).setY(D * 0.95), t, 1100); }
      else { const v = viewOf(R); if (instant) { tw = null; camera.position.copy(v.pos); camera.lookAt(v.look); syncPlayer(); } else tweenTo(v.pos, v.look, 1200); }
    },
    startTour() {
      if (!an) return; const pts = tourPath(); if (pts.length < 2) return;
      ceilings.forEach(c => { c.visible = true; }); controls.enabled = false; mode = 'walk'; cb.onMode && cb.onMode('walk');
      tweenTo(pts[0].p, pts[1].p, 1500, () => { tour = { pts, i: 0, pause: 0 }; }); cb.onTour && cb.onTour(true);
    },
    stopTour() { if (tour || (tw && mode !== 'orbit')) { tour = null; tw = null; syncPlayer(); cb.onTour && cb.onTour(false); } },
    setLift(v) { lift = v; },
    // hora del día (0–24): mueve el sol, el cielo y enciende las luces al anochecer
    setTime(h) { hour = ((+h % 24) + 24) % 24; applyTime(); },
    get time() { return hour; },
    // luces interiores: 'auto' (según la hora), 'on' u 'off'
    setLights(m) { lightsMode = m; applyTime(); },
    // intensidad de las luces interiores: 0 (apagadas) a 2 (doble)
    setLightLevel(k) { lightK = clamp(+k || 0, 0, 2); lightsMode = lightK > 0 ? 'on' : 'off'; applyTime(); },
    // altura libre del techo en metros (2,20–4,50): reconstruye muros, techos y luminarias en vivo
    setHeight(h) {
      if (!plan) return; const Hh = r2(clamp(+h, 2.2, 4.5)); if (Hh === plan.H) return;
      setHeights(Hh); clearTimeout(hT);
      hT = setTimeout(() => { construct(); items.forEach(it => { it.g.visible = furnOn || it.hang; }); cb.onHeight && cb.onHeight(Hh); }, 60);
    },
    get height() { return plan ? plan.H : null; },
    // puertas: abre/cierra todas (true/false) o devuelve el resumen
    setDoors(open) { doors.forEach(d => { d.open = !!open; doorState.set(d.key, d.open); }); cb.onDoors && cb.onDoors(doorSummary()); },
    setFurnitureDoors(open) { fdoors.forEach(d => { d.open = !!open; }); },
    toggleNearestDoor() { const d = nearestDoor(3); if (d) toggleDoor(d); return !!d; },
    get doors() { return doorSummary(); },
    // muebles visibles u ocultos (las lámparas de techo se mantienen)
    // planta alta visible u oculta (para ver la baja desde arriba)
    // techo visible también en la vista de maqueta
    // color de la pintura de las paredes interiores (los baños mantienen el azulejo)
    setWallColor(hex) { wallColor = hex || null; M.paint.color.set(wallColor || (REAL.paint ? 0xebe7e0 : 0xffffff)); },
    setRoof(on) { roofOn = !!on; if (mode === 'orbit' && !tour) ceilings.forEach(c => { c.visible = roofOn; }); },
    setUpper(on) { upperOn = !!on; upG.forEach(g => { g.visible = upperOn; }); cb.onUpper && cb.onUpper(upperOn); },
    get upper() { return BASE1 ? upperOn : null; },
    setFurniture(on) { furnOn = !!on; items.forEach(it => { it.g.visible = furnOn || it.hang; }); },
    get furniture() { return furnOn; },
    // fachada: 'revoque' | 'ladrillo' | 'piedra'
    setFacade(k) { if (!facadeKeys[k]) return; facade = k; refreshFacade(); },
    photo() { draw(); return cv.toDataURL('image/jpeg', 0.92); },
    get three() { return { THREE, camera, controls, scene, renderer, doors, fdoors, fixtures, pool, items, solids, BASE1, STAIRS }; },
    dispose() { dead = true; renderer.setAnimationLoop(null); ro.disconnect(); clearTimeout(hT); removeEventListener('keydown', onKey); removeEventListener('keyup', onKey); removeEventListener('blur', onBlur); if (mm) mm.removeEventListener('click', onMM); controls.dispose(); if (envRT) envRT.dispose(); pmrem.dispose(); if (composer) composer.dispose(); renderer.dispose(); try { renderer.forceContextLoss(); } catch (e) {} el.innerHTML = ''; }
  };
  const info = input && input.glb ? await buildGlb(input.glb) : await buildPlan(input);
  cb.onReady && cb.onReady(info);
  return api;
}

import * as THREE from "three";
import type { Body, Car } from "../data/cars";

interface Spec {
  L: number;
  W: number;
  roofY: number;
  hoodY: number;
  tailY: number;
  clearance: number;
  wheelR: number;
  wsBase: number;
  roofF: number;
  roofB: number;
  rearB: number;
  fastback: boolean;
  grille: "default" | "slats" | "kidney" | "spindle" | "closed" | "bar";
  roundLamps: boolean;
  rails: boolean;
  spare: boolean;
  twoTone: string | null;
  spoiler: boolean;
  roofColor: string | null;
}

const BASE: Record<Body, Spec> = {
  // Windshield is longer and shallower than the rear glass, so the front reads as the front.
  sedan: { L: 4.6, W: 1.82, roofY: 1.42, hoodY: 0.9, tailY: 0.95, clearance: 0.15, wheelR: 0.34, wsBase: 1.05, roofF: 0.35, roofB: -0.85, rearB: -1.45, fastback: false, grille: "default", roundLamps: false, rails: false, spare: false, twoTone: null, spoiler: false, roofColor: null },
  hatch: { L: 4.2, W: 1.8, roofY: 1.45, hoodY: 0.9, tailY: 0.95, clearance: 0.15, wheelR: 0.34, wsBase: 0.95, roofF: 0.3, roofB: -1.0, rearB: -1.95, fastback: false, grille: "default", roundLamps: false, rails: false, spare: false, twoTone: null, spoiler: false, roofColor: null },
  suv: { L: 4.7, W: 1.92, roofY: 1.72, hoodY: 1.06, tailY: 1.2, clearance: 0.24, wheelR: 0.4, wsBase: 0.95, roofF: 0.4, roofB: -1.5, rearB: -2.2, fastback: false, grille: "default", roundLamps: false, rails: false, spare: false, twoTone: null, spoiler: false, roofColor: null },
  minivan: { L: 5.1, W: 1.96, roofY: 1.85, hoodY: 1.06, tailY: 1.3, clearance: 0.17, wheelR: 0.37, wsBase: 1.5, roofF: 0.9, roofB: -2.1, rearB: -2.45, fastback: false, grille: "default", roundLamps: false, rails: false, spare: false, twoTone: null, spoiler: false, roofColor: null },
  sport: { L: 4.5, W: 1.9, roofY: 1.22, hoodY: 0.76, tailY: 0.84, clearance: 0.11, wheelR: 0.35, wsBase: 0.75, roofF: 0.1, roofB: -0.8, rearB: -1.7, fastback: false, grille: "default", roundLamps: false, rails: false, spare: false, twoTone: null, spoiler: false, roofColor: null },
  cabrio: { L: 4.6, W: 1.86, roofY: 1.1, hoodY: 0.82, tailY: 0.9, clearance: 0.12, wheelR: 0.35, wsBase: 0.7, roofF: 0.1, roofB: -0.9, rearB: -1.5, fastback: false, grille: "default", roundLamps: false, rails: false, spare: false, twoTone: null, spoiler: false, roofColor: null },
  wagon: { L: 4.7, W: 1.86, roofY: 1.47, hoodY: 0.9, tailY: 1.02, clearance: 0.15, wheelR: 0.35, wsBase: 1.0, roofF: 0.35, roofB: -1.6, rearB: -2.2, fastback: false, grille: "default", roundLamps: false, rails: false, spare: false, twoTone: null, spoiler: false, roofColor: null },
};

const SILVER = "#b9bcbf";
const CHAMPAGNE = "#c9a878";

// Per-model overrides: proportions and brand cues so listings are distinguishable.
const SPECS: Record<string, Partial<Spec>> = {
  // economy sedans: compact, upright trunks
  "rio-2022": { L: 4.4, roofY: 1.44 },
  "rio-2023": { L: 4.4, roofY: 1.44 },
  "solaris-2022": { L: 4.4, roofY: 1.45, tailY: 0.97 },
  "solaris-2023": { L: 4.4, roofY: 1.45, tailY: 0.97 },
  "granta-2023": { L: 4.26, roofY: 1.46, tailY: 1.0, hoodY: 0.92 },
  "granta-2024": { L: 4.26, roofY: 1.46, tailY: 1.0, hoodY: 0.92 },
  "vesta-2023": { L: 4.41, roofY: 1.47 },
  "vesta-2024": { L: 4.41, roofY: 1.47 },
  "logan-2022": { L: 4.35, roofY: 1.5, tailY: 1.02, clearance: 0.18 },
  "polo-2022": { L: 4.48, roofY: 1.44 },
  // hatchbacks
  "i20-2022": { L: 4.04 },
  "rio-x-2022": { L: 4.24, clearance: 0.19, wheelR: 0.36 },
  "sandero-2022": { L: 4.09, clearance: 0.19, wheelR: 0.36 },
  "swift-2023": { L: 3.86, roofY: 1.5, W: 1.74 },
  "polo-h-2022": { L: 4.07 },
  "i30-2022": { L: 4.34 },
  "ceed-2022": { L: 4.31 },
  "golf-2022": { L: 4.28, roofY: 1.46 },
  "focus-2021": { L: 4.38 },
  "mini-2023": { L: 3.88, W: 1.73, roofY: 1.42, wheelR: 0.31, roundLamps: true, roofColor: "#e8e6e1", grille: "slats" },
  // comfort
  "cerato-2022": { L: 4.64 },
  "elantra-2023": { L: 4.68, roofY: 1.41 },
  "octavia-2022": { L: 4.69, fastback: true, rearB: -2.2 },
  "corolla-2022": { L: 4.63 },
  "k5-2023": { L: 4.9, roofY: 1.4, fastback: true, rearB: -2.3 },
  "sonata-2022": { L: 4.9, roofY: 1.41, fastback: true, rearB: -2.3 },
  "camry-2022": { L: 4.88, roofY: 1.44, grille: "spindle" },
  "camry-2024": { L: 4.92, roofY: 1.43, grille: "spindle" },
  "mazda6-2022": { L: 4.87, roofY: 1.43, hoodY: 0.86 },
  "changan-uni-v-2023": { L: 4.68, fastback: true, rearB: -2.2, spoiler: true },
  // business
  "genesis-g70-2022": { L: 4.69, roofY: 1.4 },
  "genesis-g80-2023": { L: 5.0, roofY: 1.42, grille: "slats" },
  "bmw-520-2022": { L: 4.96, grille: "kidney" },
  "bmw-530-2023": { L: 5.06, grille: "kidney" },
  "mb-e200-2022": { L: 4.94, grille: "slats" },
  "mb-e300-2023": { L: 4.95, grille: "slats" },
  "audi-a6-2022": { L: 4.94, grille: "spindle" },
  "audi-a6-2023": { L: 4.94, grille: "spindle" },
  "lexus-es-2022": { L: 4.98, grille: "spindle" },
  "volvo-s90-2022": { L: 5.09, roofY: 1.45, tailY: 1.0 },
  // suv
  "creta-2023": { L: 4.3, roofY: 1.63, W: 1.8, wheelR: 0.36 },
  "creta-2024": { L: 4.32, roofY: 1.64, W: 1.8, wheelR: 0.36 },
  "duster-2022": { L: 4.34, roofY: 1.65, clearance: 0.28, wheelR: 0.41, rails: true },
  "rav4-2022": { L: 4.6, rails: true },
  "rav4-2024": { L: 4.6, rails: true },
  "sportage-2023": { L: 4.52, roofY: 1.66 },
  "tucson-2023": { L: 4.63, roofY: 1.67 },
  "xtrail-2022": { L: 4.68, rails: true },
  "prado-2022": { L: 4.83, roofY: 1.85, hoodY: 1.15, tailY: 1.4, clearance: 0.3, wheelR: 0.44, rails: true, spare: true, rearB: -2.35, roofB: -1.7 },
  "lc300-2023": { L: 4.98, roofY: 1.9, hoodY: 1.18, tailY: 1.42, clearance: 0.3, wheelR: 0.45, rails: true, grille: "slats", rearB: -2.4, roofB: -1.75 },
  // minivans
  "carnival-2022": { L: 5.15 },
  "carnival-2024": { L: 5.16, roofY: 1.8 },
  "staria-2023": { L: 5.25, roofY: 1.99, hoodY: 1.0, wsBase: 1.75, roofF: 1.0, W: 2.0 },
  "alphard-2022": { L: 4.95, roofY: 1.9, hoodY: 1.1, wsBase: 1.35, grille: "slats" },
  "alphard-2024": { L: 5.0, roofY: 1.92, hoodY: 1.12, wsBase: 1.35, grille: "slats" },
  "sienna-2022": { L: 5.18, roofY: 1.78 },
  "odyssey-2022": { L: 4.86, roofY: 1.7, W: 1.86 },
  "serena-2022": { L: 4.69, roofY: 1.87, W: 1.74, wsBase: 1.4 },
  "vclass-2022": { L: 5.14, roofY: 1.92, hoodY: 1.12, grille: "slats", rearB: -2.5, roofB: -2.3 },
  "traveller-2023": { L: 4.96, roofY: 1.9, rearB: -2.4, roofB: -2.2 },
  // sport
  "mustang-2022": { L: 4.79, wsBase: 0.55, roofF: -0.05, roofB: -0.9, fastback: true, rearB: -2.25, spoiler: true },
  "camaro-2021": { L: 4.78, roofY: 1.3, wsBase: 0.5, roofF: -0.1, roofB: -0.95, hoodY: 0.8 },
  "911-2022": { L: 4.52, roofY: 1.3, wsBase: 0.6, roofF: 0.0, roofB: -0.7, fastback: true, rearB: -2.2, roundLamps: true, grille: "closed" },
  "supra-2022": { L: 4.38, roofY: 1.23, wsBase: 0.5, roofF: -0.05, roofB: -0.75, fastback: true, rearB: -2.05, spoiler: true },
  "m4-2023": { L: 4.8, roofY: 1.32, grille: "kidney", spoiler: true },
  // cabriolets
  "mustang-cab-2022": { L: 4.79, wsBase: 0.5, rearB: -1.7, spoiler: false },
  "718-2022": { L: 4.38, W: 1.8, wsBase: 0.45, rearB: -1.35, roundLamps: true, hoodY: 0.76, tailY: 0.84 },
  "z4-2022": { L: 4.33, wsBase: 0.35, rearB: -1.4, grille: "kidney", hoodY: 0.78 },
  "cclass-cab-2022": { L: 4.69, grille: "slats" },
  "430i-cab-2022": { L: 4.77, grille: "kidney" },
  // luxury
  "sclass-2022": { L: 5.18, roofY: 1.47, grille: "slats" },
  "sclass-2024": { L: 5.29, roofY: 1.48, grille: "slats" },
  "maybach-2023": { L: 5.47, roofY: 1.5, grille: "slats", twoTone: CHAMPAGNE, rearB: -1.75, roofB: -1.0 },
  "maybach-s680-2024": { L: 5.47, roofY: 1.5, grille: "slats", twoTone: SILVER, rearB: -1.75, roofB: -1.0 },
  "maybach-gls600-2023": { L: 5.21, roofY: 1.9, hoodY: 1.18, tailY: 1.42, clearance: 0.28, wheelR: 0.45, grille: "slats", twoTone: CHAMPAGNE, rails: true, rearB: -2.5, roofB: -1.8 },
  "7series-2022": { L: 5.26, roofY: 1.48, grille: "kidney" },
  "7series-2024": { L: 5.39, roofY: 1.52, grille: "kidney" },
  "a8-2022": { L: 5.32, roofY: 1.48, grille: "spindle" },
  "panamera-2023": { L: 5.05, roofY: 1.42, fastback: true, rearB: -2.4, grille: "closed", spoiler: true },
  "rr-ghost-2022": { L: 5.55, roofY: 1.6, hoodY: 1.06, tailY: 1.12, wsBase: 1.15, roofF: 0.4, roofB: -1.2, rearB: -1.9, grille: "slats", wheelR: 0.38 },
  // electric
  "model3-2023": { L: 4.72, roofY: 1.44, grille: "closed", fastback: true, rearB: -2.2 },
  "modely-2023": { L: 4.75, roofY: 1.62, grille: "closed", fastback: true, rearB: -2.25, roofB: -1.3 },
  "zeekr001-2024": { L: 4.97, roofY: 1.52, grille: "closed", fastback: true, rearB: -2.35 },
  "zeekr007-2024": { L: 4.87, roofY: 1.44, grille: "closed", fastback: true, rearB: -2.3 },
  "li-l7-2024": { L: 5.05, roofY: 1.78, grille: "bar", rails: true },
  "li-l9-2024": { L: 5.22, roofY: 1.82, hoodY: 1.1, grille: "bar", rails: true, rearB: -2.5, roofB: -1.8 },
  "byd-han-2023": { L: 4.98, roofY: 1.44, grille: "closed", fastback: true, rearB: -2.35 },
  "byd-dolphin-2024": { L: 4.13, roofY: 1.55, grille: "closed" },
  "leaf-2022": { L: 4.49, roofY: 1.54, grille: "closed" },
  "ioniq5-2023": { L: 4.64, roofY: 1.6, wheelR: 0.38, grille: "closed", rearB: -2.05, roofB: -1.55 },
};

export function buildCar(c: Car): THREE.Group {
  const p: Spec = { ...BASE[c.body], ...SPECS[c.id] };
  const g = new THREE.Group();
  const half = p.L / 2;
  const y0 = p.clearance + 0.1;
  const axleF = half - 0.85;
  const axleR = -half + 0.8;
  const archR = p.wheelR + 0.09;
  const open = c.body === "cabrio";

  const paint = new THREE.MeshStandardMaterial({ color: c.color, metalness: 0.5, roughness: 0.4 });
  const paint2 = new THREE.MeshStandardMaterial({ color: p.twoTone ?? p.roofColor ?? c.color, metalness: 0.5, roughness: 0.4 });
  const glass = new THREE.MeshStandardMaterial({ color: 0x2a323a, metalness: 0.85, roughness: 0.18 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x141414, roughness: 0.9 });
  const chrome = new THREE.MeshStandardMaterial({ color: 0xcfcfcf, metalness: 0.9, roughness: 0.3 });
  const lampF = new THREE.MeshStandardMaterial({ color: 0xfff2cc, emissive: 0xffe9b0, emissiveIntensity: 0.6 });
  const lampR = new THREE.MeshStandardMaterial({ color: 0x9c1f1f, emissive: 0x7a1414, emissiveIntensity: 0.5 });

  // Side profile with wheel-arch cutouts. Front is +X.
  const s = new THREE.Shape();
  s.moveTo(-half + 0.12, y0);
  s.lineTo(-half, p.tailY - 0.2);
  s.lineTo(-half + 0.04, p.tailY);
  if (open) {
    // beltline only: rear deck -> cowl -> hood
    s.lineTo(p.rearB, p.hoodY + 0.14);
    s.lineTo(p.wsBase, p.hoodY + 0.08);
  } else {
    // body stops at the beltline; the glass greenhouse sits on top
    s.lineTo(p.rearB, p.tailY + 0.02);
    s.lineTo(p.wsBase, p.hoodY + 0.05);
  }
  s.lineTo(half - 0.15, p.hoodY);
  s.lineTo(half, p.hoodY - 0.16);
  s.lineTo(half - 0.02, y0 + 0.08);
  s.lineTo(half - 0.14, y0);
  s.lineTo(axleF + archR, y0);
  s.lineTo(axleF + archR, p.wheelR);
  s.absarc(axleF, p.wheelR, archR, 0, Math.PI, false);
  s.lineTo(axleF - archR, y0);
  s.lineTo(axleR + archR, y0);
  s.lineTo(axleR + archR, p.wheelR);
  s.absarc(axleR, p.wheelR, archR, 0, Math.PI, false);
  s.lineTo(axleR - archR, y0);
  s.closePath();

  const bodyDepth = p.W - 0.2;
  const bodyGeo = new THREE.ExtrudeGeometry(s, {
    depth: bodyDepth,
    bevelEnabled: true,
    bevelThickness: 0.1,
    bevelSize: 0.08,
    bevelSegments: 2,
    steps: 1,
    curveSegments: 10,
  });
  bodyGeo.translate(0, 0, -bodyDepth / 2);
  g.add(new THREE.Mesh(bodyGeo, paint));

  const cabinDepth = p.W - 0.34;
  if (!open) {
    // Glass greenhouse
    const cs = new THREE.Shape();
    cs.moveTo(p.rearB + 0.08, p.tailY + 0.03);
    if (p.fastback) {
      cs.quadraticCurveTo((p.roofB + p.rearB) / 2, p.roofY - 0.28, p.roofB + 0.08, p.roofY - 0.09);
    } else {
      cs.lineTo(p.roofB + 0.08, p.roofY - 0.09);
    }
    cs.quadraticCurveTo((p.roofF + p.roofB) / 2, p.roofY - 0.03, p.roofF - 0.06, p.roofY - 0.11);
    cs.lineTo(p.wsBase - 0.08, p.hoodY + 0.07);
    cs.closePath();
    const cabinGeo = new THREE.ExtrudeGeometry(cs, {
      depth: cabinDepth,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.05,
      bevelSegments: 2,
      steps: 1,
      curveSegments: 8,
    });
    cabinGeo.translate(0, 0, -cabinDepth / 2);
    g.add(new THREE.Mesh(cabinGeo, glass));

    // Roof panel, tilted with the roofline; second tone for Maybach / MINI.
    const roofFrontY = p.roofY - 0.07;
    const roofBackY = p.roofY - 0.05;
    const roofLen = Math.hypot(p.roofF - p.roofB, roofFrontY - roofBackY) + 0.06;
    const roof = new THREE.Mesh(new THREE.BoxGeometry(roofLen, 0.05, cabinDepth + 0.07), p.twoTone || p.roofColor ? paint2 : paint);
    roof.position.set((p.roofF + p.roofB) / 2, (roofFrontY + roofBackY) / 2 + 0.06, 0);
    roof.rotation.z = Math.atan2(roofFrontY - roofBackY, p.roofF - p.roofB);
    g.add(roof);

    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.07, p.roofY - p.hoodY - 0.1, cabinDepth + 0.08), p.twoTone ? paint2 : paint);
    pillar.position.set((p.roofF + p.roofB) / 2 - 0.15, (p.roofY + p.hoodY) / 2 - 0.03, 0);
    g.add(pillar);
  } else {
    // Open cockpit: dark tub, two seat rows, raked windshield.
    const tubLen = p.rearB - p.wsBase;
    const tub = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(tubLen) - 0.15, 0.1, cabinDepth - 0.1), dark);
    tub.position.set((p.wsBase + p.rearB) / 2, p.hoodY + 0.08, 0);
    g.add(tub);
    const seatGeo = new THREE.BoxGeometry(0.34, 0.22, 0.4);
    for (const z of [0.34, -0.34]) {
      const seat = new THREE.Mesh(seatGeo, dark);
      seat.position.set(p.wsBase - 0.55, p.hoodY + 0.18, z);
      g.add(seat);
    }
    if (p.W > 1.84) {
      for (const z of [0.34, -0.34]) {
        const seat = new THREE.Mesh(seatGeo, dark);
        seat.position.set(p.wsBase - 1.15, p.hoodY + 0.16, z);
        g.add(seat);
      }
    }
    const wsH = 0.38;
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.05, wsH, cabinDepth + 0.04), chrome);
    frame.position.set(p.wsBase - 0.12, p.hoodY + 0.08 + wsH / 2, 0);
    frame.rotation.z = 0.5;
    g.add(frame);
    const pane = new THREE.Mesh(new THREE.BoxGeometry(0.02, wsH - 0.05, cabinDepth - 0.06), glass);
    pane.position.copy(frame.position);
    pane.rotation.z = 0.5;
    g.add(pane);
  }

  // Wheels
  const tireGeo = new THREE.CylinderGeometry(p.wheelR, p.wheelR, 0.24, 20);
  tireGeo.rotateX(Math.PI / 2);
  const hubGeo = new THREE.CylinderGeometry(p.wheelR * 0.52, p.wheelR * 0.52, 0.25, 10);
  hubGeo.rotateX(Math.PI / 2);
  for (const x of [axleF, axleR]) {
    for (const z of [p.W / 2 - 0.09, -p.W / 2 + 0.09]) {
      const tire = new THREE.Mesh(tireGeo, dark);
      tire.position.set(x, p.wheelR, z);
      g.add(tire);
      const hub = new THREE.Mesh(hubGeo, chrome);
      hub.position.set(x, p.wheelR, z);
      g.add(hub);
    }
  }

  // Head- and taillights: round for Porsche / MINI, slits otherwise.
  for (const z of [p.W / 2 - 0.4, -p.W / 2 + 0.4]) {
    if (p.roundLamps) {
      const geo = new THREE.CylinderGeometry(0.08, 0.08, 0.06, 12);
      geo.rotateZ(Math.PI / 2);
      const hl = new THREE.Mesh(geo, lampF);
      hl.position.set(half - 0.02, p.hoodY - 0.06, z);
      g.add(hl);
    } else {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.09, 0.32), lampF);
      hl.position.set(half - 0.03, p.hoodY - 0.1, z);
      g.add(hl);
    }
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.09, 0.32), lampR);
    tl.position.set(-half + 0.02, p.tailY - 0.1, z);
    g.add(tl);
  }

  // Grille by brand family
  const gy = p.hoodY - 0.26;
  if (p.grille === "slats") {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.24, p.W * 0.3), chrome);
    frame.position.set(half - 0.01, gy + 0.04, 0);
    g.add(frame);
    const inner = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.19, p.W * 0.26), dark);
    inner.position.set(half - 0.01, gy + 0.04, 0);
    g.add(inner);
  } else if (p.grille === "kidney") {
    for (const z of [0.15, -0.15]) {
      const k = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.17, 0.2), dark);
      k.position.set(half - 0.01, gy + 0.03, z);
      g.add(k);
    }
  } else if (p.grille === "spindle") {
    const sp = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.26, p.W * 0.42), dark);
    sp.position.set(half - 0.01, gy, 0);
    g.add(sp);
  } else if (p.grille === "bar") {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.04, p.W - 0.5), lampF);
    bar.position.set(half - 0.01, p.hoodY - 0.06, 0);
    g.add(bar);
  } else if (p.grille === "default") {
    const gr = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.14, p.W * 0.46), dark);
    gr.position.set(half - 0.01, gy, 0);
    g.add(gr);
  }

  // Bumpers
  const bumperGeo = new THREE.BoxGeometry(0.09, 0.1, p.W - 0.24);
  const bf = new THREE.Mesh(bumperGeo, dark);
  bf.position.set(half - 0.03, y0 + 0.06, 0);
  g.add(bf);
  const br = new THREE.Mesh(bumperGeo, dark);
  br.position.set(-half + 0.04, y0 + 0.06, 0);
  g.add(br);

  // Mirrors
  const mirGeo = new THREE.BoxGeometry(0.09, 0.07, 0.14);
  for (const z of [p.W / 2 + 0.01, -p.W / 2 - 0.01]) {
    const m = new THREE.Mesh(mirGeo, paint);
    m.position.set(p.wsBase - 0.05, p.hoodY + 0.14, z);
    g.add(m);
  }

  // Roof rails for SUVs
  if (p.rails) {
    const railLen = (p.roofF - p.roofB) * 0.8;
    const railGeo = new THREE.BoxGeometry(railLen, 0.045, 0.05);
    for (const z of [cabinDepth / 2 - 0.06, -cabinDepth / 2 + 0.06]) {
      const rail = new THREE.Mesh(railGeo, dark);
      rail.position.set((p.roofF + p.roofB) / 2, p.roofY + 0.03, z);
      g.add(rail);
    }
  }

  // Rear-mounted spare (Prado)
  if (p.spare) {
    const spGeo = new THREE.CylinderGeometry(p.wheelR * 0.85, p.wheelR * 0.85, 0.18, 18);
    spGeo.rotateZ(Math.PI / 2);
    const sp = new THREE.Mesh(spGeo, dark);
    sp.position.set(-half - 0.1, p.wheelR + 0.45, 0);
    g.add(sp);
  }

  // Ducktail spoiler
  if (p.spoiler) {
    const sp = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.04, p.W * 0.72), paint);
    sp.position.set(-half + 0.18, p.tailY + 0.05, 0);
    sp.rotation.z = -0.15;
    g.add(sp);
  }

  // Two-tone beltline chrome strip (Maybach)
  if (p.twoTone) {
    const stripGeo = new THREE.BoxGeometry(p.L * 0.86, 0.025, 0.02);
    for (const z of [p.W / 2 - 0.04, -p.W / 2 + 0.04]) {
      const strip = new THREE.Mesh(stripGeo, chrome);
      strip.position.set(0, p.hoodY + 0.05, z);
      g.add(strip);
    }
  }

  return g;
}

export function disposeGroup(g: THREE.Group): void {
  g.traverse((o) => {
    if (o instanceof THREE.Mesh) {
      o.geometry.dispose();
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of mats) m.dispose();
    }
  });
}

export function addStudioLights(scene: THREE.Scene, THREE: typeof import("three"), renderer: THREE.WebGLRenderer, RoomEnvironment: new () => THREE.Scene): void {
  // Metals need an environment map, otherwise chrome and paint render black.
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
  scene.add(new THREE.HemisphereLight(0xfff1dc, 0x4a3b2c, 0.9));
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(4, 6, 5);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xffd9a0, 0.5);
  fill.position.set(-5, 3, -4);
  scene.add(fill);
}

export function groundDisc(): THREE.Mesh {
  const geo = new THREE.CircleGeometry(3.8, 48);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.MeshBasicMaterial({ color: 0x2a221a });
  const disc = new THREE.Mesh(geo, mat);
  disc.position.y = 0.001;
  return disc;
}
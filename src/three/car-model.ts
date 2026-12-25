import * as THREE from "three";
import type { Body } from "../data/cars";

interface Profile {
  length: number;
  width: number;
  clearance: number;
  wheelR: number;
  hoodY: number;
  roofY: number;
  roofFront: number;
  roofBack: number;
  tailY: number;
  cabinBack: number;
}

const PROFILES: Record<Body, Profile> = {
  sedan: { length: 4.6, width: 1.82, clearance: 0.15, wheelR: 0.34, hoodY: 0.88, roofY: 1.4, roofFront: 0.55, roofBack: -1.1, tailY: 0.94, cabinBack: -1.75 },
  hatch: { length: 4.2, width: 1.8, clearance: 0.15, wheelR: 0.34, hoodY: 0.88, roofY: 1.44, roofFront: 0.5, roofBack: -1.3, tailY: 1.02, cabinBack: -1.85 },
  suv: { length: 4.7, width: 1.92, clearance: 0.23, wheelR: 0.4, hoodY: 1.06, roofY: 1.7, roofFront: 0.45, roofBack: -1.6, tailY: 1.22, cabinBack: -2.05 },
  minivan: { length: 5.1, width: 1.96, clearance: 0.17, wheelR: 0.37, hoodY: 1.08, roofY: 1.82, roofFront: 0.95, roofBack: -2.15, tailY: 1.3, cabinBack: -2.35 },
  sport: { length: 4.5, width: 1.9, clearance: 0.11, wheelR: 0.35, hoodY: 0.74, roofY: 1.2, roofFront: 0.2, roofBack: -0.95, tailY: 0.82, cabinBack: -1.55 },
};

export function buildCar(body: Body, color: string): THREE.Group {
  const p = PROFILES[body];
  const g = new THREE.Group();
  const half = p.length / 2;
  const y0 = p.clearance + 0.1;
  const axleF = half - 0.85;
  const axleR = -half + 0.8;
  const archR = p.wheelR + 0.09;

  const paint = new THREE.MeshStandardMaterial({ color, metalness: 0.5, roughness: 0.4 });
  const glass = new THREE.MeshStandardMaterial({ color: 0x232a31, metalness: 0.85, roughness: 0.18 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.9 });
  const chrome = new THREE.MeshStandardMaterial({ color: 0xcfcfcf, metalness: 0.9, roughness: 0.3 });
  const lampF = new THREE.MeshStandardMaterial({ color: 0xfff2cc, emissive: 0xffe9b0, emissiveIntensity: 0.5 });
  const lampR = new THREE.MeshStandardMaterial({ color: 0x9c1f1f, emissive: 0x7a1414, emissiveIntensity: 0.45 });

  // Lower body: side profile with real wheel-arch cutouts along the bottom edge.
  const s = new THREE.Shape();
  s.moveTo(-half + 0.12, y0);
  s.lineTo(-half, p.tailY - 0.22);
  s.lineTo(-half + 0.05, p.tailY);
  s.lineTo(p.cabinBack, p.tailY + 0.02);
  s.lineTo(p.roofFront + 0.55, p.hoodY + 0.04);
  s.lineTo(half - 0.15, p.hoodY);
  s.lineTo(half, p.hoodY - 0.16);
  s.lineTo(half - 0.02, y0 + 0.08);
  s.lineTo(half - 0.14, y0);
  // bottom edge right to left with arches (counterclockwise over each wheel)
  s.lineTo(axleF + archR, y0);
  s.lineTo(axleF + archR, p.wheelR);
  s.absarc(axleF, p.wheelR, archR, 0, Math.PI, false);
  s.lineTo(axleF - archR, y0);
  s.lineTo(axleR + archR, y0);
  s.lineTo(axleR + archR, p.wheelR);
  s.absarc(axleR, p.wheelR, archR, 0, Math.PI, false);
  s.lineTo(axleR - archR, y0);
  s.closePath();

  const bodyDepth = p.width - 0.2;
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

  // Cabin: dark glass volume, narrower than the body.
  const c = new THREE.Shape();
  c.moveTo(p.cabinBack + 0.08, p.tailY + 0.02);
  c.lineTo(p.roofBack, p.roofY - 0.05);
  c.quadraticCurveTo((p.roofBack + p.roofFront) / 2, p.roofY + 0.02, p.roofFront, p.roofY - 0.07);
  c.lineTo(p.roofFront + 0.5, p.hoodY + 0.05);
  c.closePath();
  const cabinDepth = p.width - 0.34;
  const cabinGeo = new THREE.ExtrudeGeometry(c, {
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

  // Painted roof over the glass, tilted to match the roofline slope.
  const roofFrontY = p.roofY - 0.07;
  const roofBackY = p.roofY - 0.05;
  const roofLen = Math.hypot(p.roofFront - p.roofBack, roofFrontY - roofBackY) + 0.06;
  const roof = new THREE.Mesh(new THREE.BoxGeometry(roofLen, 0.05, cabinDepth + 0.07), paint);
  roof.position.set((p.roofFront + p.roofBack) / 2, (roofFrontY + roofBackY) / 2 + 0.06, 0);
  roof.rotation.z = Math.atan2(roofFrontY - roofBackY, p.roofFront - p.roofBack);
  g.add(roof);

  // B-pillars keep the glass from reading as one dark slab.
  const pillarGeo = new THREE.BoxGeometry(0.07, p.roofY - p.hoodY - 0.1, cabinDepth + 0.08);
  const pillar = new THREE.Mesh(pillarGeo, paint);
  pillar.position.set((p.roofFront + p.roofBack) / 2 - 0.15, (p.roofY + p.hoodY) / 2 - 0.03, 0);
  g.add(pillar);

  // Wheels: outer face slightly proud of the body side.
  const tireGeo = new THREE.CylinderGeometry(p.wheelR, p.wheelR, 0.24, 20);
  tireGeo.rotateX(Math.PI / 2);
  const hubGeo = new THREE.CylinderGeometry(p.wheelR * 0.52, p.wheelR * 0.52, 0.25, 10);
  hubGeo.rotateX(Math.PI / 2);
  for (const x of [axleF, axleR]) {
    for (const z of [p.width / 2 - 0.09, -p.width / 2 + 0.09]) {
      const tire = new THREE.Mesh(tireGeo, dark);
      tire.position.set(x, p.wheelR, z);
      g.add(tire);
      const hub = new THREE.Mesh(hubGeo, chrome);
      hub.position.set(x, p.wheelR, z);
      g.add(hub);
    }
  }

  // Lights
  const hlGeo = new THREE.BoxGeometry(0.07, 0.09, 0.32);
  for (const z of [p.width / 2 - 0.4, -p.width / 2 + 0.4]) {
    const hl = new THREE.Mesh(hlGeo, lampF);
    hl.position.set(half - 0.03, p.hoodY - 0.1, z);
    g.add(hl);
    const tl = new THREE.Mesh(hlGeo, lampR);
    tl.position.set(-half + 0.02, p.tailY - 0.1, z);
    g.add(tl);
  }

  // Grille and bumpers
  const grille = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.14, p.width * 0.46), dark);
  grille.position.set(half - 0.01, p.hoodY - 0.26, 0);
  g.add(grille);
  const bumperGeo = new THREE.BoxGeometry(0.09, 0.1, p.width - 0.24);
  const bf = new THREE.Mesh(bumperGeo, dark);
  bf.position.set(half - 0.03, y0 + 0.06, 0);
  g.add(bf);
  const br = new THREE.Mesh(bumperGeo, dark);
  br.position.set(-half + 0.04, y0 + 0.06, 0);
  g.add(br);

  // Mirrors
  const mirGeo = new THREE.BoxGeometry(0.09, 0.07, 0.14);
  for (const z of [p.width / 2 + 0.01, -p.width / 2 - 0.01]) {
    const m = new THREE.Mesh(mirGeo, paint);
    m.position.set(p.roofFront + 0.4, p.hoodY + 0.12, z);
    g.add(m);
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

export function addStudioLights(scene: THREE.Scene): void {
  scene.add(new THREE.HemisphereLight(0xfff6e8, 0x8a7a66, 1.1));
  const key = new THREE.DirectionalLight(0xffffff, 1.7);
  key.position.set(4, 6, 5);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xffe0b3, 0.5);
  fill.position.set(-5, 3, -4);
  scene.add(fill);
}

export function groundDisc(): THREE.Mesh {
  const geo = new THREE.CircleGeometry(3.6, 48);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.MeshBasicMaterial({ color: 0xf0e9df });
  const disc = new THREE.Mesh(geo, mat);
  disc.position.y = 0.001;
  return disc;
}
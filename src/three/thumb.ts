import type { Car } from "../data/cars";
import { buildCar, disposeGroup, addStudioLights, groundDisc } from "./car-model";

const cache = new Map<string, string>();
let renderer: import("three").WebGLRenderer | null = null;

function snapshotKey(c: Car): string {
  return `${c.body}:${c.color}`;
}

export async function renderCarThumb(c: Car): Promise<string> {
  const key = snapshotKey(c);
  const hit = cache.get(key);
  if (hit) return hit;

  const THREE = await import("three");
  if (!renderer) {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    renderer.setSize(560, 360);
    renderer.setPixelRatio(1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
  }
  const scene = new THREE.Scene();
  addStudioLights(scene);
  scene.add(groundDisc());
  const car = buildCar(c.body, c.color);
  scene.add(car);
  const cam = new THREE.PerspectiveCamera(30, 560 / 360, 0.1, 60);
  cam.position.set(5.6, 2.4, 5.8);
  cam.lookAt(0, 0.65, 0);
  renderer.render(scene, cam);
  const url = renderer.domElement.toDataURL("image/webp", 0.85);
  disposeGroup(car);
  scene.clear();
  cache.set(key, url);
  return url;
}
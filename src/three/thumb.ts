import type { Car } from "../data/cars";
import { createCarScene, studioScene, type CarScene } from "./scene";

const cache = new Map<string, string>();
let csPromise: Promise<CarScene> | null = null;

export async function renderCarThumb(c: Car): Promise<string> {
  const hit = cache.get(c.id);
  if (hit) return hit;

  csPromise ??= createCarScene(560, 360);
  const cs = await csPromise;
  const scene = studioScene(cs);
  const car = await cs.loadCar(c.asset);
  scene.add(car);
  const cam = new cs.THREE.PerspectiveCamera(30, 560 / 360, 0.1, 100);
  // Front three-quarter view: the GLBs face +Z.
  cam.position.set(6.2, 2.6, 6.2);
  cam.lookAt(0, 0.7, 0);
  cs.renderer.render(scene, cam);
  const url = cs.renderer.domElement.toDataURL("image/webp", 0.85);
  scene.remove(car);
  scene.clear();
  cache.set(c.id, url);
  return url;
}
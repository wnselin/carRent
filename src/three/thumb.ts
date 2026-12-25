import { CARS, type Car } from "../data/cars";
import { buildCar, disposeGroup, addStudioLights, groundDisc } from "./car-model";

const cache = new Map<string, string>();
let renderer: import("three").WebGLRenderer | null = null;

export async function renderCarThumb(c: Car): Promise<string> {
  const hit = cache.get(c.id);
  if (hit) return hit;

  const THREE = await import("three");
  const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
  if (!renderer) {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    renderer.setSize(560, 360);
    renderer.setPixelRatio(1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
  }
  const scene = new THREE.Scene();
  addStudioLights(scene, THREE, renderer, RoomEnvironment);
  scene.add(groundDisc());
  const car = buildCar(c);
  scene.add(car);
  const cam = new THREE.PerspectiveCamera(30, 560 / 360, 0.1, 60);
  // Camera in the front-right quadrant: headlights and grille face the viewer.
  cam.position.set(5.8, 2.4, 5.6);
  cam.lookAt(0, 0.65, 0);
  renderer.render(scene, cam);
  const url = renderer.domElement.toDataURL("image/webp", 0.85);
  disposeGroup(car);
  scene.clear();
  cache.set(c.id, url);
  return url;
}

export function findCar(id: string | undefined): Car | undefined {
  return CARS.find((c) => c.id === id);
}
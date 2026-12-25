// GLB loading shared across contexts; each caller gets its OWN renderer.
// A renderer must never be shared between the thumbnail snapshotter and the
// live viewer: the viewer's animation loop overwrites the drawing buffer
// between render() and toDataURL(), producing flipped/garbage snapshots.
import type { Car } from "../data/cars";

export interface CarScene {
  THREE: typeof import("three");
  renderer: import("three").WebGLRenderer;
  envTexture: import("three").Texture;
  loadCar: (asset: string) => Promise<import("three").Group>;
}

type ThreeModule = typeof import("three");

let shared: Promise<{
  THREE: ThreeModule;
  loadCar: (asset: string) => Promise<import("three").Group>;
}> | null = null;

function getShared() {
  shared ??= (async () => {
    const THREE = await import("three");
    const [{ GLTFLoader }, { DRACOLoader }] = await Promise.all([
      import("three/examples/jsm/loaders/GLTFLoader.js"),
      import("three/examples/jsm/loaders/DRACOLoader.js"),
    ]);
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath("draco/");
    const loader = new GLTFLoader();
    loader.setDRACOLoader(dracoLoader);

    const cache = new Map<string, import("three").Group>();
    async function loadCar(asset: string): Promise<import("three").Group> {
      const hit = cache.get(asset);
      if (hit) return hit;
      const gltf = await loader.loadAsync(`models/${asset}.glb`);
      const obj = gltf.scene;
      // Normalize: center on origin, rest on ground, length ~4.8.
      const box = new THREE.Box3().setFromObject(obj);
      const size = box.getSize(new THREE.Vector3());
      const scale = 4.8 / Math.max(size.x, size.z);
      obj.scale.setScalar(scale);
      const box2 = new THREE.Box3().setFromObject(obj);
      const center = box2.getCenter(new THREE.Vector3());
      obj.position.sub(center);
      obj.position.y += (box2.max.y - box2.min.y) / 2;
      const group = new THREE.Group();
      group.add(obj);
      cache.set(asset, group);
      return group;
    }
    return { THREE, loadCar };
  })();
  return shared;
}

export async function createCarScene(width: number, height: number): Promise<CarScene> {
  const { THREE, loadCar } = await getShared();
  const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");

  // preserveDrawingBuffer is not needed: thumbnails read pixels via a render
  // target, the viewer canvas is composited by the browser directly.
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();

  return { THREE, renderer, envTexture, loadCar };
}

export function studioScene(cs: CarScene): import("three").Scene {
  const { THREE, envTexture } = cs;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x241d16);
  scene.environment = envTexture;
  const key = new THREE.DirectionalLight(0xffffff, 1.2);
  key.position.set(4, 6, 5);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xffd9a0, 0.35);
  fill.position.set(-5, 3, -4);
  scene.add(fill);
  return scene;
}

export function findCar(cars: Car[], id: string | undefined): Car | undefined {
  return cars.find((c) => c.id === id);
}
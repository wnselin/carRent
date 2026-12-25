import type { Car } from "../data/cars";
import { createCarScene, studioScene, type CarScene } from "./scene";

const cache = new Map<string, string>();
let csPromise: Promise<CarScene> | null = null;
let rt: import("three").WebGLRenderTarget | null = null;
let outCanvas: HTMLCanvasElement | null = null;

const W = 560;
const H = 360;

// toDataURL() on a WebGL canvas is vertically flipped on some real GPUs
// (ANGLE/D3D with antialias + preserveDrawingBuffer). Read pixels from a
// render target instead: deterministic on every backend.
export async function renderCarThumb(c: Car): Promise<string> {
  const hit = cache.get(c.id);
  if (hit) return hit;

  csPromise ??= createCarScene(W, H);
  const cs = await csPromise;
  const { THREE, renderer } = cs;

  rt ??= new THREE.WebGLRenderTarget(W, H, { samples: 4 });
  rt.texture.colorSpace = THREE.SRGBColorSpace;
  outCanvas ??= document.createElement("canvas");
  outCanvas.width = W;
  outCanvas.height = H;
  const ctx = outCanvas.getContext("2d")!;

  const scene = studioScene(cs);
  const car = await cs.loadCar(c.asset);
  scene.add(car);
  const cam = new THREE.PerspectiveCamera(30, W / H, 0.1, 100);
  // Front three-quarter view: the GLBs face +Z.
  cam.position.set(6.2, 2.6, 6.2);
  cam.lookAt(0, 0.7, 0);

  renderer.setRenderTarget(rt);
  renderer.render(scene, cam);
  const pixels = new Uint8Array(W * H * 4);
  renderer.readRenderTargetPixels(rt, 0, 0, W, H, pixels);
  renderer.setRenderTarget(null);
  scene.remove(car);
  scene.clear();

  // readRenderTargetPixels origin is bottom-left: flip rows into ImageData.
  const img = ctx.createImageData(W, H);
  const rowBytes = W * 4;
  for (let y = 0; y < H; y++) {
    const src = (H - 1 - y) * rowBytes;
    img.data.set(pixels.subarray(src, src + rowBytes), y * rowBytes);
  }
  ctx.putImageData(img, 0, 0);
  const url = outCanvas.toDataURL("image/webp", 0.85);
  cache.set(c.id, url);
  return url;
}
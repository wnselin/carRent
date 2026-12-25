import type { Car } from "../data/cars";
import { buildCar, addStudioLights, groundDisc } from "./car-model";

export async function mountViewer(host: HTMLElement, c: Car): Promise<void> {
  const THREE = await import("three");
  const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.replaceChildren(renderer.domElement);
  renderer.domElement.setAttribute("role", "img");
  renderer.domElement.setAttribute("aria-label", `3D-модель ${c.brand} ${c.model}, вращается перетаскиванием`);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x241d16);
  addStudioLights(scene, THREE, renderer, RoomEnvironment);
  scene.add(groundDisc());
  const car = buildCar(c);
  scene.add(car);

  const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
  cam.position.set(5.8, 2.5, 6);
  cam.lookAt(0, 0.7, 0);

  function resize(): void {
    const w = host.clientWidth;
    const h = host.clientHeight;
    renderer.setSize(w, h);
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
  }
  resize();
  new ResizeObserver(resize).observe(host);

  let angle = 0.6;
  let velocity = 0;
  let dragging = false;
  let lastX = 0;
  let idleAt = performance.now();

  host.addEventListener("pointerdown", (e) => {
    dragging = true;
    lastX = e.clientX;
    host.setPointerCapture(e.pointerId);
  });
  host.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    lastX = e.clientX;
    angle += dx * 0.008;
    velocity = dx * 0.008;
    idleAt = performance.now();
  });
  const stop = (): void => {
    dragging = false;
    idleAt = performance.now();
  };
  host.addEventListener("pointerup", stop);
  host.addEventListener("pointercancel", stop);

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let visible = true;
  new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? true;
  }).observe(host);

  renderer.setAnimationLoop(() => {
    if (!visible) return;
    if (!dragging) {
      velocity *= 0.95;
      angle += velocity;
      if (!reduced && performance.now() - idleAt > 2500) angle += 0.0035;
    }
    car.rotation.y = angle;
    renderer.render(scene, cam);
  });
}
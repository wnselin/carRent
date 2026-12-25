import type { Car } from "../data/cars";
import { createCarScene, studioScene } from "./scene";

export async function mountViewer(host: HTMLElement, c: Car): Promise<void> {
  const cs = await createCarScene(host.clientWidth || 640, host.clientHeight || 480);
  const { THREE, renderer } = cs;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  host.replaceChildren(renderer.domElement);
  renderer.domElement.setAttribute("role", "img");
  renderer.domElement.setAttribute("aria-label", `3D-модель ${c.brand} ${c.model}, вращается перетаскиванием`);

  const scene = studioScene(cs);
  const car = await cs.loadCar(c.asset);
  scene.add(car);

  const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  cam.position.set(6.2, 2.6, 6.2);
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

  let angle = 0;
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
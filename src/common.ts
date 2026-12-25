const toast = document.createElement("div");
toast.className = "toast";
toast.setAttribute("role", "status");
let toastTimer = 0;

export function showToast(text: string): void {
  toast.textContent = text;
  toast.classList.add("toast-on");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("toast-on"), 2600);
}

let io: IntersectionObserver | null = null;

export function scanThumbs(): void {
  const targets = document.querySelectorAll<HTMLElement>("[data-thumb]:not(.thumb-ready):not(.thumb-queued)");
  if (!targets.length) return;
  io ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        io!.unobserve(entry.target);
        void fillThumb(entry.target as HTMLElement);
      }
    },
    { rootMargin: "300px" },
  );
  targets.forEach((t) => {
    t.classList.add("thumb-queued");
    io!.observe(t);
  });
}

async function fillThumb(host: HTMLElement): Promise<void> {
  const id = host.dataset.thumb;
  if (!id) return;
  try {
    const [{ renderCarThumb }, { findCar }, { CARS }] = await Promise.all([
      import("./three/thumb"),
      import("./three/scene"),
      import("./data/cars"),
    ]);
    const car = findCar(CARS, id);
    if (!car) return;
    const url = await renderCarThumb(car);
    const img = document.createElement("img");
    img.src = url;
    img.alt = `3D-модель ${car.brand} ${car.model} ${car.year}`;
    img.width = 560;
    img.height = 360;
    host.replaceChildren(img);
    host.classList.add("thumb-ready");
  } catch {
    host.classList.add("thumb-fallback");
    host.textContent = id;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  document.body.appendChild(toast);

  document.querySelectorAll<HTMLAnchorElement>("[data-stub]").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      showToast("Это демо-версия сайта, кнопка не ведёт в мессенджер");
    });
  });

  const burger = document.querySelector<HTMLButtonElement>(".nav-toggle");
  const nav = document.querySelector<HTMLElement>(".site-nav");
  burger?.addEventListener("click", () => {
    const open = nav?.classList.toggle("site-nav-open") ?? false;
    burger.setAttribute("aria-expanded", String(open));
  });

  scanThumbs();
});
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
});
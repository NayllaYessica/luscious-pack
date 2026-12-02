import { categories, products } from "./products.js";

const grid = document.getElementById("grid");
const tabs = document.querySelector(".tabs");
const toast = document.getElementById("toast");
const rupiah = (thousands) => `Rp${thousands}.000`;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("on");
  clearTimeout(showToast.timeoutId);
  showToast.timeoutId = setTimeout(() => toast.classList.remove("on"), 3200);
}

function renderProducts(filter) {
  grid.innerHTML = products
    .filter((product) => filter === "all" || product.category === filter)
    .map((product) => `
      <article class="card">
        <div class="ph" style="--bg-t:color-mix(in srgb,${product.color} 28%,var(--sand))">
          <span class="fb${product.badge ? " hot" : ""}">${product.badge || "Free Request"}</span>
          <button class="heart" aria-pressed="false" aria-label="Simpan ${product.name}">♡</button>
          ${product.image
            ? `<img src="${product.image}" alt="${product.name}" loading="lazy">`
            : `<svg style="--a:${product.color};--b:${product.ribbonColor}" aria-hidden="true"><use href="#bag"/></svg>`}
        </div>
        <div class="cb">
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          ${product.badge ? '<span class="tag">Free Request</span>' : ""}
          <div class="price">Start from<b>${rupiah(product.price)}</b></div>
          <a class="btn" href="https://ig.me/m/luscious.pack" target="_blank" rel="noopener" data-order="${product.name}">Pesan Paket Ini</a>
        </div>
      </article>
    `)
    .join("");
}

tabs.innerHTML = categories
  .map(([filter, label], index) => `
    <button class="tab" role="tab" data-f="${filter}" aria-selected="${index === 0}">${label}</button>
  `)
  .join("");

tabs.addEventListener("click", (event) => {
  const button = event.target.closest(".tab");
  if (!button) return;

  tabs.querySelectorAll(".tab").forEach((tab) => {
    tab.setAttribute("aria-selected", String(tab === button));
  });
  renderProducts(button.dataset.f);
});

document.addEventListener("click", (event) => {
  const heart = event.target.closest(".heart");
  if (heart) {
    const isPressed = heart.getAttribute("aria-pressed") !== "true";
    heart.setAttribute("aria-pressed", String(isPressed));
    heart.textContent = isPressed ? "♥" : "♡";
    return;
  }

  const orderLink = event.target.closest("[data-order]");
  if (orderLink) {
    const message = `Halo luscious.pack, aku mau pesan ${orderLink.dataset.order}. Jumlah: … Tema acara: … Request kartu/stiker: …`;
    navigator.clipboard.writeText(message).then(
      () => showToast("Pesan disalin. Tempel di DM Instagram ya!"),
      () => {}
    );
  }
});

renderProducts("all");

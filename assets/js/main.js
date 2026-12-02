import { categories, products } from "./products.js";

const grid = document.getElementById("grid");
const tabs = document.querySelector(".tabs");
const toast = document.getElementById("toast");
const rupiah = (thousands) => `Rp${thousands}.000`;

function renderProductImages(product) {
  const images = product.images ?? [];
  if (images.length === 0) {
    return `<svg style="--a:${product.color};--b:${product.ribbonColor}" aria-hidden="true"><use href="#bag"/></svg>`;
  }

  const imageList = JSON.stringify(images);
  const carouselControls = images.length > 1
    ? `
      <button class="gallery-arrow gallery-previous" type="button" data-gallery-step="-1" aria-label="Foto sebelumnya">‹</button>
      <button class="gallery-arrow gallery-next" type="button" data-gallery-step="1" aria-label="Foto berikutnya">›</button>
      <div class="gallery-dots" aria-label="Pilih foto">
        ${images.map((_, index) => `
          <button class="gallery-dot" type="button" data-gallery-index="${index}" aria-label="Foto ${index + 1}" aria-pressed="${index === 0}"></button>
        `).join("")}
      </div>
    `
    : "";

  return `
    <img
      class="product-image"
      src="${images[0]}"
      alt="${product.name}: ${product.caption}"
      data-gallery-image
      data-gallery-images='${imageList}'
      data-gallery-name="${product.name}"
      data-gallery-index="0"
      loading="lazy"
      decoding="async"
    >
    ${carouselControls}
  `;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("on");
  clearTimeout(showToast.timeoutId);
  showToast.timeoutId = setTimeout(() => toast.classList.remove("on"), 3200);
}

function renderProducts(filter) {
  grid.classList.toggle("grid-featured", filter === "all");
  grid.innerHTML = products
    .filter((product) => filter === "all" || product.category === filter)
    .map((product) => `
      <article class="card">
        <div class="ph">
          ${product.badge ? `<span class="fb">${product.badge}</span>` : ""}
          <button class="heart" aria-pressed="false" aria-label="Simpan ${product.name}">♡</button>
          ${renderProductImages(product)}
        </div>
        <div class="cb">
          <h3>${product.name}</h3>
          <p class="caption">${product.caption}</p>
          <p class="description">${product.description}</p>
          <div class="price">Mulai dari<b>${rupiah(product.price)}</b></div>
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
  const galleryControl = event.target.closest("[data-gallery-step], [data-gallery-index]");
  if (galleryControl) {
    const gallery = galleryControl.closest(".ph");
    const image = gallery.querySelector("[data-gallery-image]");
    const images = JSON.parse(image.dataset.galleryImages);
    const currentIndex = Number(image.dataset.galleryIndex);
    const requestedIndex = galleryControl.hasAttribute("data-gallery-step")
      ? currentIndex + Number(galleryControl.dataset.galleryStep)
      : Number(galleryControl.dataset.galleryIndex);
    const nextIndex = (requestedIndex + images.length) % images.length;

    image.src = images[nextIndex];
    image.alt = `${image.dataset.galleryName}: foto ${nextIndex + 1}`;
    image.dataset.galleryIndex = String(nextIndex);
    gallery.querySelectorAll(".gallery-dot").forEach((dot) => {
      dot.setAttribute("aria-pressed", String(Number(dot.dataset.galleryIndex) === nextIndex));
    });
    return;
  }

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

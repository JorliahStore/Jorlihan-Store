const products = [
  {
    id: 1,
    name: "Polera Oversize Black",
    category: "poleras",
    price: 15990,
    oldPrice: 19990,
    colors: ["Negro", "Blanco"],
    sizes: ["S", "M", "L", "XL"],
    image:
      "public/images/shakira.jpeg",
    desc: "Polera oversize de algodón, corte relajado y acabado premium.",
  },
  {
    id: 2,
    name: "Polera Essential White",
    category: "poleras",
    price: 12990,
    colors: ["Blanco", "Negro"],
    sizes: ["S", "M", "L", "XL"],
    image:
      "https://images.unsplash.com/photo-1583743814966-8936f37f4678?auto=format&fit=crop&w=900&q=80",
    desc: "Básico esencial para combinar con cualquier look.",
  },
  {
    id: 3,
    name: "Cargo Urban Black",
    category: "pantalones",
    price: 29990,
    oldPrice: 34990,
    colors: ["Negro", "Verde"],
    sizes: ["38", "40", "42", "44"],
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
    desc: "Pantalón cargo de inspiración urbana con múltiples bolsillos.",
  },
  {
    id: 4,
    name: "Jeans Straight Blue",
    category: "pantalones",
    price: 27990,
    colors: ["Azul"],
    sizes: ["38", "40", "42", "44"],
    image:
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=80",
    desc: "Jeans rectos de tiro cómodo y acabado clásico.",
  },
  {
    id: 5,
    name: "Chaqueta Denim Classic",
    category: "chaquetas",
    price: 39990,
    colors: ["Azul", "Negro"],
    sizes: ["S", "M", "L", "XL"],
    image:
      "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&w=900&q=80",
    desc: "Chaqueta denim versátil para usar todo el año.",
  },
  {
    id: 6,
    name: "Chaqueta Puffer Black",
    category: "chaquetas",
    price: 44990,
    oldPrice: 54990,
    colors: ["Negro"],
    sizes: ["S", "M", "L", "XL"],
    image:
      "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?auto=format&fit=crop&w=900&q=80",
    desc: "Abrigo acolchado ligero para los días fríos.",
  },
  {
    id: 7,
    name: "Sneaker Urban White",
    category: "zapatillas",
    price: 49990,
    colors: ["Blanco", "Negro"],
    sizes: ["39", "40", "41", "42", "43"],
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    desc: "Zapatilla urbana cómoda para uso diario.",
  },
  {
    id: 8,
    name: "Sneaker Street Black",
    category: "zapatillas",
    price: 59990,
    oldPrice: 69990,
    colors: ["Negro", "Blanco"],
    sizes: ["39", "40", "41", "42", "43"],
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80",
    desc: "Diseño street con amortiguación y estética minimalista.",
  },
  {
    id: 9,
    name: "Gorro Urban",
    category: "accesorios",
    price: 9990,
    colors: ["Negro", "Gris"],
    sizes: ["Única"],
    image:
      "https://images.unsplash.com/photo-1575428652377-a2d80e2277fc?auto=format&fit=crop&w=900&q=80",
    desc: "Gorro clásico para completar tu outfit.",
  },
  {
    id: 10,
    name: "Mochila Street",
    category: "accesorios",
    price: 24990,
    colors: ["Negro"],
    sizes: ["Única"],
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80",
    desc: "Mochila urbana resistente y funcional.",
  },
];

const WHATSAPP_PHONE = "56930987279";

function safeReadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) ?? fallback;
  } catch (error) {
    console.warn(`No se pudo leer ${key} desde localStorage.`, error);
    return fallback;
  }
}

let cart = safeReadStorage("urban_cart", []);
if (!Array.isArray(cart)) cart = [];
let favorites = safeReadStorage("urban_favorites", []);
if (!Array.isArray(favorites)) favorites = [];
let coupon = safeReadStorage("urban_coupon", "");
if (coupon !== "JORLIHAN40") coupon = "";
let currentUser = safeReadStorage("urban_user", null);

const money = (n) => "$" + Number(n).toLocaleString("es-CL");
const save = () => {
  localStorage.setItem("urban_cart", JSON.stringify(cart));
  localStorage.setItem("urban_favorites", JSON.stringify(favorites));
  localStorage.setItem("urban_coupon", JSON.stringify(coupon));
};

function toast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2300);
}
function findProduct(id) {
  return products.find((p) => p.id === Number(id));
}
function cartCount() {
  return cart.reduce((s, i) => s + i.qty, 0);
}
function updateCounts() {
  document
    .querySelectorAll("#cartCount")
    .forEach((e) => (e.textContent = cartCount()));
  document
    .querySelectorAll("#favCount")
    .forEach((e) => (e.textContent = favorites.length));
}

function renderProducts(list = products) {
  const grid = document.getElementById("productGrid");
  if (!grid) return;
  document.getElementById("resultCount").textContent =
    `${list.length} productos`;
  grid.innerHTML = list
    .map(
      (p) => `
    <article class="product-card">
      <div class="product-image">
        ${p.oldPrice ? '<span class="badge">OFERTA</span>' : ""}
        <button class="fav ${favorites.includes(p.id) ? "active" : ""}" onclick="toggleFavorite(${p.id})">${favorites.includes(p.id) ? "♥" : "♡"}</button>
        <a href="producto.html?id=${p.id}"><img src="${p.image}" alt="${p.name}"></a>
      </div>
      <div class="product-info">
        <a href="producto.html?id=${p.id}"><h3>${p.name}</h3></a>
        <div class="category">${p.category}</div>
        <div class="price">${money(p.price)} ${p.oldPrice ? `<span class="old-price">${money(p.oldPrice)}</span>` : ""}</div>
      </div>
    </article>`,
    )
    .join("");
}

function toggleFavorite(id) {
  favorites.includes(id)
    ? (favorites = favorites.filter((x) => x !== id))
    : favorites.push(id);
  save();
  updateCounts();
  renderProducts();
  renderFavorites();
  toast(
    favorites.includes(id) ? "Agregado a favoritos" : "Eliminado de favoritos",
  );
}
function addToCart(id, size, color, qty = 1) {
  const p = findProduct(id);
  if (!p) return;
  const key = `${id}-${size}-${color}`;
  const found = cart.find((x) => x.key === key);
  found
    ? (found.qty += qty)
    : cart.push({
        key,
        id: p.id,
        name: p.name,
        price: p.price,
        image: p.image,
        size,
        color,
        qty,
      });
  save();
  updateCounts();
  renderCart();
  openDrawer();
  toast("Producto agregado al carrito");
}
function changeQty(key, delta) {
  const item = cart.find((x) => x.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter((x) => x.key !== key);
  save();
  updateCounts();
  renderCart();
}
function removeCart(key) {
  cart = cart.filter((x) => x.key !== key);
  save();
  updateCounts();
  renderCart();
}

function getDeliveryMethod() {
  return (
    document.querySelector('input[name="deliveryMethod"]:checked')?.value ??
    "delivery"
  );
}

function totals(deliveryMethod = getDeliveryMethod()) {
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = coupon === "JORLIHAN40" ? Math.round(subtotal * 0.15) : 0;
  const shipping =
    deliveryMethod === "delivery" &&
    subtotal > 0 &&
    subtotal - discount < 60000
      ? 3990
      : 0;
  return {
    subtotal,
    discount,
    shipping,
    total: subtotal - discount + shipping,
  };
}
function renderCart() {
  const box = document.getElementById("cartItems");
  if (!box) return;
  box.innerHTML = cart.length
    ? cart
        .map(
          (i) =>
            `<div class="cart-item"><img src="${i.image}" alt="${i.name}"><div><h4>${i.name}</h4><small>Talla: ${i.size} · Color: ${i.color}</small><div class="qty"><button onclick="changeQty('${i.key}',-1)">−</button><span>${i.qty}</span><button onclick="changeQty('${i.key}',1)">+</button></div></div><div><strong>${money(i.price * i.qty)}</strong><button class="remove" onclick="removeCart('${i.key}')">✕</button></div></div>`,
        )
        .join("")
    : "<p>Tu carrito está vacío.</p>";
  const t = totals();
  ["cartSubtotal", "cartDiscount", "cartTotal"].forEach((id, idx) => {
    const e = document.getElementById(id);
    if (e)
      e.textContent = [
        money(t.subtotal),
        "-" + money(t.discount),
        money(t.total),
      ][idx];
  });
  const shipping = document.getElementById("cartShipping");
  if (shipping) shipping.textContent = money(t.shipping);
}
function openDrawer() {
  document.getElementById("cartDrawer")?.classList.add("open");
  document.getElementById("overlay")?.classList.add("show");
}
function closeDrawer() {
  document.getElementById("cartDrawer")?.classList.remove("open");
  document.getElementById("overlay")?.classList.remove("show");
}
function openModal(id) {
  document.getElementById(id)?.classList.add("open");
}
function closeModal(id) {
  document.getElementById(id)?.classList.remove("open");
}

function renderFavorites() {
  const box = document.getElementById("favoriteItems");
  if (!box) return;
  const items = products.filter((p) => favorites.includes(p.id));
  box.innerHTML = items.length
    ? items
        .map(
          (p) =>
            `<div class="favorite-row"><img src="${p.image}" alt="${p.name}"><div style="flex:1"><strong>${p.name}</strong><div>${money(p.price)}</div></div><button class="btn btn-dark" onclick="location.href='producto.html?id=${p.id}'">Ver</button></div>`,
        )
        .join("")
    : "<p>Aún no tienes favoritos.</p>";
}

function initCatalog() {
  renderProducts();
  const apply = () => {
    let q = (
      document.getElementById("catalogSearch")?.value || ""
    ).toLowerCase();
    let cat = document.getElementById("categoryFilter")?.value || "todos";
    let sort = document.getElementById("sortFilter")?.value || "featured";
    let list = products.filter(
      (p) =>
        (cat === "todos" || p.category === cat) &&
        p.name.toLowerCase().includes(q),
    );
    if (sort === "priceAsc") list.sort((a, b) => a.price - b.price);
    if (sort === "priceDesc") list.sort((a, b) => b.price - a.price);
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    renderProducts(list);
  };
  ["catalogSearch", "categoryFilter", "sortFilter"].forEach((id) =>
    document.getElementById(id)?.addEventListener("input", apply),
  );
  document.querySelectorAll(".chip").forEach((c) =>
    c.addEventListener("click", () => {
      document
        .querySelectorAll(".chip")
        .forEach((x) => x.classList.remove("active"));
      c.classList.add("active");
      document.getElementById("categoryFilter").value = c.dataset.cat;
      apply();
    }),
  );
}

function initDetail() {
  const root = document.getElementById("productDetail");
  if (!root) return;
  const id = new URLSearchParams(location.search).get("id") || 1,
    p = findProduct(id);
  if (!p) {
    root.innerHTML = "<h2>Producto no encontrado</h2>";
    return;
  }
  let size = p.sizes[0],
    color = p.colors[0],
    qty = 1;
  root.innerHTML = `<div class="detail"><div class="detail-image"><img src="${p.image}" alt="${p.name}"></div><div class="detail-info"><p class="eyebrow">${p.category.toUpperCase()}</p><h1>${p.name}</h1><div class="detail-price">${money(p.price)} ${p.oldPrice ? `<span class="old-price">${money(p.oldPrice)}</span>` : ""}</div><p class="detail-description">${p.desc}</p><div class="option-label">TALLA</div><div class="options" id="sizes">${p.sizes.map((s, i) => `<button class="option ${i === 0 ? "selected" : ""}" data-size="${s}">${s}</button>`).join("")}</div><div class="option-label">COLOR</div><div class="options" id="colors">${p.colors.map((c, i) => `<button class="option ${i === 0 ? "selected" : ""}" data-color="${c}">${c}</button>`).join("")}</div><div class="quantity"><strong>Cantidad</strong><button id="minus">−</button><span id="qty">1</span><button id="plus">+</button></div><div class="detail-actions"><button class="btn btn-dark" id="addDetail">Agregar al carrito</button><button class="btn" id="favDetail">♡ Favorito</button></div></div></div>`;
  document.querySelectorAll("#sizes .option").forEach(
    (b) =>
      (b.onclick = () => {
        document
          .querySelectorAll("#sizes .option")
          .forEach((x) => x.classList.remove("selected"));
        b.classList.add("selected");
        size = b.dataset.size;
      }),
  );
  document.querySelectorAll("#colors .option").forEach(
    (b) =>
      (b.onclick = () => {
        document
          .querySelectorAll("#colors .option")
          .forEach((x) => x.classList.remove("selected"));
        b.classList.add("selected");
        color = b.dataset.color;
      }),
  );
  document.getElementById("minus").onclick = () => {
    qty = Math.max(1, qty - 1);
    document.getElementById("qty").textContent = qty;
  };
  document.getElementById("plus").onclick = () => {
    qty++;
    document.getElementById("qty").textContent = qty;
  };
  document.getElementById("addDetail").onclick = () =>
    addToCart(p.id, size, color, qty);
  document.getElementById("favDetail").onclick = () => toggleFavorite(p.id);
}

function checkoutSummary() {
  const e = document.getElementById("checkoutSummary");
  if (!e) return;
  const deliveryMethod = getDeliveryMethod();
  const t = totals(deliveryMethod);
  const deliveryLabel =
    deliveryMethod === "pickup" ? "Retiro en tienda" : "Envío a domicilio";
  e.innerHTML = `<div class="checkout-summary">${cart.map((i) => `<div class="checkout-line"><span>${i.name} × ${i.qty}</span><strong>${money(i.price * i.qty)}</strong></div>`).join("")}<hr><div class="checkout-line"><span>${deliveryLabel}</span><strong>${t.shipping ? money(t.shipping) : "Gratis"}</strong></div><div class="checkout-line"><span>Total</span><strong>${money(t.total)}</strong></div></div>`;
}

function updateDeliveryOptions() {
  const deliveryMethod = getDeliveryMethod();
  const isPickup = deliveryMethod === "pickup";
  const deliveryFields = document.getElementById("deliveryFields");
  const pickupNote = document.getElementById("pickupNote");

  deliveryFields?.classList.toggle("hidden", isPickup);
  pickupNote?.classList.toggle("hidden", !isPickup);
  ["buyerAddress", "buyerCity"].forEach((id) => {
    const field = document.getElementById(id);
    if (field) field.required = !isPickup;
  });
  checkoutSummary();
}

function buildWhatsAppMessage(deliveryMethod) {
  const t = totals(deliveryMethod);
  const deliveryLabel =
    deliveryMethod === "pickup" ? "Retiro en tienda" : "Envío a domicilio";
  const lines = cart.map(
    (item) =>
      `• ${item.qty}x ${item.name} (Talla: ${item.size}, Color: ${item.color}) — ${money(item.price * item.qty)}`,
  );
  const customerLines = [
    `Nombre: ${document.getElementById("buyerName").value.trim()}`,
    `Teléfono: ${document.getElementById("buyerPhone").value.trim()}`,
    `Correo: ${document.getElementById("buyerEmail").value.trim()}`,
  ];

  if (deliveryMethod === "delivery") {
    customerLines.push(
      `Dirección: ${document.getElementById("buyerAddress").value.trim()}`,
      `Comuna / ciudad: ${document.getElementById("buyerCity").value.trim()}`,
    );
  }

  return [
    "Hola *JorlihanStore*, quiero coordinar este pedido:",
    "",
    ...lines,
    "",
    `Subtotal: ${money(t.subtotal)}`,
    t.discount > 0 ? `Descuento (${coupon}): -${money(t.discount)}` : null,
    `Entrega (${deliveryLabel}): ${t.shipping ? money(t.shipping) : "Gratis"}`,
    `*Total: ${money(t.total)}*`,
    "",
    ...customerLines,
    "",
    "Datos para transferencia:",
    "Banco: BancoEstado",
    "Tipo de cuenta: CuentaRUT",
    "Número de cuenta: 16408143-5",
    "Correo: hr1686@hotmail.com",
    "",
    `Después de transferir, adjunta el comprobante en este chat para confirmar el pago y coordinar el ${deliveryMethod === "pickup" ? "retiro" : "despacho"}.`,
  ]
    .filter((line) => line !== null)
    .join("\n");
}

document.addEventListener("click", (e) => {
  const close = e.target.closest("[data-close]");
  if (close) {
    closeModal(close.dataset.close);
    closeDrawer();
  }
});
document.getElementById("cartBtn")?.addEventListener("click", openDrawer);
document.getElementById("overlay")?.addEventListener("click", closeDrawer);
document.getElementById("favoritesBtn")?.addEventListener("click", () => {
  renderFavorites();
  openModal("favoritesModal");
});
document
  .getElementById("loginBtn")
  ?.addEventListener("click", () => openModal("authModal"));
document
  .getElementById("searchBtn")
  ?.addEventListener("click", () =>
    document.getElementById("searchbar")?.classList.toggle("hidden"),
  );
document
  .getElementById("mobileMenuBtn")
  ?.addEventListener("click", () =>
    document.getElementById("mainNav")?.classList.toggle("mobile-open"),
  );
document.getElementById("applyCoupon")?.addEventListener("click", () => {
  const val = document.getElementById("couponInput").value.trim().toUpperCase();
  if (val === "JORLIHAN40") {
    coupon = val;
    save();
    renderCart();
    toast("Cupón aplicado: 15% de descuento sobre el total de tus productos.");
  } else toast("Cupón no válido");
});
document.getElementById("checkoutBtn")?.addEventListener("click", () => {
  if (!cart.length) return toast("Agrega productos antes de pagar");
  updateDeliveryOptions();
  openModal("checkoutModal");
});
document
  .querySelectorAll('input[name="deliveryMethod"]')
  .forEach((input) =>
    input.addEventListener("change", updateDeliveryOptions),
  );
document.getElementById("copyCoupon")?.addEventListener("click", () => {
  navigator.clipboard?.writeText("jorlihan40");
  toast("Cupón jorlihan40 copiado");
});
document.getElementById("newsletterForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  e.target.reset();
  toast("¡Suscripción realizada!");
});
document.getElementById("searchInput")?.addEventListener("input", (e) => {
  const c = document.getElementById("catalogSearch");
  if (c) {
    c.value = e.target.value;
    document.getElementById("catalogo")?.scrollIntoView();
    c.dispatchEvent(new Event("input"));
  }
});

document.querySelectorAll("[data-auth]").forEach((tab) =>
  tab.addEventListener("click", () => {
    document
      .querySelectorAll("[data-auth]")
      .forEach((x) => x.classList.remove("active"));
    tab.classList.add("active");
    document
      .getElementById("loginForm")
      .classList.toggle("hidden", tab.dataset.auth !== "login");
    document
      .getElementById("registerForm")
      .classList.toggle("hidden", tab.dataset.auth !== "register");
  }),
);
document.getElementById("loginForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  currentUser = { email: document.getElementById("loginEmail").value };
  localStorage.setItem("urban_user", JSON.stringify(currentUser));
  closeModal("authModal");
  toast("Sesión iniciada");
});
document.getElementById("registerForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  currentUser = {
    name: document.getElementById("regName").value,
    email: document.getElementById("regEmail").value,
  };
  localStorage.setItem("urban_user", JSON.stringify(currentUser));
  closeModal("authModal");
  toast("Cuenta creada correctamente");
});
document.getElementById("checkoutForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!cart.length) return toast("Tu carrito está vacío");

  const deliveryMethod = getDeliveryMethod();
  const message = buildWhatsAppMessage(deliveryMethod);
  const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
  closeModal("checkoutModal");
  toast("Abriendo WhatsApp para coordinar tu pedido");
});

const couponInput = document.getElementById("couponInput");
if (couponInput && coupon) couponInput.value = coupon;

updateCounts();
renderCart();
initCatalog();
initDetail();

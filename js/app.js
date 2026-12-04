let products = [
  {
    id: 1,
    name: "Polera Oversize Black",
    category: "poleras",
    price: 15990,
    oldPrice: 19990,
    colors: ["Negro", "Blanco"],
    sizes: ["S", "M", "L", "XL"],
    image: "img/shakira.jpeg",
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

function validateCatalogProducts(data) {
  if (!Array.isArray(data) || data.length === 0) {
    throw new Error("El catálogo debe ser una lista de productos no vacía.");
  }

  const ids = new Set();
  for (const product of data) {
    const isNonEmptyString = (value) =>
      typeof value === "string" && value.trim().length > 0;
    const isValid =
      product !== null &&
      typeof product === "object" &&
      !Array.isArray(product) &&
      Number.isInteger(product.id) &&
      product.id > 0 &&
      isNonEmptyString(product.name) &&
      isNonEmptyString(product.category) &&
      Number.isFinite(product.price) &&
      product.price >= 0 &&
      (product.oldPrice === undefined ||
        (Number.isFinite(product.oldPrice) && product.oldPrice >= 0)) &&
      Array.isArray(product.colors) &&
      product.colors.length > 0 &&
      product.colors.every(isNonEmptyString) &&
      Array.isArray(product.sizes) &&
      product.sizes.length > 0 &&
      product.sizes.every(isNonEmptyString) &&
      isNonEmptyString(product.image) &&
      isNonEmptyString(product.desc);

    if (!isValid) {
      throw new Error("El catálogo contiene un producto con datos inválidos.");
    }
    if (ids.has(product.id)) {
      throw new Error(`El catálogo contiene el id duplicado ${product.id}.`);
    }
    ids.add(product.id);
  }

  return data;
}

async function loadCatalogData() {
  const grid = document.getElementById("productGrid");
  if (grid) {
    grid.innerHTML = '<p class="catalog-loading">Cargando catálogo...</p>';
  }

  try {
    const response = await fetch("data/products.json", { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`La petición del catálogo respondió HTTP ${response.status}.`);
    }
    products = validateCatalogProducts(await response.json());
  } catch (error) {
    console.warn(
      "No se pudo cargar data/products.json; se usará el catálogo local de respaldo.",
      error,
    );
  }
}

const WHATSAPP_PHONE = "56930987279";
const COUPON_CODE = "JORLIHAN40";
const COUPON_RATE = 0.15;
const FREE_SHIPPING_THRESHOLD = 60000;
const SHIPPING_COST = 3990;
const CHECKOUT_FIELDS = [
  "buyerName",
  "buyerPhone",
  "buyerAddress",
  "buyerCity",
  "buyerEmail",
  "paymentMethod",
];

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

function saveCheckoutForm() {
  const data = {
    deliveryMethod: getDeliveryMethod(),
    fields: {},
  };

  CHECKOUT_FIELDS.forEach((id) => {
    const field = document.getElementById(id);
    if (field) data.fields[id] = field.value;
  });

  localStorage.setItem("urban_checkout_form", JSON.stringify(data));
}

function restoreCheckoutForm() {
  const saved = safeReadStorage("urban_checkout_form", null);
  if (!saved || typeof saved !== "object" || Array.isArray(saved)) return;

  if (saved.deliveryMethod === "delivery" || saved.deliveryMethod === "pickup") {
    const radio = Array.from(
      document.querySelectorAll('input[name="deliveryMethod"]'),
    ).find((option) => option.value === saved.deliveryMethod);
    if (radio) radio.checked = true;
  }

  if (saved.fields && typeof saved.fields === "object") {
    CHECKOUT_FIELDS.forEach((id) => {
      const field = document.getElementById(id);
      const value = saved.fields[id];
      if (!field || typeof value !== "string") return;
      if (
        field instanceof HTMLSelectElement &&
        !Array.from(field.options).some((option) => option.value === value)
      ) {
        return;
      }
      field.value = value;
    });
  }

  updateDeliveryOptions();
}

let cart = safeReadStorage("urban_cart", []);
if (!Array.isArray(cart)) cart = [];
let favorites = safeReadStorage("urban_favorites", []);
if (!Array.isArray(favorites)) favorites = [];
let coupon = safeReadStorage("urban_coupon", "");
if (coupon !== COUPON_CODE) coupon = "";
let currentUser = safeReadStorage("urban_user", null);
let catalogSearchHistoryOpen = false;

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

function syncUrlWithCatalogFilters(query, category, method = "replaceState") {
  const historyMethod = window.history?.[method];
  if (typeof historyMethod !== "function") return;

  const params = new URLSearchParams(location.search);
  const normalizedQuery = query.trim();
  if (normalizedQuery) params.set("q", normalizedQuery);
  else params.delete("q");

  if (category && category !== "todos") params.set("cat", category);
  else params.delete("cat");

  const queryString = params.toString();
  const nextUrl = `${location.pathname}${
    queryString ? `?${queryString}` : ""
  }${location.hash}`;
  const currentState =
    history.state && typeof history.state === "object" ? history.state : {};
  const nextState = {
    ...currentState,
    catalog: { q: normalizedQuery, cat: category || "todos" },
  };

  if (method === "pushState") history.pushState(nextState, "", nextUrl);
  else history.replaceState(nextState, "", nextUrl);
}

function clearCatalogFilters() {
  const searchEl = document.getElementById("catalogSearch");
  const categoryEl = document.getElementById("categoryFilter");
  const sortEl = document.getElementById("sortFilter");
  const quickSearchEl = document.getElementById("searchInput");

  if (searchEl) searchEl.value = "";
  if (categoryEl) categoryEl.value = "todos";
  if (sortEl) sortEl.value = "featured";
  if (quickSearchEl) quickSearchEl.value = "";
  catalogSearchHistoryOpen = false;

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.cat === "todos");
  });

  if (typeof window.history?.replaceState === "function") {
    history.replaceState({}, "", `${location.pathname}${location.hash}`);
  }
  renderProducts(products);
}

function renderProducts(list = products) {
  const grid = document.getElementById("productGrid");
  if (!grid) return;
  const countEl = document.getElementById("resultCount");
  if (countEl) countEl.textContent = `${list.length} productos`;

  if (!list.length) {
    grid.innerHTML = `
      <div class="catalog-empty">
        <p>No encontramos productos con esos filtros.</p>
        <button type="button" class="btn btn-dark" data-clear-catalog-filters>
          Limpiar filtros
        </button>
      </div>
    `;
    return;
  }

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

function syncDetailFavButton(id) {
  const btn = document.getElementById("favDetail");
  if (!btn) return;
  const active = favorites.includes(Number(id));
  btn.textContent = active ? "♥ En favoritos" : "♡ Favorito";
  btn.classList.toggle("active", active);
}

function toggleFavorite(id) {
  favorites.includes(id)
    ? (favorites = favorites.filter((x) => x !== id))
    : favorites.push(id);
  save();
  updateCounts();
  renderProducts();
  renderFavorites();
  syncDetailFavButton(id);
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
  checkoutSummary();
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
  checkoutSummary();
}
function removeCart(key) {
  cart = cart.filter((x) => x.key !== key);
  save();
  updateCounts();
  renderCart();
  checkoutSummary();
}

function clearCart() {
  cart = [];
  coupon = "";
  save();
  updateCounts();
  renderCart();
  checkoutSummary();
  toast("Carrito vaciado");
}

function getDeliveryMethod() {
  return (
    document.querySelector('input[name="deliveryMethod"]:checked')?.value ??
    "delivery"
  );
}

function totals(deliveryMethod = getDeliveryMethod()) {
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discount =
    coupon === COUPON_CODE ? Math.round(subtotal * COUPON_RATE) : 0;
  const shipping =
    deliveryMethod === "delivery" &&
    subtotal > 0 &&
    subtotal - discount < FREE_SHIPPING_THRESHOLD
      ? SHIPPING_COST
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
  ["cartSubtotal", "cartDiscount", "cartShipping", "cartTotal"].forEach(
    (id, idx) => {
    const e = document.getElementById(id);
    if (e)
      e.textContent = [
        money(t.subtotal),
        "-" + money(t.discount),
        t.shipping ? money(t.shipping) : "Gratis",
        money(t.total),
      ][idx];
    },
  );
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
  const apply = (historyMode = "replaceState") => {
    const q = document.getElementById("catalogSearch")?.value.trim() || "";
    const normalizedQuery = q.toLowerCase();
    const cat = document.getElementById("categoryFilter")?.value || "todos";
    const sort = document.getElementById("sortFilter")?.value || "featured";
    let list = products.filter(
      (p) =>
        (cat === "todos" || p.category === cat) &&
        p.name.toLowerCase().includes(normalizedQuery),
    );
    if (sort === "priceAsc") list.sort((a, b) => a.price - b.price);
    if (sort === "priceDesc") list.sort((a, b) => b.price - a.price);
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    renderProducts(list);
    if (historyMode !== "none") {
      syncUrlWithCatalogFilters(q, cat, historyMode);
    }
  };

  const searchEl = document.getElementById("catalogSearch");
  searchEl?.addEventListener("input", () => {
    if (!catalogSearchHistoryOpen) {
      if (typeof window.history?.pushState === "function") {
        history.pushState(history.state, "", location.href);
      }
      catalogSearchHistoryOpen = true;
    }
    apply("replaceState");
  });
  searchEl?.addEventListener("change", () => {
    catalogSearchHistoryOpen = false;
  });
  searchEl?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") catalogSearchHistoryOpen = false;
  });

  document.getElementById("categoryFilter")?.addEventListener("change", (e) => {
    catalogSearchHistoryOpen = false;
    document.querySelectorAll(".chip").forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.cat === e.target.value);
    });
    apply("pushState");
  });
  document.getElementById("sortFilter")?.addEventListener("change", () => {
    apply("replaceState");
  });

  document.querySelectorAll(".chip").forEach((c) =>
    c.addEventListener("click", () => {
      const categoryEl = document.getElementById("categoryFilter");
      if (!categoryEl) return;
      categoryEl.value = c.dataset.cat;
      catalogSearchHistoryOpen = false;
      document.querySelectorAll(".chip").forEach((chip) => {
        chip.classList.toggle("active", chip === c);
      });
      apply("pushState");
    }),
  );

  document.getElementById("productGrid")?.addEventListener("click", (e) => {
    if (e.target.closest("[data-clear-catalog-filters]")) {
      clearCatalogFilters();
    }
  });

  const syncControlsFromUrl = () => {
    catalogSearchHistoryOpen = false;
    const params = new URLSearchParams(location.search);
    const urlQuery = params.get("q") || "";
    const requestedCategory = params.get("cat") || "todos";
    const categoryEl = document.getElementById("categoryFilter");
    const validCategories = new Set(
      Array.from(categoryEl?.options || []).map((option) => option.value),
    );
    const urlCategory = validCategories.has(requestedCategory)
      ? requestedCategory
      : "todos";

    if (searchEl) searchEl.value = urlQuery;
    const quickSearchEl = document.getElementById("searchInput");
    if (quickSearchEl) quickSearchEl.value = urlQuery;
    if (categoryEl) categoryEl.value = urlCategory;
    document.querySelectorAll(".chip").forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.cat === urlCategory);
    });
    apply("none");
  };

  window.addEventListener("popstate", syncControlsFromUrl);
  syncControlsFromUrl();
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
  syncDetailFavButton(p.id);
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
  e.innerHTML = `<div class="checkout-summary">${cart
    .map(
      (item) =>
        `<div class="checkout-line"><span>${item.name} (${item.size} · ${item.color}) × ${item.qty}</span><strong>${money(item.price * item.qty)}</strong></div>`,
    )
    .join("")}<hr><div class="checkout-line"><span>Subtotal</span><strong>${money(t.subtotal)}</strong></div>${t.discount ? `<div class="checkout-line"><span>Descuento (${coupon})</span><strong>-${money(t.discount)}</strong></div>` : ""}<div class="checkout-line"><span>${deliveryLabel}</span><strong>${t.shipping ? money(t.shipping) : "Gratis"}</strong></div><div class="checkout-line"><span>Total</span><strong>${money(t.total)}</strong></div></div>`;
}

function updateDeliveryOptions() {
  const deliveryMethod = getDeliveryMethod();
  const isPickup = deliveryMethod === "pickup";
  const deliveryFields = document.getElementById("deliveryFields");
  const pickupNote = document.getElementById("pickupNote");

  deliveryFields?.classList.toggle("hidden", isPickup);
  pickupNote?.classList.toggle("hidden", !isPickup);
  ["buyerAddress", "buyerCity", "buyerEmail"].forEach((id) => {
    const field = document.getElementById(id);
    if (field) field.required = !isPickup;
  });
  checkoutSummary();
}

function buildWhatsAppMessage(deliveryMethod) {
  const t = totals(deliveryMethod);
  const deliveryLabel =
    deliveryMethod === "pickup" ? "Retiro en tienda" : "Envío a domicilio";
  const buyerName = document.getElementById("buyerName")?.value.trim() || "";
  const buyerPhone = document.getElementById("buyerPhone")?.value.trim() || "";
  const buyerAddress =
    document.getElementById("buyerAddress")?.value.trim() || "";
  const buyerCity = document.getElementById("buyerCity")?.value.trim() || "";
  const buyerEmail = document.getElementById("buyerEmail")?.value.trim() || "";
  const paymentMethod =
    document.getElementById("paymentMethod")?.value ||
    "Transferencia bancaria";
  const lines = cart.map(
    (item) =>
      `• ${item.qty}x ${item.name} (Talla: ${item.size}, Color: ${item.color}) — ${money(item.price * item.qty)}`,
  );
  const transferLines =
    paymentMethod === "Transferencia bancaria"
      ? [
          "",
          "Datos para transferencia:",
          "Banco: BancoEstado",
          "Tipo de cuenta: CuentaRUT",
          "Número de cuenta: 16408143-5",
          "Correo: hr1686@hotmail.com",
          "",
          `Después de transferir, adjunta el comprobante en este chat para confirmar el pago y coordinar el ${deliveryMethod === "pickup" ? "retiro" : "despacho"}.`,
        ]
      : [];

  const message = [
    "Hola *JorlihanStore*, quiero coordinar este pedido:",
    "",
    ...lines,
    "",
    `Subtotal: ${money(t.subtotal)}`,
    t.discount > 0 ? `Descuento (${coupon}): -${money(t.discount)}` : null,
    `Entrega (${deliveryLabel}): ${t.shipping ? money(t.shipping) : "Gratis"}`,
    `*Total: ${money(t.total)}*`,
    "",
    "*Datos de coordinación:*",
    buyerName ? `Nombre: ${buyerName}` : null,
    buyerPhone ? `Teléfono: ${buyerPhone}` : null,
    deliveryMethod === "delivery" && buyerAddress
      ? `Dirección: ${buyerAddress}`
      : null,
    deliveryMethod === "delivery" && buyerCity
      ? `Comuna / ciudad: ${buyerCity}`
      : null,
    buyerEmail ? `Correo: ${buyerEmail}` : null,
    `Medio de pago: ${paymentMethod}`,
    ...transferLines,
  ].filter((line) => line !== null);

  return message.join("\n");
}

function applyUserToCheckout() {
  if (!currentUser || typeof currentUser !== "object") return;
  const nameInput = document.getElementById("buyerName");
  const emailInput = document.getElementById("buyerEmail");

  if (
    nameInput &&
    !nameInput.value.trim() &&
    typeof currentUser.name === "string"
  ) {
    nameInput.value = currentUser.name;
  }
  if (
    emailInput &&
    !emailInput.value.trim() &&
    typeof currentUser.email === "string"
  ) {
    emailInput.value = currentUser.email;
  }
  saveCheckoutForm();
}

function getUserLabel(user) {
  if (!user || typeof user !== "object") return "";
  if (typeof user.name === "string" && user.name.trim()) {
    return user.name.trim();
  }
  if (typeof user.email === "string" && user.email.trim()) {
    return user.email.trim().split("@")[0];
  }
  return "Cuenta";
}

function updateAuthUI() {
  const loginBtn = document.getElementById("loginBtn");
  const sessionBox = document.getElementById("sessionStatus");
  const sessionText = document.getElementById("sessionUserText");
  const isLoggedIn = Boolean(
    currentUser &&
      typeof currentUser === "object" &&
      ((typeof currentUser.name === "string" && currentUser.name.trim()) ||
        (typeof currentUser.email === "string" && currentUser.email.trim())),
  );

  if (loginBtn) {
    if (isLoggedIn) {
      const label = getUserLabel(currentUser);
      const email =
        typeof currentUser.email === "string" ? currentUser.email.trim() : "";
      loginBtn.textContent = `👤 ${label}`;
      loginBtn.title = `Sesión iniciada como ${email || label}`;
      loginBtn.setAttribute("aria-label", `Cuenta: ${label}`);
    } else {
      loginBtn.textContent = "Login ♙";
      loginBtn.title = "Iniciar sesión o crear cuenta";
      loginBtn.setAttribute("aria-label", "Cuenta");
    }
  }

  if (sessionBox && sessionText) {
    if (isLoggedIn) {
      const name =
        typeof currentUser.name === "string" ? currentUser.name.trim() : "";
      const email =
        typeof currentUser.email === "string" ? currentUser.email.trim() : "";
      sessionText.textContent = name
        ? email
          ? `${name} (${email})`
          : name
        : email;
      sessionBox.classList.remove("hidden");
    } else {
      sessionText.textContent = "";
      sessionBox.classList.add("hidden");
    }
  }
}

function logoutUser() {
  currentUser = null;
  localStorage.removeItem("urban_user");
  updateAuthUI();
  closeModal("authModal");
  toast("Sesión cerrada");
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
document.getElementById("loginBtn")?.addEventListener("click", () => {
  updateAuthUI();
  openModal("authModal");
});
document.getElementById("logoutBtn")?.addEventListener("click", logoutUser);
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
  if (val === COUPON_CODE) {
    coupon = val;
    save();
    renderCart();
    checkoutSummary();
    toast("Cupón aplicado: 15% de descuento sobre el total de tus productos.");
  } else toast("Cupón no válido");
});
document.getElementById("checkoutBtn")?.addEventListener("click", () => {
  if (!cart.length) return toast("Agrega productos antes de pagar");
  applyUserToCheckout();
  updateDeliveryOptions();
  openModal("checkoutModal");
});
document.getElementById("clearCartBtn")?.addEventListener("click", clearCart);
document
  .querySelectorAll('input[name="deliveryMethod"]')
  .forEach((input) =>
    input.addEventListener("change", () => {
      saveCheckoutForm();
      updateDeliveryOptions();
      renderCart();
    }),
  );
document.getElementById("copyCoupon")?.addEventListener("click", () => {
  navigator.clipboard?.writeText(COUPON_CODE.toLowerCase());
  toast(`Cupón ${COUPON_CODE.toLowerCase()} copiado`);
});
document.getElementById("newsletterForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  e.target.reset();
  toast("¡Suscripción realizada!");
});
document.getElementById("searchInput")?.addEventListener("input", (e) => {
  const catalogInput = document.getElementById("catalogSearch");
  if (catalogInput) {
    catalogInput.value = e.target.value;
    catalogInput.dispatchEvent(new Event("input", { bubbles: true }));
  }
});
document.getElementById("searchInput")?.addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;
  e.preventDefault();
  const query = e.target.value.trim();
  const catalogInput = document.getElementById("catalogSearch");
  if (catalogInput) {
    catalogInput.value = query;
    document.getElementById("catalogo")?.scrollIntoView();
    catalogInput.dispatchEvent(new Event("input", { bubbles: true }));
    catalogInput.dispatchEvent(new Event("change", { bubbles: true }));
  } else {
    location.href = `index.html?q=${encodeURIComponent(query)}#catalogo`;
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
  const email = document.getElementById("loginEmail").value.trim();
  const previousName =
    currentUser &&
    typeof currentUser.email === "string" &&
    currentUser.email.toLowerCase() === email.toLowerCase()
      ? typeof currentUser.name === "string"
        ? currentUser.name.trim()
        : ""
      : "";
  currentUser = { ...(previousName ? { name: previousName } : {}), email };
  localStorage.setItem("urban_user", JSON.stringify(currentUser));
  updateAuthUI();
  applyUserToCheckout();
  closeModal("authModal");
  toast("Sesión iniciada");
});
document.getElementById("registerForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  currentUser = {
    name: document.getElementById("regName").value.trim(),
    email: document.getElementById("regEmail").value.trim(),
  };
  localStorage.setItem("urban_user", JSON.stringify(currentUser));
  updateAuthUI();
  applyUserToCheckout();
  closeModal("authModal");
  toast("Cuenta creada correctamente");
});
document.getElementById("checkoutForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!cart.length) return toast("Tu carrito está vacío");

  saveCheckoutForm();
  const deliveryMethod = getDeliveryMethod();
  const message = buildWhatsAppMessage(deliveryMethod);
  const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
  closeModal("checkoutModal");
  toast("Abriendo WhatsApp para coordinar tu pedido");
});

const couponInput = document.getElementById("couponInput");
if (couponInput && coupon) couponInput.value = coupon;

CHECKOUT_FIELDS.forEach((id) => {
  const field = document.getElementById(id);
  field?.addEventListener("input", saveCheckoutForm);
  field?.addEventListener("change", saveCheckoutForm);
});

async function startApp() {
  updateCounts();
  updateAuthUI();
  restoreCheckoutForm();
  renderCart();

  await loadCatalogData();
  initCatalog();
  initDetail();
  renderFavorites();
}

startApp();

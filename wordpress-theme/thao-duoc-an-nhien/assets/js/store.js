(function () {
  const CART_KEY = "tdan_wp_cart_v1";

  function formatVND(n) {
    return new Intl.NumberFormat("vi-VN").format(Number(n || 0)) + " ₫";
  }

  function getCart() {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    renderCartUI();
  }

  function showToast(msg) {
    const box = document.getElementById("tdan-toast-box");
    if (!box) return;
    const el = document.createElement("div");
    el.className = "bg-[#1B5E20] text-white px-4 py-3 rounded-xl shadow-lg text-sm font-medium";
    el.textContent = "✓ " + msg;
    box.appendChild(el);
    setTimeout(() => el.remove(), 3000);
  }

  function renderCartUI() {
    const cart = getCart();
    const totalQty = cart.reduce((s, i) => s + i.qty, 0);
    const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

    const badge = document.getElementById("tdan-cart-badge");
    if (badge) badge.textContent = String(totalQty);

    const drawerCount = document.getElementById("tdan-drawer-count");
    if (drawerCount) drawerCount.textContent = totalQty + " sản phẩm";

    const drawerSub = document.getElementById("tdan-drawer-subtotal");
    if (drawerSub) drawerSub.textContent = formatVND(subtotal);

    const drawerItems = document.getElementById("tdan-drawer-items");
    if (drawerItems) {
      if (cart.length === 0) {
        drawerItems.innerHTML = '<p class="text-center text-sm text-gray-500 py-10">Giỏ hàng đang trống.</p>';
      } else {
        drawerItems.innerHTML = cart
          .map(
            (item) => `
          <div class="flex gap-3 p-3 rounded-2xl border border-gray-100 bg-white">
            <img src="${item.image}" alt="" class="w-16 h-16 rounded-xl object-cover bg-[#F8FAF7] shrink-0" />
            <div class="flex-1 min-w-0">
              <a href="${item.url}" class="font-semibold text-sm text-gray-900 line-clamp-2 hover:text-[#1B5E20]">${item.name}</a>
              <div class="text-sm font-bold text-[#1B5E20] mt-1">${formatVND(item.price)}</div>
              <div class="flex items-center justify-between mt-2">
                <div class="inline-flex items-center border border-gray-200 rounded-lg bg-gray-50">
                  <button type="button" onclick="tdanUpdateQty(${item.id}, ${item.qty - 1})" class="px-2 py-1 text-xs font-bold">-</button>
                  <span class="px-2 text-xs font-bold">${item.qty}</span>
                  <button type="button" onclick="tdanUpdateQty(${item.id}, ${item.qty + 1})" class="px-2 py-1 text-xs font-bold">+</button>
                </div>
                <button type="button" onclick="tdanRemoveItem(${item.id})" class="text-xs text-red-500 hover:underline">Xóa</button>
              </div>
            </div>
          </div>`
          )
          .join("");
      }
    }

    // Also trigger custom event for /gio-hang and /thanh-toan pages
    window.dispatchEvent(new CustomEvent("tdan-cart-updated", { detail: { cart, subtotal, totalQty } }));
  }

  window.tdanAddToCart = function (product, qty, openDrawer) {
    const cart = getCart();
    const existing = cart.find((i) => Number(i.id) === Number(product.id));
    if (existing) {
      existing.qty += qty || 1;
    } else {
      cart.push({ ...product, qty: qty || 1 });
    }
    saveCart(cart);
    showToast('Đã thêm "' + product.name + '" vào giỏ hàng');
    if (openDrawer) window.tdanOpenCart();
  };

  window.tdanUpdateQty = function (id, qty) {
    let cart = getCart();
    if (qty <= 0) {
      cart = cart.filter((i) => Number(i.id) !== Number(id));
    } else {
      cart = cart.map((i) => (Number(i.id) === Number(id) ? { ...i, qty } : i));
    }
    saveCart(cart);
  };

  window.tdanRemoveItem = function (id) {
    const cart = getCart().filter((i) => Number(i.id) !== Number(id));
    saveCart(cart);
    showToast("Đã xóa sản phẩm khỏi giỏ hàng");
  };

  window.tdanClearCart = function () {
    saveCart([]);
  };

  window.tdanGetCart = getCart;
  window.tdanFormatVND = formatVND;

  window.tdanOpenCart = function () {
    const el = document.getElementById("tdan-cart-drawer");
    if (el) el.classList.remove("hidden");
  };

  window.tdanCloseCart = function () {
    const el = document.getElementById("tdan-cart-drawer");
    if (el) el.classList.add("hidden");
  };

  document.addEventListener("DOMContentLoaded", renderCartUI);
})();

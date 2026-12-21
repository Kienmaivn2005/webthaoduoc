<?php
/*
Template Name: Giỏ hàng
*/
get_header();
?>
<div class="max-w-7xl mx-auto px-4 py-8">
  <h1 class="text-2xl sm:text-3xl font-extrabold text-[#1B5E20] mb-6">Giỏ Hàng Của Bạn</h1>
  <div id="tdan-cart-page-container" class="bg-white rounded-3xl border border-emerald-100 p-6 shadow-xs"></div>
</div>
<script>
(function () {
  function renderCartPage() {
    const box = document.getElementById("tdan-cart-page-container");
    if (!box || !window.tdanGetCart) return;
    const cart = window.tdanGetCart();
    if (cart.length === 0) {
      box.innerHTML = '<div class="text-center py-10"><p class="text-gray-600 mb-4">Giỏ hàng đang trống.</p><a href="<?= esc_url(get_post_type_archive_link('san-pham') ?: home_url('/san-pham/')) ?>" class="px-6 py-3 rounded-xl bg-[#1B5E20] text-white font-semibold text-sm">Tiếp tục mua sắm</a></div>';
      return;
    }
    const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const ship = subtotal >= 500000 ? 0 : 30000;
    box.innerHTML = `
      <div class="space-y-4 mb-6">
        ${cart.map(i => `
          <div class="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 pb-4">
            <div class="flex items-center gap-3">
              <img src="${i.image}" class="w-16 h-16 rounded-xl object-cover bg-[#F8FAF7]" />
              <div>
                <a href="${i.url}" class="font-bold text-gray-900 hover:text-[#1B5E20]">${i.name}</a>
                <p class="text-sm text-[#1B5E20] font-semibold">${window.tdanFormatVND(i.price)}</p>
              </div>
            </div>
            <div class="flex items-center gap-4">
              <div class="inline-flex border rounded-xl">
                <button type="button" onclick="tdanUpdateQty(${i.id}, ${i.qty - 1})" class="px-3 py-1.5 font-bold">-</button>
                <span class="px-3 py-1.5 font-bold">${i.qty}</span>
                <button type="button" onclick="tdanUpdateQty(${i.id}, ${i.qty + 1})" class="px-3 py-1.5 font-bold">+</button>
              </div>
              <span class="font-bold min-w-[90px] text-right">${window.tdanFormatVND(i.price * i.qty)}</span>
              <button type="button" onclick="tdanRemoveItem(${i.id})" class="text-xs text-red-500 hover:underline">Xóa</button>
            </div>
          </div>
        `).join("")}
      </div>
      <div class="flex flex-wrap items-center justify-between gap-4 pt-2">
        <div class="text-sm text-gray-600 space-y-1">
          <p>Tạm tính: <strong>${window.tdanFormatVND(subtotal)}</strong></p>
          <p>Phí vận chuyển: <strong>${ship === 0 ? "Miễn phí" : window.tdanFormatVND(ship)}</strong></p>
          <p class="text-lg text-[#1B5E20] font-extrabold">Tổng cộng: ${window.tdanFormatVND(subtotal + ship)}</p>
        </div>
        <a href="<?= esc_url(home_url('/thanh-toan/')) ?>" class="px-7 py-3.5 rounded-xl bg-[#1B5E20] hover:bg-[#2E7D32] text-white font-bold text-sm">Tiến hành thanh toán →</a>
      </div>
    `;
  }
  document.addEventListener("DOMContentLoaded", renderCartPage);
  window.addEventListener("tdan-cart-updated", renderCartPage);
})();
</script>
<?php get_footer(); ?>

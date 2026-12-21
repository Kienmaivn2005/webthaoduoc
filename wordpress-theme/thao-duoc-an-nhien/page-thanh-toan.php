<?php
/*
Template Name: Thanh toán
*/
get_header();
?>
<div class="max-w-6xl mx-auto px-4 py-8">
  <h1 class="text-2xl sm:text-3xl font-extrabold text-[#1B5E20] mb-6">Thanh Toán Đơn Hàng</h1>

  <div id="tdan-checkout-success" class="hidden bg-white rounded-3xl border border-emerald-200 p-8 text-center shadow-lg max-w-xl mx-auto space-y-4">
    <div class="text-4xl">✅</div>
    <h2 class="text-2xl font-extrabold text-[#1B5E20]">Đặt Hàng Thành Công!</h2>
    <p class="text-sm text-gray-600">Mã đơn hàng của bạn: <strong id="tdan-order-code" class="text-[#E65100]"></strong>. Nhân viên Thảo Dược An Nhiên sẽ liên hệ xác nhận trong ít phút.</p>
    <a href="<?= esc_url(home_url('/')) ?>" class="inline-block px-6 py-3 rounded-xl bg-[#1B5E20] text-white font-semibold text-sm">Về trang chủ</a>
  </div>

  <form id="tdan-checkout-form" class="grid grid-cols-1 lg:grid-cols-12 gap-8">
    <div class="lg:col-span-7 bg-white rounded-3xl border border-emerald-100 p-6 shadow-xs space-y-4">
      <h2 class="font-bold text-lg text-gray-900">1. Thông tin người nhận</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input type="text" id="co-name" required placeholder="Họ và tên *" class="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm" />
        <input type="tel" id="co-phone" required placeholder="Số điện thoại *" class="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm" />
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <input type="text" required placeholder="Tỉnh / Thành phố *" value="Đắk Lắk" class="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm" />
        <input type="text" required placeholder="Quận / Huyện *" value="TP. Buôn Ma Thuột" class="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm" />
        <input type="text" required placeholder="Phường / Xã *" value="Phường Tân Lợi" class="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm" />
      </div>
      <input type="text" required placeholder="Địa chỉ cụ thể (Số nhà, tên đường) *" class="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm" />
      <textarea rows="2" placeholder="Ghi chú đơn hàng..." class="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm"></textarea>

      <h2 class="font-bold text-lg text-gray-900 pt-3">2. Phương thức thanh toán</h2>
      <label class="flex items-center gap-3 p-3.5 rounded-2xl border border-emerald-200 bg-emerald-50/40 cursor-pointer">
        <input type="radio" name="pay" value="COD" checked class="accent-[#1B5E20]" />
        <span class="text-sm font-semibold">COD - Thanh toán khi nhận hàng</span>
      </label>
      <label class="flex items-center gap-3 p-3.5 rounded-2xl border border-gray-200 cursor-pointer">
        <input type="radio" name="pay" value="VIETQR" class="accent-[#1B5E20]" />
        <span class="text-sm font-semibold">Chuyển khoản ngân hàng / VietQR</span>
      </label>
    </div>

    <div class="lg:col-span-5 bg-white rounded-3xl border border-emerald-100 p-6 shadow-xs space-y-4 h-fit">
      <h2 class="font-bold text-lg text-gray-900 border-b border-gray-100 pb-3">Tóm tắt đơn hàng</h2>
      <div id="tdan-co-items" class="space-y-2 text-sm"></div>
      <div class="border-t border-gray-100 pt-3 space-y-1.5 text-sm">
        <div class="flex justify-between"><span>Tạm tính:</span><strong id="tdan-co-sub">0 ₫</strong></div>
        <div class="flex justify-between"><span>Phí vận chuyển:</span><strong id="tdan-co-ship">0 ₫</strong></div>
        <div class="flex justify-between text-lg text-[#1B5E20] font-extrabold pt-2 border-t"><span>Tổng cộng:</span><span id="tdan-co-total">0 ₫</span></div>
      </div>
      <button type="submit" class="w-full py-4 rounded-xl bg-[#E65100] hover:bg-[#D32F2F] text-white font-bold text-base cursor-pointer">
        Xác nhận đặt hàng
      </button>
    </div>
  </form>
</div>
<script>
(function () {
  function renderSummary() {
    if (!window.tdanGetCart) return;
    const cart = window.tdanGetCart();
    const sub = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const ship = (sub >= 500000 || sub === 0) ? 0 : 30000;
    document.getElementById("tdan-co-items").innerHTML = cart.map(i => `<div class="flex justify-between"><span>${i.name} × ${i.qty}</span><strong>${window.tdanFormatVND(i.price * i.qty)}</strong></div>`).join("") || "<p class='text-gray-500'>Giỏ hàng trống</p>";
    document.getElementById("tdan-co-sub").textContent = window.tdanFormatVND(sub);
    document.getElementById("tdan-co-ship").textContent = ship === 0 ? "Miễn phí" : window.tdanFormatVND(ship);
    document.getElementById("tdan-co-total").textContent = window.tdanFormatVND(sub + ship);
  }
  document.addEventListener("DOMContentLoaded", renderSummary);
  document.getElementById("tdan-checkout-form").addEventListener("submit", function (e) {
    e.preventDefault();
    const code = "TDAN-" + Math.floor(100000 + Math.random() * 900000);
    document.getElementById("tdan-order-code").textContent = code;
    document.getElementById("tdan-checkout-form").classList.add("hidden");
    document.getElementById("tdan-checkout-success").classList.remove("hidden");
    if (window.tdanClearCart) window.tdanClearCart();
  });
})();
</script>
<?php get_footer(); ?>

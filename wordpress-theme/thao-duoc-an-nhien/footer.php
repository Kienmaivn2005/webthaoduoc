</main>

<footer class="mt-16">
  <!-- Disclaimer pháp lý bắt buộc -->
  <div class="bg-amber-50 border-y border-amber-200 py-3.5 px-4">
    <div class="max-w-7xl mx-auto text-center text-xs sm:text-sm font-semibold text-amber-900">
      ⚠️ Các sản phẩm trên website không phải là thuốc và không có tác dụng thay thế thuốc chữa bệnh!
    </div>
  </div>

  <!-- Main Footer -->
  <div class="bg-[#143D18] text-emerald-50">
    <div class="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      <div class="space-y-3">
        <h3 class="font-extrabold text-base text-white">🌿 THẢO DƯỢC AN NHIÊN</h3>
        <p class="text-xs text-emerald-200">Chăm Sóc Cơ Thể, Nuôi Dưỡng Tâm Hồn</p>
        <p class="text-xs sm:text-sm text-emerald-100/80">
          Chuyên cung cấp sản phẩm thảo dược hỗ trợ sức khỏe, làm đẹp chính hãng 100%, nguồn gốc xuất xứ minh bạch.
        </p>
        <div class="space-y-1.5 text-xs sm:text-sm pt-1">
          <p>📍 17A Hà Huy Tập, Phường Tân Lợi, TP. Buôn Ma Thuột</p>
          <p>📞 <a href="tel:0385848491" class="font-bold hover:underline">0385848491</a></p>
          <p>✉️ <a href="mailto:cskh@thaoduocannhien.com" class="hover:underline">cskh@thaoduocannhien.com</a></p>
        </div>
      </div>

      <div>
        <h4 class="font-bold text-white text-sm uppercase mb-4">Danh mục nổi bật</h4>
        <ul class="space-y-2 text-sm text-emerald-100/85">
          <?php
          $cats = get_terms(['taxonomy' => 'danh-muc-san-pham', 'hide_empty' => false, 'number' => 6]);
          if (!is_wp_error($cats) && !empty($cats)):
            foreach ($cats as $cat):
          ?>
            <li><a href="<?= esc_url(get_term_link($cat)) ?>" class="hover:text-white hover:underline"><?= esc_html($cat->name) ?></a></li>
          <?php endforeach; endif; ?>
        </ul>
      </div>

      <div>
        <h4 class="font-bold text-white text-sm uppercase mb-4">Liên kết nhanh</h4>
        <ul class="space-y-2 text-sm text-emerald-100/85">
          <li><a href="<?= esc_url(get_post_type_archive_link('san-pham') ?: home_url('/san-pham/')) ?>" class="hover:text-white hover:underline">Cửa hàng sản phẩm</a></li>
          <li><a href="<?= esc_url(home_url('/gio-hang/')) ?>" class="hover:text-white hover:underline">Giỏ hàng</a></li>
          <li><a href="<?= esc_url(home_url('/thanh-toan/')) ?>" class="hover:text-white hover:underline">Thanh toán</a></li>
          <li><a href="<?= esc_url(home_url('/gioi-thieu/')) ?>" class="hover:text-white hover:underline">Giới thiệu</a></li>
          <li><a href="<?= esc_url(home_url('/lien-he/')) ?>" class="hover:text-white hover:underline">Liên hệ</a></li>
        </ul>
      </div>

      <div>
        <h4 class="font-bold text-white text-sm uppercase mb-4">Thanh toán &amp; Theo dõi MXH</h4>
        <div class="bg-white/10 rounded-xl p-3.5 mb-4 text-xs space-y-1.5">
          <p class="font-bold text-white">Phương thức thanh toán</p>
          <p>• Thanh toán khi nhận hàng (COD)</p>
          <p>• Chuyển khoản ngân hàng / VietQR</p>
        </div>
        <p class="text-xs font-semibold text-emerald-200 mb-2">Theo dõi MXH:</p>
        <div class="flex flex-wrap gap-2">
          <a href="https://zalo.me/0385848491" target="_blank" rel="noopener" class="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold">Zalo</a>
          <a href="https://facebook.com" target="_blank" rel="noopener" class="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold">Facebook</a>
          <a href="https://youtube.com" target="_blank" rel="noopener" class="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold">YouTube</a>
          <a href="https://tiktok.com" target="_blank" rel="noopener" class="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold">TikTok</a>
        </div>
      </div>
    </div>

    <div class="border-t border-white/10 py-4 px-4 text-center text-xs text-emerald-200/80">
      © 2026 Thảo Dược An Nhiên. Bảo lưu mọi quyền.
    </div>
  </div>
</footer>

<!-- Mini Cart Drawer -->
<div id="tdan-cart-drawer" class="hidden fixed inset-0 z-50 flex justify-end">
  <div class="fixed inset-0 bg-black/45" onclick="tdanCloseCart()"></div>
  <div class="relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
    <div class="px-5 py-4 border-b border-gray-100 flex items-center justify-between bg-[#F8FAF7]">
      <div>
        <h2 class="font-bold text-gray-900">Giỏ hàng của bạn</h2>
        <p id="tdan-drawer-count" class="text-xs text-gray-500">0 sản phẩm</p>
      </div>
      <button type="button" onclick="tdanCloseCart()" class="p-2 rounded-xl hover:bg-gray-200 text-gray-600">✕</button>
    </div>
    <div id="tdan-drawer-items" class="flex-1 overflow-y-auto p-5 space-y-3"></div>
    <div class="p-5 border-t border-gray-100 bg-[#F8FAF7] space-y-3">
      <div class="flex justify-between items-center">
        <span class="text-sm text-gray-600">Tạm tính:</span>
        <span id="tdan-drawer-subtotal" class="text-lg font-bold text-[#1B5E20]">0 ₫</span>
      </div>
      <div class="grid grid-cols-2 gap-3">
        <a href="<?= esc_url(home_url('/gio-hang/')) ?>" class="py-3 px-4 rounded-xl border border-[#1B5E20] text-[#1B5E20] font-semibold text-sm text-center hover:bg-emerald-50">Xem giỏ hàng</a>
        <a href="<?= esc_url(home_url('/thanh-toan/')) ?>" class="py-3 px-4 rounded-xl bg-[#1B5E20] text-white font-semibold text-sm text-center hover:bg-[#2E7D32]">Đặt hàng ngay</a>
      </div>
    </div>
  </div>
</div>

<!-- Floating Contact Buttons -->
<div class="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-2.5">
  <a href="https://zalo.me/0385848491" target="_blank" rel="noopener" class="bg-[#0068FF] text-white px-3.5 py-2.5 rounded-full shadow-lg text-xs font-bold hover:scale-105 transition-transform">
    💬 Zalo Tư Vấn
  </a>
  <a href="https://facebook.com" target="_blank" rel="noopener" class="bg-[#1877F2] text-white px-3.5 py-2.5 rounded-full shadow-lg text-xs font-bold hover:scale-105 transition-transform">
    📘 Facebook
  </a>
  <a href="tel:0385848491" class="bg-[#E65100] text-white px-4 py-3 rounded-full shadow-lg text-xs sm:text-sm font-bold hover:scale-105 transition-transform">
    📞 0385.848.491
  </a>
</div>

<!-- Toast Container -->
<div id="tdan-toast-box" class="fixed bottom-5 left-4 z-50 flex flex-col gap-2 max-w-sm"></div>

<?php wp_footer(); ?>
</body>
</html>

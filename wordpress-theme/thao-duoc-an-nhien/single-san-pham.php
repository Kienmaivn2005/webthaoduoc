<?php
get_header();
while (have_posts()): the_post();
$p = tdan_get_product_data(get_the_ID());
$saved = max(0, $p['original_price'] - $p['sale_price']);
$json = esc_attr(wp_json_encode([
    'id'    => $p['id'],
    'name'  => $p['title'],
    'price' => $p['sale_price'],
    'image' => $p['image'],
    'url'   => $p['url'],
]));
?>

<div class="max-w-7xl mx-auto px-4 py-8">
  <div class="bg-white rounded-3xl border border-emerald-100 p-5 sm:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8">
    <!-- Image -->
    <div class="lg:col-span-5">
      <div class="relative aspect-square rounded-2xl overflow-hidden bg-[#F8FAF7] border border-emerald-100">
        <img src="<?= esc_url($p['image']) ?>" alt="<?= esc_attr($p['title']) ?>" class="w-full h-full object-cover" />
        <?php if ($p['discount'] > 0): ?>
          <span class="absolute top-4 left-4 bg-[#E65100] text-white text-xs font-bold px-3 py-1 rounded-full">
            -<?= intval($p['discount']) ?>%
          </span>
        <?php endif; ?>
      </div>
    </div>

    <!-- Info -->
    <div class="lg:col-span-7 flex flex-col">
      <div class="flex flex-wrap items-center gap-2.5 mb-2">
        <span class="text-xs font-bold uppercase px-2.5 py-1 rounded-full bg-emerald-50 text-[#1B5E20]"><?= esc_html($p['brand']) ?></span>
        <span class="text-xs text-gray-500">Mã SP: <?= esc_html($p['sku']) ?></span>
        <span class="text-xs font-semibold text-[#2E7D32]">✓ Còn hàng</span>
      </div>

      <h1 class="text-xl sm:text-3xl font-extrabold text-gray-900 leading-snug mb-3"><?= esc_html($p['title']) ?></h1>
      <p class="text-sm text-gray-600 mb-4">Xuất xứ: <strong><?= esc_html($p['origin']) ?></strong> • Danh mục: <strong><?= esc_html($p['cat_name']) ?></strong></p>

      <div class="bg-[#F8FAF7] rounded-2xl p-4 sm:p-5 border border-emerald-100 mb-5 flex flex-wrap items-baseline gap-3">
        <span class="text-2xl sm:text-3xl font-extrabold text-[#1B5E20]"><?= esc_html(tdan_format_vnd($p['sale_price'])) ?></span>
        <?php if ($p['original_price'] > $p['sale_price']): ?>
          <span class="text-base text-gray-400 line-through"><?= esc_html(tdan_format_vnd($p['original_price'])) ?></span>
        <?php endif; ?>
        <?php if ($saved > 0): ?>
          <span class="px-2.5 py-1 rounded-lg bg-orange-100 text-[#E65100] text-xs font-bold">Tiết kiệm <?= esc_html(tdan_format_vnd($saved)) ?></span>
        <?php endif; ?>
      </div>

      <p class="text-sm sm:text-base text-gray-600 leading-relaxed mb-6"><?= esc_html($p['short_desc']) ?></p>

      <div class="flex flex-wrap gap-3 mb-6">
        <button
          type="button"
          onclick='tdanAddToCart(<?= $json ?>, 1, true)'
          class="flex-1 min-w-[180px] py-3.5 px-6 rounded-xl bg-[#E8F5E9] hover:bg-[#1B5E20] text-[#1B5E20] hover:text-white font-bold text-sm sm:text-base transition-colors cursor-pointer"
        >
          🛒 Thêm vào giỏ hàng
        </button>
        <button
          type="button"
          onclick='tdanAddToCart(<?= $json ?>, 1, false); window.location.href="<?= esc_url(home_url('/thanh-toan/')) ?>";'
          class="flex-1 min-w-[180px] py-3.5 px-6 rounded-xl bg-[#E65100] hover:bg-[#D32F2F] text-white font-bold text-sm sm:text-base shadow-md transition-colors cursor-pointer"
        >
          ⚡ Mua ngay
        </button>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-5 border-t border-gray-100 text-xs text-gray-600">
        <div>🛡️ Chính hãng 100%</div>
        <div>🚚 Giao hàng nhanh 1–4 ngày</div>
        <div>🔄 Đổi trả miễn phí 7 ngày</div>
      </div>
    </div>
  </div>

  <!-- Details -->
  <div class="mt-8 bg-white rounded-3xl border border-emerald-100 p-6 sm:p-8 shadow-xs space-y-6">
    <div>
      <h2 class="font-bold text-lg text-[#1B5E20] mb-2">Mô tả chi tiết</h2>
      <div class="text-sm sm:text-base text-gray-700 leading-relaxed"><?php the_content(); ?></div>
    </div>
    <div class="border-t border-gray-100 pt-5">
      <h2 class="font-bold text-lg text-[#1B5E20] mb-2">Thành phần &amp; Công dụng</h2>
      <p class="text-sm sm:text-base text-gray-700"><?= esc_html($p['ingredients']) ?></p>
    </div>
    <div class="border-t border-gray-100 pt-5">
      <h2 class="font-bold text-lg text-[#1B5E20] mb-2">Hướng dẫn sử dụng</h2>
      <p class="text-sm sm:text-base text-gray-700"><?= esc_html($p['usage']) ?></p>
    </div>
  </div>
</div>

<?php
endwhile;
get_footer();

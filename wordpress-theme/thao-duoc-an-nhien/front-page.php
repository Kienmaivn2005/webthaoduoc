<?php get_header(); ?>

<div class="pb-8">
  <!-- 1. Hero Banner -->
  <section class="max-w-7xl mx-auto px-4 pt-5">
    <div class="rounded-3xl overflow-hidden bg-gradient-to-r from-[#1B5E20] via-[#256D29] to-[#2E7D32] text-white shadow-xl">
      <div class="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 px-6 py-10 sm:px-12 sm:py-14">
        <div class="lg:col-span-7 space-y-5">
          <span class="inline-block px-3.5 py-1.5 rounded-full bg-white/15 text-xs font-bold uppercase text-emerald-100">
            ✨ ƯU ĐÃI ĐỘC QUYỀN MÙA MỚI
          </span>
          <h1 class="text-2xl sm:text-4xl lg:text-[42px] font-extrabold leading-tight">
            Bột Cacao Giảm Cân &amp; Combo Thảo Dược Chính Hãng
          </h1>
          <p class="text-sm sm:text-base text-emerald-50/90 max-w-xl leading-relaxed">
            Hỗ trợ kiểm soát cân nặng an toàn, thanh lọc cơ thể từ thảo mộc tự nhiên. Giảm ngay đến 35% khi đặt mua trọn bộ trong hôm nay.
          </p>
          <div class="flex flex-wrap gap-3 pt-2">
            <a href="<?= esc_url(get_post_type_archive_link('san-pham') ?: home_url('/san-pham/')) ?>" class="px-6 py-3.5 rounded-xl bg-[#E65100] hover:bg-[#F57C00] text-white font-bold text-sm sm:text-base shadow-lg">
              Mua ngay →
            </a>
            <a href="<?= esc_url(home_url('/lien-he/')) ?>" class="px-6 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm sm:text-base">
              Tư vấn miễn phí
            </a>
          </div>
        </div>
        <div class="lg:col-span-5 flex justify-center">
          <div class="relative w-64 h-64 sm:w-80 sm:h-80 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/25 bg-white">
            <img src="<?= esc_url(TDAN_URI . '/assets/images/hero-cacao.svg') ?>" alt="Thảo Dược An Nhiên" class="w-full h-full object-cover" />
            <span class="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#E65100] text-white text-xs font-extrabold">
              Giảm đến 35%
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 2. 8 Danh mục nổi bật -->
  <?php
  $cat_images = [
    'ho-tro-giam-can'       => 'cat-giam-can.svg',
    'ho-tro-tang-can'       => 'cat-tang-can.svg',
    'ho-tro-dep-da'         => 'cat-dep-da.svg',
    'ho-tro-suc-khoe'       => 'cat-suc-khoe.svg',
    'cham-soc-da-mat'       => 'cat-da-mat.svg',
    'cham-soc-da-toan-than' => 'cat-toan-than.svg',
    'trang-diem'            => 'cat-trang-diem.svg',
    'cham-soc-toc'          => 'cat-toc.svg',
  ];
  $cats = get_terms(['taxonomy' => 'danh-muc-san-pham', 'hide_empty' => false]);
  ?>
  <section class="max-w-7xl mx-auto px-4 pt-10 pb-6">
    <div class="text-center mb-7">
      <h2 class="text-xl sm:text-2xl font-extrabold text-[#1B5E20]">Danh Mục Sản Phẩm Nổi Bật</h2>
      <p class="text-sm text-gray-500 mt-1">Lựa chọn giải pháp chăm sóc sức khỏe &amp; sắc đẹp phù hợp nhất với bạn</p>
    </div>
    <div class="grid grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-5">
      <?php if (!is_wp_error($cats) && !empty($cats)): foreach ($cats as $cat):
        $img = $cat_images[$cat->slug] ?? 'cat-suc-khoe.svg';
      ?>
        <a href="<?= esc_url(get_term_link($cat)) ?>" class="group flex flex-col items-center text-center p-2 rounded-2xl hover:bg-white hover:shadow-md transition-all">
          <div class="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-emerald-100 group-hover:border-[#1B5E20] shadow-sm mb-2.5 bg-white">
            <img src="<?= esc_url(TDAN_URI . '/assets/images/' . $img) ?>" alt="<?= esc_attr($cat->name) ?>" class="w-full h-full object-cover" />
          </div>
          <span class="text-xs sm:text-[13px] font-bold text-gray-800 group-hover:text-[#1B5E20] leading-tight">
            <?= esc_html($cat->name) ?>
          </span>
        </a>
      <?php endforeach; endif; ?>
    </div>
  </section>

  <!-- 3. Trust Badges -->
  <section class="max-w-7xl mx-auto px-4 py-6">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div class="flex items-center gap-4 bg-white p-5 rounded-2xl border border-emerald-100 shadow-xs">
        <div class="w-12 h-12 rounded-2xl bg-[#E8F5E9] text-[#1B5E20] flex items-center justify-center text-xl shrink-0">🛡️</div>
        <div>
          <h3 class="font-bold text-gray-900 text-sm sm:text-base">Sản phẩm chính hãng 100%</h3>
          <p class="text-xs text-gray-500 mt-0.5">Nguồn gốc xuất xứ minh bạch, cam kết hoàn tiền nếu phát hiện hàng giả.</p>
        </div>
      </div>
      <div class="flex items-center gap-4 bg-white p-5 rounded-2xl border border-emerald-100 shadow-xs">
        <div class="w-12 h-12 rounded-2xl bg-[#E8F5E9] text-[#1B5E20] flex items-center justify-center text-xl shrink-0">🚚</div>
        <div>
          <h3 class="font-bold text-gray-900 text-sm sm:text-base">Giao hàng nhanh chóng</h3>
          <p class="text-xs text-gray-500 mt-0.5">Ship COD toàn quốc 1–4 ngày, miễn phí vận chuyển đơn từ 500.000đ.</p>
        </div>
      </div>
      <div class="flex items-center gap-4 bg-white p-5 rounded-2xl border border-emerald-100 shadow-xs">
        <div class="w-12 h-12 rounded-2xl bg-[#E8F5E9] text-[#1B5E20] flex items-center justify-center text-xl shrink-0">💳</div>
        <div>
          <h3 class="font-bold text-gray-900 text-sm sm:text-base">Thanh toán dễ dàng &amp; linh hoạt</h3>
          <p class="text-xs text-gray-500 mt-0.5">Kiểm tra hàng trước khi thanh toán (COD) hoặc chuyển khoản VietQR.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- 4. Hot Deals -->
  <?php
  $hot_q = new WP_Query([
    'post_type'      => 'san-pham',
    'posts_per_page' => 4,
    'meta_key'       => '_tdan_hot_deal',
    'meta_value'     => '1',
  ]);
  if ($hot_q->have_posts()):
  ?>
  <section class="max-w-7xl mx-auto px-4 py-8">
    <div class="bg-gradient-to-br from-orange-50 via-amber-50/70 to-white rounded-3xl border border-orange-200/70 p-5 sm:p-8 shadow-sm">
      <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h2 class="text-xl sm:text-2xl font-extrabold text-[#E65100]">🔥 KHUYẾN MÃI HẤP DẪN — HOT DEALS</h2>
          <p class="text-xs sm:text-sm text-gray-600">Ưu đãi giá sốc hôm nay dành riêng cho khách hàng Thảo Dược An Nhiên</p>
        </div>
        <a href="<?= esc_url(get_post_type_archive_link('san-pham')) ?>" class="text-sm font-bold text-white bg-[#E65100] hover:bg-[#D32F2F] px-4 py-2.5 rounded-xl">
          Xem tất cả →
        </a>
      </div>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        <?php while ($hot_q->have_posts()): $hot_q->the_post(); tdan_render_product_card(get_the_ID()); endwhile; wp_reset_postdata(); ?>
      </div>
    </div>
  </section>
  <?php endif; ?>

  <!-- 5. Sản phẩm theo từng danh mục -->
  <?php
  $sections = [
    'ho-tro-giam-can'       => 'Hỗ Trợ Giảm Cân',
    'cham-soc-da-mat'       => 'Chăm Sóc Da Mặt',
    'ho-tro-suc-khoe'       => 'Hỗ Trợ Sức Khỏe',
    'ho-tro-dep-da'         => 'Hỗ Trợ Đẹp Da',
    'ho-tro-tang-can'       => 'Hỗ Trợ Tăng Cân',
    'cham-soc-da-toan-than' => 'Chăm Sóc Da Toàn Thân',
  ];
  foreach ($sections as $slug => $title):
    $q = new WP_Query([
      'post_type'      => 'san-pham',
      'posts_per_page' => 4,
      'tax_query'      => [['taxonomy' => 'danh-muc-san-pham', 'field' => 'slug', 'terms' => $slug]],
    ]);
    if ($q->have_posts()):
      $term = get_term_by('slug', $slug, 'danh-muc-san-pham');
  ?>
  <section class="max-w-7xl mx-auto px-4 py-8">
    <div class="flex items-end justify-between gap-4 mb-6">
      <h2 class="text-xl sm:text-2xl font-extrabold text-[#1B5E20]"><?= esc_html($title) ?></h2>
      <?php if ($term): ?>
        <a href="<?= esc_url(get_term_link($term)) ?>" class="text-sm font-bold text-[#1B5E20] bg-emerald-50 hover:bg-emerald-100 px-4 py-2 rounded-xl">
          Xem tất cả →
        </a>
      <?php endif; ?>
    </div>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
      <?php while ($q->have_posts()): $q->the_post(); tdan_render_product_card(get_the_ID()); endwhile; wp_reset_postdata(); ?>
    </div>
  </section>
  <?php endif; endforeach; ?>

  <!-- 6. Tin tức mới nhất -->
  <?php
  $blog_q = new WP_Query(['post_type' => 'post', 'posts_per_page' => 4]);
  if ($blog_q->have_posts()):
  ?>
  <section class="max-w-7xl mx-auto px-4 py-10">
    <div class="flex items-end justify-between gap-4 mb-6">
      <div>
        <h2 class="text-xl sm:text-2xl font-extrabold text-[#1B5E20]">Tin Tức &amp; Cẩm Nang Sức Khỏe</h2>
        <p class="text-sm text-gray-500 mt-1">Review sản phẩm thực tế &amp; bí quyết làm đẹp tự nhiên</p>
      </div>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      <?php while ($blog_q->have_posts()): $blog_q->the_post(); ?>
        <a href="<?php the_permalink(); ?>" class="group bg-white rounded-2xl border border-emerald-100 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col">
          <div class="aspect-[16/10] bg-[#F8FAF7] overflow-hidden">
            <?php if (has_post_thumbnail()): ?>
              <?php the_post_thumbnail('medium_large', ['class' => 'w-full h-full object-cover']); ?>
            <?php else: ?>
              <img src="<?= esc_url(TDAN_URI . '/assets/images/blog-kian-pee-wan.svg') ?>" alt="<?php the_title_attribute(); ?>" class="w-full h-full object-cover" />
            <?php endif; ?>
          </div>
          <div class="p-4 flex-1 flex flex-col">
            <h3 class="font-bold text-gray-900 text-sm sm:text-base line-clamp-2 group-hover:text-[#1B5E20] mb-2">
              <?php the_title(); ?>
            </h3>
            <p class="text-xs text-gray-500 line-clamp-2 mb-3"><?= esc_html(get_the_excerpt()); ?></p>
            <span class="mt-auto text-[11px] text-gray-400"><?= get_the_date('d/m/Y'); ?></span>
          </div>
        </a>
      <?php endwhile; wp_reset_postdata(); ?>
    </div>
  </section>
  <?php endif; ?>
</div>

<?php get_footer(); ?>

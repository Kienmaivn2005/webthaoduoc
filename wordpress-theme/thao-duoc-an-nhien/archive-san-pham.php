<?php get_header(); ?>

<div class="max-w-7xl mx-auto px-4 py-8">
  <div class="bg-white rounded-2xl border border-emerald-100 p-6 mb-6 shadow-xs">
    <h1 class="text-2xl sm:text-3xl font-extrabold text-[#1B5E20]">
      <?php
      if (is_tax('danh-muc-san-pham')) {
          single_term_title();
      } else {
          echo 'Cửa Hàng Thảo Dược An Nhiên';
      }
      ?>
    </h1>
    <p class="text-sm text-gray-500 mt-1">Sản phẩm thảo dược hỗ trợ sức khỏe &amp; làm đẹp chính hãng 100%</p>
  </div>

  <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
    <!-- Sidebar -->
    <aside class="lg:col-span-3">
      <div class="bg-white rounded-2xl border border-emerald-100 p-5 shadow-xs space-y-3">
        <h2 class="font-bold text-gray-900 border-b border-gray-100 pb-2">Danh mục sản phẩm</h2>
        <div class="space-y-1.5">
          <a href="<?= esc_url(get_post_type_archive_link('san-pham')) ?>" class="block px-3 py-2 rounded-xl text-sm font-medium hover:bg-emerald-50 text-gray-700">
            Tất cả sản phẩm
          </a>
          <?php
          $cats = get_terms(['taxonomy' => 'danh-muc-san-pham', 'hide_empty' => false]);
          if (!is_wp_error($cats) && !empty($cats)):
            foreach ($cats as $cat):
              $active = is_tax('danh-muc-san-pham', $cat->slug);
          ?>
            <a href="<?= esc_url(get_term_link($cat)) ?>" class="block px-3 py-2 rounded-xl text-sm font-medium <?= $active ? 'bg-[#1B5E20] text-white' : 'hover:bg-emerald-50 text-gray-700' ?>">
              <?= esc_html($cat->name) ?>
            </a>
          <?php endforeach; endif; ?>
        </div>
      </div>
    </aside>

    <!-- Grid -->
    <div class="lg:col-span-9">
      <?php if (have_posts()): ?>
        <div class="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
          <?php while (have_posts()): the_post(); tdan_render_product_card(get_the_ID()); endwhile; ?>
        </div>
        <div class="mt-8"><?php the_posts_pagination(); ?></div>
      <?php else: ?>
        <div class="bg-white rounded-2xl border border-emerald-100 p-10 text-center text-gray-600">
          Chưa có sản phẩm nào trong danh mục này.
        </div>
      <?php endif; ?>
    </div>
  </div>
</div>

<?php get_footer(); ?>

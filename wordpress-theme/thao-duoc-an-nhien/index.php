<?php get_header(); ?>

<div class="max-w-7xl mx-auto px-4 py-10">
  <div class="bg-white rounded-3xl border border-emerald-100 p-6 sm:p-8 mb-8 shadow-xs">
    <h1 class="text-2xl sm:text-3xl font-extrabold text-[#1B5E20]">
      <?php
      if (is_search()) {
          echo 'Kết quả tìm kiếm: "' . esc_html(get_search_query()) . '"';
      } elseif (is_archive()) {
          the_archive_title();
      } else {
          echo 'Tin Tức & Cẩm Nang Sức Khỏe';
      }
      ?>
    </h1>
  </div>

  <?php if (have_posts()): ?>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <?php while (have_posts()): the_post(); ?>
        <?php if (get_post_type() === 'san-pham'): ?>
          <?php tdan_render_product_card(get_the_ID()); ?>
        <?php else: ?>
          <a href="<?php the_permalink(); ?>" class="group bg-white rounded-2xl border border-emerald-100 overflow-hidden shadow-xs hover:shadow-xl transition-all flex flex-col">
            <div class="aspect-[16/10] bg-[#F8FAF7] overflow-hidden">
              <?php if (has_post_thumbnail()): ?>
                <?php the_post_thumbnail('medium_large', ['class' => 'w-full h-full object-cover']); ?>
              <?php else: ?>
                <img src="<?= esc_url(TDAN_URI . '/assets/images/blog-slim-be.svg') ?>" alt="<?php the_title_attribute(); ?>" class="w-full h-full object-cover" />
              <?php endif; ?>
            </div>
            <div class="p-5 flex-1 flex flex-col">
              <h2 class="font-bold text-gray-900 text-lg leading-snug group-hover:text-[#1B5E20] mb-2 line-clamp-2"><?php the_title(); ?></h2>
              <p class="text-sm text-gray-600 line-clamp-3 mb-4"><?= esc_html(get_the_excerpt()); ?></p>
              <span class="mt-auto text-xs text-gray-400"><?= get_the_date('d/m/Y'); ?></span>
            </div>
          </a>
        <?php endif; ?>
      <?php endwhile; ?>
    </div>
    <div class="mt-8"><?php the_posts_pagination(); ?></div>
  <?php else: ?>
    <div class="bg-white rounded-2xl border border-emerald-100 p-10 text-center">
      <p class="text-gray-600">Chưa có nội dung phù hợp.</p>
    </div>
  <?php endif; ?>
</div>

<?php get_footer(); ?>

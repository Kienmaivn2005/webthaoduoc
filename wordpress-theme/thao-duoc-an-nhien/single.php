<?php
get_header();
while (have_posts()): the_post();
?>
<div class="max-w-4xl mx-auto px-4 py-8">
  <article class="bg-white rounded-3xl border border-emerald-100 overflow-hidden shadow-sm">
    <?php if (has_post_thumbnail()): ?>
      <div class="aspect-[16/8] bg-[#F8FAF7] overflow-hidden">
        <?php the_post_thumbnail('large', ['class' => 'w-full h-full object-cover']); ?>
      </div>
    <?php endif; ?>
    <div class="p-6 sm:p-10 space-y-5">
      <h1 class="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-snug"><?php the_title(); ?></h1>
      <div class="text-xs sm:text-sm text-gray-500 border-b border-gray-100 pb-4">
        Ngày đăng: <?= get_the_date('d/m/Y'); ?> • Tác giả: <?php the_author(); ?>
      </div>
      <div class="text-gray-700 leading-relaxed text-sm sm:text-base space-y-4">
        <?php the_content(); ?>
      </div>
    </div>
  </article>
</div>
<?php
endwhile;
get_footer();

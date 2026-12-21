<?php
get_header();
while (have_posts()): the_post();
?>
<div class="max-w-4xl mx-auto px-4 py-10">
  <div class="bg-white rounded-3xl border border-emerald-100 p-6 sm:p-10 shadow-xs space-y-6">
    <h1 class="text-2xl sm:text-3xl font-extrabold text-[#1B5E20]"><?php the_title(); ?></h1>
    <div class="text-sm sm:text-base text-gray-700 leading-relaxed space-y-4">
      <?php the_content(); ?>
    </div>
  </div>
</div>
<?php
endwhile;
get_footer();

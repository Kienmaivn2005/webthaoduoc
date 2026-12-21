<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
  <meta charset="<?php bloginfo('charset'); ?>" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <?php wp_head(); ?>
</head>
<body <?php body_class('min-h-screen flex flex-col bg-[#F8FAF7] text-[#1A2E1A] antialiased'); ?>>
<?php wp_body_open(); ?>

<header class="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-emerald-100 shadow-xs">
  <!-- Topbar -->
  <div class="bg-[#1B5E20] text-white text-xs">
    <div class="max-w-7xl mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-2">
      <div class="flex items-center gap-2 font-medium">
        <span>🌿 Chăm Sóc Cơ Thể, Nuôi Dưỡng Tâm Hồn</span>
      </div>
      <div class="flex items-center gap-4">
        <a href="tel:0385848491" class="hover:text-emerald-200 font-semibold">
          Hotline: 0385848491
        </a>
        <span class="hidden sm:inline text-emerald-300/60">|</span>
        <?php if (is_user_logged_in()): $u = wp_get_current_user(); ?>
          <span>Xin chào, <strong><?= esc_html($u->display_name) ?></strong></span>
        <?php else: ?>
          <a href="<?= esc_url(wp_login_url()) ?>" class="hover:text-emerald-200 font-medium">Đăng nhập</a>
          <span class="text-emerald-300/60">/</span>
          <a href="<?= esc_url(wp_registration_url()) ?>" class="hover:text-emerald-200 font-medium">Đăng ký</a>
        <?php endif; ?>
      </div>
    </div>
  </div>

  <!-- Main Header -->
  <div class="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
    <button
      type="button"
      onclick="document.getElementById('tdan-mobile-menu').classList.toggle('hidden')"
      class="lg:hidden p-2 rounded-xl text-[#1B5E20] hover:bg-emerald-50"
      aria-label="Mở menu"
    >
      ☰
    </button>

    <!-- Logo -->
    <a href="<?= esc_url(home_url('/')) ?>" class="flex items-center gap-2.5 shrink-0">
      <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1B5E20] to-[#2E7D32] text-white flex items-center justify-center shadow-sm font-bold text-lg">
        🌿
      </div>
      <div class="leading-tight">
        <span class="block font-extrabold text-base sm:text-lg text-[#1B5E20] tracking-tight">
          THẢO DƯỢC AN NHIÊN
        </span>
        <span class="hidden sm:block text-[11px] text-gray-500 font-medium">
          Sức Khỏe &amp; Làm Đẹp Tự Nhiên
        </span>
      </div>
    </a>

    <!-- Search Form -->
    <form role="search" method="get" action="<?= esc_url(home_url('/')) ?>" class="hidden md:block relative flex-1 max-w-xl">
      <input type="hidden" name="post_type" value="san-pham" />
      <input
        type="search"
        name="s"
        value="<?= esc_attr(get_search_query()) ?>"
        placeholder="Tìm sản phẩm: Baschi, Idol Slim, Glutathione, Kem 4K Plus..."
        class="w-full pl-4 pr-12 py-2.5 rounded-xl bg-[#F8FAF7] border border-emerald-200 text-sm text-gray-800 focus:outline-none focus:border-[#1B5E20] focus:bg-white"
      />
      <button
        type="submit"
        class="absolute right-1.5 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg bg-[#1B5E20] text-white text-xs font-bold hover:bg-[#2E7D32]"
      >
        Tìm
      </button>
    </form>

    <!-- Cart Button -->
    <button
      type="button"
      onclick="tdanOpenCart()"
      class="relative flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#E8F5E9] hover:bg-[#1B5E20] text-[#1B5E20] hover:text-white font-semibold text-sm transition-colors cursor-pointer"
    >
      <span>🛒</span>
      <span class="hidden sm:inline">Giỏ hàng</span>
      <span id="tdan-cart-badge" class="min-w-[20px] h-5 px-1.5 rounded-full bg-[#E65100] text-white text-xs font-bold flex items-center justify-center">
        0
      </span>
    </button>
  </div>

  <!-- Navigation -->
  <?php
  $shop_url = get_post_type_archive_link('san-pham') ?: home_url('/san-pham/');
  $cats = get_terms(['taxonomy' => 'danh-muc-san-pham', 'hide_empty' => false]);
  ?>
  <nav class="hidden lg:block border-t border-emerald-50 bg-white">
    <div class="max-w-7xl mx-auto px-4 flex items-center justify-between">
      <ul class="flex items-center gap-1 text-sm font-semibold text-gray-700">
        <li><a href="<?= esc_url(home_url('/')) ?>" class="block px-4 py-3 hover:text-[#1B5E20]">Trang chủ</a></li>
        <li class="relative group">
          <a href="<?= esc_url($shop_url) ?>" class="flex items-center gap-1 px-4 py-3 hover:text-[#1B5E20]">
            <span>Sản phẩm ▾</span>
          </a>
          <div class="hidden group-hover:grid absolute left-0 top-full w-[640px] bg-white rounded-2xl shadow-2xl border border-emerald-100 p-5 grid-cols-2 gap-2.5 z-50">
            <?php if (!is_wp_error($cats) && !empty($cats)): foreach ($cats as $cat): ?>
              <a href="<?= esc_url(get_term_link($cat)) ?>" class="p-2.5 rounded-xl hover:bg-emerald-50 text-sm font-bold text-gray-800 hover:text-[#1B5E20]">
                🌿 <?= esc_html($cat->name) ?>
              </a>
            <?php endforeach; endif; ?>
          </div>
        </li>
        <li><a href="<?= esc_url(add_query_arg('hot_deal', '1', $shop_url)) ?>" class="block px-4 py-3 text-[#E65100] hover:text-[#D32F2F]">🔥 Hot Deals</a></li>
        <li><a href="<?= esc_url(get_post_type_archive_link('post') ?: home_url('/tin-tuc/')) ?>" class="block px-4 py-3 hover:text-[#1B5E20]">Tin tức</a></li>
        <li><a href="<?= esc_url(home_url('/gioi-thieu/')) ?>" class="block px-4 py-3 hover:text-[#1B5E20]">Giới thiệu</a></li>
        <li><a href="<?= esc_url(home_url('/lien-he/')) ?>" class="block px-4 py-3 hover:text-[#1B5E20]">Liên hệ</a></li>
      </ul>
    </div>
  </nav>

  <!-- Mobile Menu -->
  <div id="tdan-mobile-menu" class="hidden lg:hidden border-t border-emerald-100 bg-white px-4 py-4 space-y-2">
    <a href="<?= esc_url(home_url('/')) ?>" class="block py-2 font-semibold">Trang chủ</a>
    <a href="<?= esc_url($shop_url) ?>" class="block py-2 font-semibold">Tất cả sản phẩm</a>
    <a href="<?= esc_url(add_query_arg('hot_deal', '1', $shop_url)) ?>" class="block py-2 font-semibold text-[#E65100]">Hot Deals</a>
    <a href="<?= esc_url(home_url('/gioi-thieu/')) ?>" class="block py-2 font-semibold">Giới thiệu</a>
    <a href="<?= esc_url(home_url('/lien-he/')) ?>" class="block py-2 font-semibold">Liên hệ</a>
  </div>
</header>

<main class="flex-1">

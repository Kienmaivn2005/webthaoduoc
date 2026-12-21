<?php
/**
 * Thảo Dược An Nhiên Theme Functions
 */

if (!defined('ABSPATH')) {
    exit;
}

define('TDAN_VERSION', '1.0.0');
define('TDAN_URI', get_template_directory_uri());
define('TDAN_DIR', get_template_directory());

/**
 * 1. Theme Setup
 */
function tdan_theme_setup() {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('html5', ['search-form', 'comment-form', 'comment-list', 'gallery', 'caption']);
    register_nav_menus([
        'primary' => __('Menu chính', 'thao-duoc-an-nhien'),
        'footer'  => __('Menu chân trang', 'thao-duoc-an-nhien'),
    ]);
}
add_action('after_setup_theme', 'tdan_theme_setup');

/**
 * 2. Enqueue Styles & Scripts
 */
function tdan_enqueue_assets() {
    wp_enqueue_style(
        'tdan-google-font',
        'https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap',
        [],
        null
    );
    wp_enqueue_style('tdan-style', get_stylesheet_uri(), ['tdan-google-font'], TDAN_VERSION);

    wp_enqueue_script('tdan-tailwind', 'https://cdn.tailwindcss.com', [], null, false);
    wp_enqueue_script(
        'tdan-store-js',
        TDAN_URI . '/assets/js/store.js',
        [],
        TDAN_VERSION,
        true
    );
    wp_localize_script('tdan-store-js', 'TDAN_CONFIG', [
        'homeUrl'     => home_url('/'),
        'checkoutUrl' => home_url('/thanh-toan/'),
        'cartUrl'     => home_url('/gio-hang/'),
        'shopUrl'     => get_post_type_archive_link('san-pham') ?: home_url('/san-pham/'),
        'themeUri'    => TDAN_URI,
    ]);
}
add_action('wp_enqueue_scripts', 'tdan_enqueue_assets');

/**
 * 3. Register Custom Post Type "san-pham" & Taxonomy "danh-muc-san-pham"
 */
function tdan_register_cpt() {
    register_post_type('san-pham', [
        'labels' => [
            'name'          => 'Sản phẩm',
            'singular_name' => 'Sản phẩm',
            'add_new'       => 'Thêm sản phẩm',
            'add_new_item'  => 'Thêm sản phẩm mới',
            'edit_item'     => 'Sửa sản phẩm',
            'all_items'     => 'Tất cả sản phẩm',
            'menu_name'     => 'Sản phẩm',
        ],
        'public'       => true,
        'has_archive'  => true,
        'show_in_rest' => true,
        'rest_base'    => 'san-pham',
        'menu_icon'    => 'dashicons-cart',
        'rewrite'      => ['slug' => 'san-pham'],
        'supports'     => ['title', 'editor', 'excerpt', 'thumbnail'],
    ]);

    register_taxonomy('danh-muc-san-pham', ['san-pham'], [
        'labels' => [
            'name'          => 'Danh mục sản phẩm',
            'singular_name' => 'Danh mục',
            'all_items'     => 'Tất cả danh mục',
            'add_new_item'  => 'Thêm danh mục mới',
        ],
        'hierarchical' => true,
        'show_in_rest' => true,
        'rewrite'      => ['slug' => 'danh-muc'],
    ]);
}
add_action('init', 'tdan_register_cpt');

/**
 * 4. Product Meta Box
 */
function tdan_add_meta_boxes() {
    add_meta_box(
        'tdan_product_info',
        'Thông tin chi tiết Sản phẩm (Thảo Dược An Nhiên)',
        'tdan_render_meta_box',
        'san-pham',
        'normal',
        'high'
    );
}
add_action('add_meta_boxes', 'tdan_add_meta_boxes');

function tdan_render_meta_box($post) {
    wp_nonce_field('tdan_save_meta', 'tdan_meta_nonce');
    $get = function ($key, $default = '') use ($post) {
        $val = get_post_meta($post->ID, $key, true);
        return $val !== '' ? $val : $default;
    };
    ?>
    <table class="form-table">
        <tr>
            <th><label for="tdan_sku">Mã sản phẩm (SKU)</label></th>
            <td><input type="text" id="tdan_sku" name="tdan_sku" value="<?= esc_attr($get('_tdan_sku', 'TDAN-' . $post->ID)) ?>" class="regular-text" /></td>
        </tr>
        <tr>
            <th><label for="tdan_original_price">Giá gốc (VNĐ)</label></th>
            <td><input type="number" id="tdan_original_price" name="tdan_original_price" value="<?= esc_attr($get('_tdan_original_price', 350000)) ?>" /></td>
        </tr>
        <tr>
            <th><label for="tdan_sale_price">Giá khuyến mãi (VNĐ)</label></th>
            <td><input type="number" id="tdan_sale_price" name="tdan_sale_price" value="<?= esc_attr($get('_tdan_sale_price', 250000)) ?>" /></td>
        </tr>
        <tr>
            <th><label for="tdan_brand">Thương hiệu</label></th>
            <td><input type="text" id="tdan_brand" name="tdan_brand" value="<?= esc_attr($get('_tdan_brand', 'Thảo Dược An Nhiên')) ?>" class="regular-text" /></td>
        </tr>
        <tr>
            <th><label for="tdan_origin">Xuất xứ</label></th>
            <td><input type="text" id="tdan_origin" name="tdan_origin" value="<?= esc_attr($get('_tdan_origin', 'Thái Lan')) ?>" class="regular-text" /></td>
        </tr>
        <tr>
            <th><label for="tdan_short_desc">Mô tả ngắn</label></th>
            <td><textarea id="tdan_short_desc" name="tdan_short_desc" rows="2" class="large-text"><?= esc_textarea($get('_tdan_short_desc')) ?></textarea></td>
        </tr>
        <tr>
            <th><label for="tdan_ingredients">Thành phần &amp; Công dụng</label></th>
            <td><textarea id="tdan_ingredients" name="tdan_ingredients" rows="3" class="large-text"><?= esc_textarea($get('_tdan_ingredients')) ?></textarea></td>
        </tr>
        <tr>
            <th><label for="tdan_usage">Hướng dẫn sử dụng</label></th>
            <td><textarea id="tdan_usage" name="tdan_usage" rows="3" class="large-text"><?= esc_textarea($get('_tdan_usage')) ?></textarea></td>
        </tr>
        <tr>
            <th><label for="tdan_hot_deal">Hiển thị ở Hot Deals</label></th>
            <td><input type="checkbox" id="tdan_hot_deal" name="tdan_hot_deal" value="1" <?= checked($get('_tdan_hot_deal', '0'), '1', false) ?> /> Có</td>
        </tr>
        <tr>
            <th><label for="tdan_fallback_img">Ảnh mặc định (nếu chưa chọn Featured Image)</label></th>
            <td><input type="text" id="tdan_fallback_img" name="tdan_fallback_img" value="<?= esc_attr($get('_tdan_fallback_img', 'prod-herbal-box.svg')) ?>" class="regular-text" /></td>
        </tr>
    </table>
    <?php
}

function tdan_save_meta_box($post_id) {
    if (!isset($_POST['tdan_meta_nonce']) || !wp_verify_nonce($_POST['tdan_meta_nonce'], 'tdan_save_meta')) {
        return;
    }
    if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) return;
    if (!current_user_can('edit_post', $post_id)) return;

    $map = [
        'tdan_sku'            => '_tdan_sku',
        'tdan_original_price' => '_tdan_original_price',
        'tdan_sale_price'     => '_tdan_sale_price',
        'tdan_brand'          => '_tdan_brand',
        'tdan_origin'         => '_tdan_origin',
        'tdan_short_desc'     => '_tdan_short_desc',
        'tdan_ingredients'    => '_tdan_ingredients',
        'tdan_usage'          => '_tdan_usage',
        'tdan_fallback_img'   => '_tdan_fallback_img',
    ];
    foreach ($map as $input => $meta) {
        if (isset($_POST[$input])) {
            update_post_meta($post_id, $meta, sanitize_textarea_field($_POST[$input]));
        }
    }
    update_post_meta($post_id, '_tdan_hot_deal', isset($_POST['tdan_hot_deal']) ? '1' : '0');
}
add_action('save_post_san-pham', 'tdan_save_meta_box');

/**
 * 5. Helpers
 */
function tdan_format_vnd($amount) {
    return number_format((float)$amount, 0, ',', '.') . ' ₫';
}

function tdan_get_product_data($post_id) {
    $orig = (float)(get_post_meta($post_id, '_tdan_original_price', true) ?: 350000);
    $sale = (float)(get_post_meta($post_id, '_tdan_sale_price', true) ?: $orig);
    $discount = $orig > $sale ? round((($orig - $sale) / $orig) * 100) : 0;

    $thumb = get_the_post_thumbnail_url($post_id, 'large');
    if (!$thumb) {
        $fallback = get_post_meta($post_id, '_tdan_fallback_img', true) ?: 'prod-herbal-box.svg';
        $thumb = TDAN_URI . '/assets/images/' . ltrim($fallback, '/');
    }

    $terms = get_the_terms($post_id, 'danh-muc-san-pham');
    $cat_name = (!is_wp_error($terms) && !empty($terms)) ? $terms[0]->name : 'Thảo dược';
    $cat_slug = (!is_wp_error($terms) && !empty($terms)) ? $terms[0]->slug : '';

    return [
        'id'             => $post_id,
        'title'          => get_the_title($post_id),
        'url'            => get_permalink($post_id),
        'sku'            => get_post_meta($post_id, '_tdan_sku', true) ?: 'TDAN-' . $post_id,
        'original_price' => $orig,
        'sale_price'     => $sale,
        'discount'       => $discount,
        'brand'          => get_post_meta($post_id, '_tdan_brand', true) ?: 'Thảo Dược An Nhiên',
        'origin'         => get_post_meta($post_id, '_tdan_origin', true) ?: 'Chính hãng',
        'short_desc'     => get_post_meta($post_id, '_tdan_short_desc', true) ?: get_the_excerpt($post_id),
        'ingredients'    => get_post_meta($post_id, '_tdan_ingredients', true) ?: 'Chiết xuất thảo mộc tự nhiên an toàn, lành tính.',
        'usage'          => get_post_meta($post_id, '_tdan_usage', true) ?: 'Xem hướng dẫn sử dụng chi tiết trên bao bì sản phẩm.',
        'image'          => $thumb,
        'cat_name'       => $cat_name,
        'cat_slug'       => $cat_slug,
        'is_hot_deal'    => get_post_meta($post_id, '_tdan_hot_deal', true) === '1',
    ];
}

function tdan_render_product_card($post_id) {
    $p = tdan_get_product_data($post_id);
    $json = esc_attr(wp_json_encode([
        'id'    => $p['id'],
        'name'  => $p['title'],
        'price' => $p['sale_price'],
        'image' => $p['image'],
        'url'   => $p['url'],
    ]));
    ?>
    <div class="group bg-white rounded-2xl border border-emerald-100 shadow-sm hover:shadow-xl hover:border-emerald-300 transition-all duration-300 flex flex-col overflow-hidden">
        <div class="relative aspect-square bg-[#F8FAF7] overflow-hidden">
            <a href="<?= esc_url($p['url']) ?>" class="block w-full h-full">
                <img src="<?= esc_url($p['image']) ?>" alt="<?= esc_attr($p['title']) ?>" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
            </a>
            <?php if ($p['discount'] > 0): ?>
                <span class="absolute top-3 left-3 bg-[#E65100] text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
                    -<?= intval($p['discount']) ?>%
                </span>
            <?php endif; ?>
            <span class="absolute bottom-3 left-3 bg-white/95 text-[#1B5E20] text-[11px] font-semibold px-2.5 py-1 rounded-full border border-emerald-100">
                ✓ <?= esc_html($p['origin']) ?>
            </span>
        </div>

        <div class="p-4 flex-1 flex flex-col">
            <span class="text-[11px] font-semibold uppercase tracking-wider text-[#2E7D32] mb-1">
                <?= esc_html($p['cat_name']) ?>
            </span>
            <a href="<?= esc_url($p['url']) ?>" class="font-semibold text-gray-900 text-sm sm:text-[15px] leading-snug line-clamp-2 hover:text-[#1B5E20] transition-colors mb-2">
                <?= esc_html($p['title']) ?>
            </a>

            <div class="mt-auto pt-2 border-t border-gray-100">
                <div class="flex items-baseline gap-2 mb-3">
                    <span class="text-base sm:text-lg font-bold text-[#1B5E20]">
                        <?= esc_html(tdan_format_vnd($p['sale_price'])) ?>
                    </span>
                    <?php if ($p['original_price'] > $p['sale_price']): ?>
                        <span class="text-xs text-gray-400 line-through">
                            <?= esc_html(tdan_format_vnd($p['original_price'])) ?>
                        </span>
                    <?php endif; ?>
                </div>
                <button
                    type="button"
                    onclick='tdanAddToCart(<?= $json ?>, 1, true)'
                    class="w-full py-2.5 px-3 rounded-xl bg-[#E8F5E9] hover:bg-[#1B5E20] text-[#1B5E20] hover:text-white font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
                >
                    + Thêm vào giỏ
                </button>
            </div>
        </div>
    </div>
    <?php
}

/**
 * 6. Seed Default Categories, Sample Products, Blog Posts & Pages on Theme Activation
 */
function tdan_on_theme_switch() {
    tdan_register_cpt();
    flush_rewrite_rules();

    $categories = [
        'ho-tro-giam-can'      => ['Hỗ trợ giảm cân', 'cat-giam-can.svg'],
        'ho-tro-tang-can'      => ['Hỗ trợ tăng cân', 'cat-tang-can.svg'],
        'ho-tro-dep-da'        => ['Hỗ trợ đẹp da', 'cat-dep-da.svg'],
        'ho-tro-suc-khoe'      => ['Hỗ trợ sức khỏe', 'cat-suc-khoe.svg'],
        'cham-soc-da-mat'      => ['Chăm sóc da mặt', 'cat-da-mat.svg'],
        'cham-soc-da-toan-than'=> ['Chăm sóc da toàn thân', 'cat-toan-than.svg'],
        'trang-diem'           => ['Trang điểm', 'cat-trang-diem.svg'],
        'cham-soc-toc'         => ['Chăm sóc tóc', 'cat-toc.svg'],
    ];
    foreach ($categories as $slug => $info) {
        if (!term_exists($slug, 'danh-muc-san-pham')) {
            wp_insert_term($info[0], 'danh-muc-san-pham', ['slug' => $slug]);
        }
    }

    // Seed essential pages if missing
    $pages = [
        'gio-hang'   => ['Giỏ hàng', 'page-gio-hang.php'],
        'thanh-toan' => ['Thanh toán', 'page-thanh-toan.php'],
        'gioi-thieu' => ['Giới thiệu', 'page-gioi-thieu.php'],
        'lien-he'    => ['Liên hệ', 'page-lien-he.php'],
    ];
    foreach ($pages as $slug => $pinfo) {
        if (!get_page_by_path($slug)) {
            $pid = wp_insert_post([
                'post_title'  => $pinfo[0],
                'post_name'   => $slug,
                'post_status' => 'publish',
                'post_type'   => 'page',
            ]);
            if ($pid && !is_wp_error($pid)) {
                update_post_meta($pid, '_wp_page_template', $pinfo[1]);
            }
        }
    }

    // Seed sample products if none exist
    $existing_products = get_posts(['post_type' => 'san-pham', 'posts_per_page' => 1]);
    if (empty($existing_products)) {
        $samples = [
            ['Cà Phê Giảm Cân Idol Slim Coffee Thái Lan', 'ho-tro-giam-can', 280000, 185000, 'Thái Lan', 'Idol Slim', 'prod-idol-slim.svg', '1'],
            ['Viên Uống Giảm Cân Baschi Cam Chính Hãng (30 Viên)', 'ho-tro-giam-can', 450000, 320000, 'Thái Lan', 'Baschi', 'prod-baschi-cam.svg', '1'],
            ['Bột Cacao Giảm Cân Thảo Mộc An Nhiên', 'ho-tro-giam-can', 550000, 360000, 'Việt Nam', 'Thảo Dược An Nhiên', 'prod-cacao.svg', '1'],
            ['Trà Đào Giảm Cân Gold Plus Chính Hãng', 'ho-tro-giam-can', 480000, 350000, 'Việt Nam', 'Gold Plus', 'prod-tra-dao.svg', '0'],
            ['Tinh Chất Huyết Nám X2 Queenie Skin', 'cham-soc-da-mat', 380000, 279000, 'Hàn Quốc', 'Queenie Skin', 'prod-queenie.svg', '1'],
            ['Kem Dưỡng Trắng Da 4K Plus 5X Đỏ Thái Lan', 'cham-soc-da-mat', 260000, 175000, 'Thái Lan', '4K Plus', 'prod-4kplus.svg', '1'],
            ['Kem Chống Nắng GC Nature Sun Cream SPF 50+', 'cham-soc-da-mat', 290000, 210000, 'Hàn Quốc', 'GC Nature', 'prod-kcn-gc.svg', '0'],
            ['Nước Hoa Hồng Dr.Pepti Centella Toner', 'cham-soc-da-mat', 420000, 315000, 'Hàn Quốc', 'Dr.Pepti', 'prod-drpepti.svg', '0'],
            ['Mầm Đậu Nành Úc Healthy Care 1200mg', 'ho-tro-suc-khoe', 410000, 295000, 'Úc', 'Healthy Care', 'prod-healthy-care.svg', '1'],
            ['Viên Uống Nhuận Tràng Kokando Nhật Bản', 'ho-tro-suc-khoe', 350000, 245000, 'Nhật Bản', 'Kokando', 'prod-kokando.svg', '0'],
            ['Viên Uống Trắng Da Glutathione 600mg', 'ho-tro-dep-da', 650000, 485000, 'Hàn Quốc', 'Dr.Lacir', 'prod-glutathione.svg', '1'],
            ['Vitamin E Đỏ Nga Zentiva 400IU', 'ho-tro-dep-da', 250000, 165000, 'Nga', 'Zentiva', 'prod-vitamine-nga.svg', '0'],
            ['Viên Uống Tăng Cân Kian Pee Wan (Kiện Tỳ Hoàn)', 'ho-tro-tang-can', 360000, 265000, 'Malaysia', 'Kian Pee Wan', 'prod-kian-pee-wan.svg', '0'],
            ['Nước Hoa Nữ Charme Good Girl 100ml', 'cham-soc-da-toan-than', 680000, 495000, 'Việt Nam', 'Charme', 'prod-charme.svg', '0'],
            ['Kem Body Dưỡng Trắng Livy\'s Vàng Thái Lan', 'cham-soc-da-toan-than', 280000, 189000, 'Thái Lan', 'Livy\'s', 'prod-livys.svg', '1'],
            ['Serum Dưỡng Dài Mi FEG Max', 'trang-diem', 380000, 265000, 'Mỹ', 'FEG', 'prod-feg.svg', '0'],
            ['Kem Ủ Tóc Dừa Olexrs Hair Salon 500ml', 'cham-soc-toc', 260000, 179000, 'Anh Quốc', 'Olexrs', 'prod-olexrs.svg', '1'],
        ];

        foreach ($samples as $idx => $s) {
            $pid = wp_insert_post([
                'post_title'   => $s[0],
                'post_content' => 'Sản phẩm ' . $s[0] . ' chính hãng được phân phối bởi Thảo Dược An Nhiên. Nguồn gốc xuất xứ minh bạch, an toàn cho sức khỏe.',
                'post_status'  => 'publish',
                'post_type'    => 'san-pham',
            ]);
            if ($pid && !is_wp_error($pid)) {
                wp_set_object_terms($pid, $s[1], 'danh-muc-san-pham');
                update_post_meta($pid, '_tdan_sku', 'TDAN-' . str_pad($idx + 1, 2, '0', STR_PAD_LEFT));
                update_post_meta($pid, '_tdan_original_price', $s[2]);
                update_post_meta($pid, '_tdan_sale_price', $s[3]);
                update_post_meta($pid, '_tdan_origin', $s[4]);
                update_post_meta($pid, '_tdan_brand', $s[5]);
                update_post_meta($pid, '_tdan_fallback_img', $s[6]);
                update_post_meta($pid, '_tdan_hot_deal', $s[7]);
                update_post_meta($pid, '_tdan_short_desc', 'Sản phẩm ' . $s[0] . ' chính hãng, cam kết nguồn gốc minh bạch.');
            }
        }
    }
}
add_action('after_switch_theme', 'tdan_on_theme_switch');

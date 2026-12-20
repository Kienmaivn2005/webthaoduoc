<?php
/**
 * Plugin Name: Thảo Dược An Nhiên - Headless CMS
 * Description: Đăng ký Custom Post Type Sản phẩm (san-pham), các trường giá/xuất xứ/thành phần/cách dùng và Webhook đồng bộ với website Next.js trên Vercel.
 * Version: 1.0.0
 * Author: Thảo Dược An Nhiên
 */

if (!defined('ABSPATH')) {
    exit;
}

/**
 * 1. Đăng ký Custom Post Type "Sản phẩm" (REST API: /wp-json/wp/v2/san-pham)
 */
function tdan_register_product_cpt() {
    register_post_type('san-pham', [
        'labels' => [
            'name' => 'Sản phẩm',
            'singular_name' => 'Sản phẩm',
            'add_new' => 'Thêm sản phẩm mới',
            'add_new_item' => 'Thêm sản phẩm mới',
            'edit_item' => 'Chỉnh sửa sản phẩm',
            'all_items' => 'Tất cả sản phẩm',
        ],
        'public' => true,
        'show_in_rest' => true,
        'rest_base' => 'san-pham',
        'menu_icon' => 'dashicons-cart',
        'supports' => ['title', 'editor', 'excerpt', 'thumbnail', 'custom-fields'],
        'has_archive' => true,
    ]);

    register_taxonomy('danh-muc-san-pham', ['san-pham'], [
        'labels' => [
            'name' => 'Danh mục sản phẩm',
            'singular_name' => 'Danh mục',
        ],
        'hierarchical' => true,
        'show_in_rest' => true,
        'rewrite' => ['slug' => 'danh-muc-san-pham'],
    ]);
}
add_action('init', 'tdan_register_product_cpt');

/**
 * 2. Đăng ký Meta Fields vào REST API để Next.js đọc trực tiếp
 */
function tdan_register_meta_fields() {
    $fields = [
        'sku' => 'string',
        'original_price' => 'number',
        'sale_price' => 'number',
        'short_description' => 'string',
        'ingredients' => 'string',
        'usage' => 'string',
        'origin' => 'string',
        'brand' => 'string',
        'category_slug' => 'string',
        'in_stock' => 'boolean',
        'is_hot_deal' => 'boolean',
    ];

    foreach ($fields as $key => $type) {
        register_post_meta('san-pham', $key, [
            'show_in_rest' => true,
            'single' => true,
            'type' => $type,
            'default' => $type === 'boolean' ? true : ($type === 'number' ? 0 : ''),
        ]);
    }
}
add_action('init', 'tdan_register_meta_fields');

/**
 * 3. Thêm Meta Box nhập liệu trực quan trong WordPress Admin
 */
function tdan_add_product_metabox() {
    add_meta_box(
        'tdan_product_details',
        'Thông tin Sản phẩm Thảo Dược An Nhiên',
        'tdan_render_product_metabox',
        'san-pham',
        'normal',
        'high'
    );
}
add_action('add_meta_boxes', 'tdan_add_product_metabox');

function tdan_render_product_metabox($post) {
    wp_nonce_field('tdan_save_product_meta', 'tdan_meta_nonce');
    $get = fn($k, $d = '') => get_post_meta($post->ID, $k, true) ?: $d;
    $cats = [
        'ho-tro-giam-can' => 'Hỗ trợ giảm cân',
        'ho-tro-tang-can' => 'Hỗ trợ tăng cân',
        'ho-tro-dep-da' => 'Hỗ trợ đẹp da',
        'ho-tro-suc-khoe' => 'Hỗ trợ sức khỏe',
        'cham-soc-da-mat' => 'Chăm sóc da mặt',
        'cham-soc-da-toan-than' => 'Chăm sóc da toàn thân',
        'trang-diem' => 'Trang điểm',
        'cham-soc-toc' => 'Chăm sóc tóc',
    ];
    $current_cat = $get('category_slug', 'ho-tro-giam-can');
    ?>
    <table class="form-table">
        <tr>
            <th><label>Danh mục hiển thị trên Web</label></th>
            <td>
                <select name="category_slug">
                    <?php foreach ($cats as $slug => $label): ?>
                        <option value="<?= esc_attr($slug) ?>" <?= selected($current_cat, $slug, false) ?>>
                            <?= esc_html($label) ?>
                        </option>
                    <?php endforeach; ?>
                </select>
            </td>
        </tr>
        <tr>
            <th><label>Mã SKU</label></th>
            <td><input type="text" name="sku" value="<?= esc_attr($get('sku')) ?>" class="regular-text" placeholder="TDAN-01" /></td>
        </tr>
        <tr>
            <th><label>Giá gốc (VNĐ)</label></th>
            <td><input type="number" name="original_price" value="<?= esc_attr($get('original_price', 350000)) ?>" /></td>
        </tr>
        <tr>
            <th><label>Giá bán / Giá giảm (VNĐ)</label></th>
            <td><input type="number" name="sale_price" value="<?= esc_attr($get('sale_price', 250000)) ?>" /></td>
        </tr>
        <tr>
            <th><label>Thương hiệu</label></th>
            <td><input type="text" name="brand" value="<?= esc_attr($get('brand')) ?>" class="regular-text" /></td>
        </tr>
        <tr>
            <th><label>Xuất xứ</label></th>
            <td><input type="text" name="origin" value="<?= esc_attr($get('origin', 'Thái Lan')) ?>" class="regular-text" /></td>
        </tr>
        <tr>
            <th><label>Mô tả ngắn</label></th>
            <td><textarea name="short_description" rows="2" class="large-text"><?= esc_textarea($get('short_description')) ?></textarea></td>
        </tr>
        <tr>
            <th><label>Thành phần</label></th>
            <td><textarea name="ingredients" rows="3" class="large-text"><?= esc_textarea($get('ingredients')) ?></textarea></td>
        </tr>
        <tr>
            <th><label>Hướng dẫn sử dụng</label></th>
            <td><textarea name="usage" rows="3" class="large-text"><?= esc_textarea($get('usage')) ?></textarea></td>
        </tr>
    </table>
    <?php
}

function tdan_save_product_meta($post_id) {
    if (!isset($_POST['tdan_meta_nonce']) || !wp_verify_nonce($_POST['tdan_meta_nonce'], 'tdan_save_product_meta')) {
        return;
    }
    if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) return;

    $text_fields = ['sku', 'brand', 'origin', 'category_slug', 'short_description', 'ingredients', 'usage'];
    foreach ($text_fields as $f) {
        if (isset($_POST[$f])) {
            update_post_meta($post_id, $f, sanitize_textarea_field($_POST[$f]));
        }
    }
    foreach (['original_price', 'sale_price'] as $num) {
        if (isset($_POST[$num])) {
            update_post_meta($post_id, $num, floatval($_POST[$num]));
        }
    }
}
add_action('save_post_san-pham', 'tdan_save_product_meta');

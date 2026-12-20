import { BLOG_POSTS, CATEGORIES, PRODUCTS } from "@/data/mockData";
import { BlogPost, Product } from "@/types";

const WP_URL =
  process.env.NEXT_PUBLIC_WORDPRESS_URL?.replace(/\/$/, "") ||
  process.env.WORDPRESS_URL?.replace(/\/$/, "") ||
  "";

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function formatDateVN(isoDate: string): string {
  try {
    const d = new Date(isoDate);
    return d.toLocaleDateString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  } catch {
    return isoDate;
  }
}

interface WPPostRaw {
  id: number;
  slug: string;
  date: string;
  title?: { rendered?: string };
  excerpt?: { rendered?: string };
  content?: { rendered?: string };
  acf?: Record<string, unknown>;
  meta?: Record<string, unknown>;
  _embedded?: {
    author?: Array<{ name?: string }>;
    "wp:featuredmedia"?: Array<{ source_url?: string }>;
    "wp:term"?: Array<Array<{ name?: string; slug?: string }>>;
  };
}

function mapWPPostToBlogPost(raw: WPPostRaw): BlogPost {
  const title = stripHtml(raw.title?.rendered || "Bài viết mới");
  const excerpt = stripHtml(raw.excerpt?.rendered || "");
  const content = stripHtml(raw.content?.rendered || "");
  const image =
    raw._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
    "/images/blog-kian-pee-wan.svg";
  const author = raw._embedded?.author?.[0]?.name || "Thảo Dược An Nhiên";
  const terms = raw._embedded?.["wp:term"]?.flat() || [];
  const category = terms[0]?.name || "Kiến thức sức khỏe";
  const tags = terms.slice(1, 4).map((t) => t.name || "").filter(Boolean);
  const wordCount = content.split(/\s+/).length;
  const readTime = `${Math.max(2, Math.ceil(wordCount / 200))} phút đọc`;

  return {
    id: `wp-post-${raw.id}`,
    wpId: raw.id,
    title,
    slug: raw.slug,
    excerpt: excerpt || content.slice(0, 150) + "...",
    content: content || excerpt,
    category,
    author,
    publishedAt: formatDateVN(raw.date),
    readTime,
    image,
    tags: tags.length > 0 ? tags : ["Thảo Dược An Nhiên"],
  };
}

function mapWPProductToProduct(raw: WPPostRaw): Product {
  const meta = { ...(raw.meta || {}), ...(raw.acf || {}) } as Record<
    string,
    string | number | boolean | undefined
  >;
  const title = stripHtml(raw.title?.rendered || "Sản phẩm thảo dược");
  const originalPrice = Number(meta.original_price || meta._regular_price || 350000);
  const salePrice = Number(meta.sale_price || meta._sale_price || originalPrice);
  const discountPercent =
    originalPrice > salePrice
      ? Math.round(((originalPrice - salePrice) / originalPrice) * 100)
      : 0;

  const terms = raw._embedded?.["wp:term"]?.flat() || [];
  const matchedCat =
    CATEGORIES.find((c) => c.slug === String(meta.category_slug || "")) ||
    CATEGORIES.find((c) => terms.some((t) => t.slug === c.slug)) ||
    CATEGORIES[0];

  const image =
    raw._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
    "/images/prod-herbal-box.svg";

  return {
    id: `wp-prod-${raw.id}`,
    wpId: raw.id,
    sku: String(meta.sku || `WP-${raw.id}`),
    name: title,
    slug: raw.slug,
    categorySlug: matchedCat.slug,
    categoryName: matchedCat.name,
    originalPrice,
    salePrice,
    discountPercent,
    shortDescription:
      String(meta.short_description || "") ||
      stripHtml(raw.excerpt?.rendered || "").slice(0, 160),
    description:
      stripHtml(raw.content?.rendered || "") ||
      stripHtml(raw.excerpt?.rendered || ""),
    ingredients: String(
      meta.ingredients || "Chiết xuất thảo mộc tự nhiên an toàn, lành tính."
    ),
    usage: String(
      meta.usage || "Xem hướng dẫn chi tiết trên bao bì sản phẩm."
    ),
    origin: String(meta.origin || "Chính hãng"),
    brand: String(meta.brand || "Thảo Dược An Nhiên"),
    inStock: meta.in_stock !== false && meta.in_stock !== "0",
    isHotDeal: discountPercent >= 25 || meta.is_hot_deal === true,
    isFeatured: meta.is_featured === true,
    rating: Number(meta.rating || 4.9),
    reviewCount: Number(meta.review_count || 24),
    soldCount: Number(meta.sold_count || 120),
    images: [image],
    reviews: [],
  };
}

export async function getAllProducts(): Promise<Product[]> {
  if (!WP_URL) {
    return PRODUCTS;
  }
  try {
    const res = await fetch(
      `${WP_URL}/wp-json/wp/v2/san-pham?_embed&per_page=100`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return PRODUCTS;
    const data = (await res.json()) as WPPostRaw[];
    if (!Array.isArray(data) || data.length === 0) return PRODUCTS;
    const wpProducts = data.map(mapWPProductToProduct);
    // Merge WordPress products first, followed by any local catalog items not yet in WP
    const wpSlugs = new Set(wpProducts.map((p) => p.slug));
    return [...wpProducts, ...PRODUCTS.filter((p) => !wpSlugs.has(p.slug))];
  } catch {
    return PRODUCTS;
  }
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const all = await getAllProducts();
  return all.find((p) => p.slug === slug);
}

export async function getAllPosts(): Promise<BlogPost[]> {
  if (!WP_URL) {
    return BLOG_POSTS;
  }
  try {
    const res = await fetch(
      `${WP_URL}/wp-json/wp/v2/posts?_embed&per_page=50`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return BLOG_POSTS;
    const data = (await res.json()) as WPPostRaw[];
    if (!Array.isArray(data) || data.length === 0) return BLOG_POSTS;
    const wpPosts = data.map(mapWPPostToBlogPost);
    const wpSlugs = new Set(wpPosts.map((p) => p.slug));
    return [...wpPosts, ...BLOG_POSTS.filter((p) => !wpSlugs.has(p.slug))];
  } catch {
    return BLOG_POSTS;
  }
}

export async function getPostBySlug(slug: string): Promise<BlogPost | undefined> {
  const all = await getAllPosts();
  return all.find((p) => p.slug === slug);
}

export function getWordPressConfig() {
  return {
    isConfigured: Boolean(WP_URL),
    wpUrl: WP_URL || null,
    endpoints: {
      products: WP_URL
        ? `${WP_URL}/wp-json/wp/v2/san-pham?_embed`
        : "/wp-json/wp/v2/san-pham?_embed",
      posts: WP_URL
        ? `${WP_URL}/wp-json/wp/v2/posts?_embed`
        : "/wp-json/wp/v2/posts?_embed",
      revalidate: "/api/revalidate",
    },
  };
}

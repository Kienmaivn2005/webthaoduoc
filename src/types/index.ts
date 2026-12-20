export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  iconName: string;
  image: string;
  productCount?: number;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  slug: string;
  categorySlug: string;
  categoryName: string;
  originalPrice: number;
  salePrice: number;
  discountPercent: number;
  shortDescription: string;
  description: string;
  ingredients: string;
  usage: string;
  origin: string;
  brand: string;
  inStock: boolean;
  isHotDeal?: boolean;
  isFeatured?: boolean;
  rating: number;
  reviewCount: number;
  soldCount: number;
  images: string[];
  reviews: ProductReview[];
  wpId?: number;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  publishedAt: string;
  readTime: string;
  image: string;
  tags: string[];
  wpId?: number;
}

export interface PolicyPage {
  slug: string;
  title: string;
  summary: string;
  updatedAt: string;
  sections: {
    heading: string;
    body: string[];
  }[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface UserAccount {
  name: string;
  phone: string;
  email: string;
}

export interface OrderData {
  orderCode: string;
  customerName: string;
  phone: string;
  province: string;
  district: string;
  ward: string;
  address: string;
  note: string;
  paymentMethod: "COD" | "VIETQR";
  couponCode?: string;
  discountAmount: number;
  shippingFee: number;
  subtotal: number;
  total: number;
  items: CartItem[];
  createdAt: string;
}

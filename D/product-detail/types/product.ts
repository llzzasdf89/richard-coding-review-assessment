export interface Variant {
  skuId: string;
  color: string;
  edition: string;
  price: number;
  stock: number;
}

export interface Product {
  productId: string;
  brand: string;
  name: string;
  description: string;
  images: Record<string, string>;
  colorMap: Record<string, string>;
  variants: Variant[];
}

export interface CartPayload {
  productId: string;
  skuId: string;
  quantity: number;
}

export interface CartResponse {
  success: boolean;
  cartCount?: number;
  message?: string;
}

export interface ProductResponse {
  product?: Product;
  error?: string;
}

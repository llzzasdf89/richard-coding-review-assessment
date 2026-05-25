import { CartPayload, CartResponse, Product } from "@/types/product";

export async function getProduct(productId: string): Promise<Product> {
  const res = await fetch(`/api/product/${productId}`, { cache: "no-store" });
  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.error || "Failed to load product");
  }
  const data = await res.json();
  return data.product as Product;
}

export async function addToCart(payload: CartPayload): Promise<CartResponse> {
  const res = await fetch("/api/cart", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data: CartResponse = await res.json();
  return data;
}

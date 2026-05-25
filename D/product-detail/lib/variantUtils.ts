import { Product, Variant } from "@/types/product";

export function getSku(product: Product, color: string, edition: string) {
  return product.variants.find(v => v.color === color && v.edition === edition);
}

export function getAllColors(product: Product): string[] {
  return [...new Set(product.variants.map((v) => v.color))];
}

export function getAllEditions(product: Product): string[] {
  return [...new Set(product.variants.map(v => v.edition))];
}

export function isColorAvailable(product: Product, color: string): boolean {
  return product.variants.some((v) => v.color === color && v.stock > 0);
}

export function isEditionAvailableForColor(product: Product, color: string, edition: string) {
  const variant = product.variants.find(v => v.color === color && v.edition === edition);
  return !!variant && variant.stock > 0;
}

export function getBestEditionForColor(product: Product, color: string, currentEdition: string) {
  const exists = product.variants.some(v => v.color === color && v.edition === currentEdition);
  if (exists) return currentEdition;
  const available = product.variants.find(v => v.color === color && v.stock > 0);
  if (available) return available.edition;
  return product.variants.find(v => v.color === color)?.edition ?? currentEdition;
}

export type StockStatus = "in" | "low" | "out";

export function getStockStatus(stock: number): StockStatus {
  if (stock === 0) return "out";
  if (stock <= 3) return "low";
  return "in";
}

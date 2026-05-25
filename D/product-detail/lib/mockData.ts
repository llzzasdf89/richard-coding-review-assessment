import { Product } from "@/types/product";

export const MOCK_PRODUCT: Product = {
  productId: "P001",
  brand: "ARCLINE",
  name: "Pro Wireless Headphones",
  description:
    "Engineered for audiophiles who refuse to compromise. The Standard edition features custom 40mm neodymium drivers and 24-hour battery life. Step up to the Pro for active noise cancellation and 30-hour battery. The Pro Max adds spatial audio, a premium leather headband, and our most advanced adaptive ANC — all housed in an aerospace-grade aluminum frame weighing just 248g. Includes a braided USB-C cable and hard-shell travel case.",
  images: {
    Black:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
    White:
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&q=80",
    "Midnight Blue":
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&q=80",
  },
  colorMap: {
    Black: "#1a1a1a",
    White: "#e8e4dd",
    "Midnight Blue": "#1e2a4a",
  },
  variants: [
  { skuId: "SKU-001", color: "Black",        edition: "Standard", price: 199, stock: 8  },
  { skuId: "SKU-002", color: "Black",        edition: "Pro",      price: 299, stock: 3  },
  { skuId: "SKU-003", color: "Black",        edition: "Pro Max",  price: 399, stock: 0  },
  { skuId: "SKU-004", color: "White",        edition: "Standard", price: 199, stock: 12 },
  { skuId: "SKU-005", color: "White",        edition: "Pro",      price: 299, stock: 0  },
  { skuId: "SKU-006", color: "White",        edition: "Pro Max",  price: 399, stock: 5  },
  { skuId: "SKU-007", color: "Midnight Blue",edition: "Standard", price: 219, stock: 0  },
  { skuId: "SKU-008", color: "Midnight Blue",edition: "Pro",      price: 319, stock: 2  },
  { skuId: "SKU-009", color: "Midnight Blue",edition: "Pro Max",  price: 419, stock: 7  },
],
};

// Simulate a server-side cart store (in-memory, resets on server restart)
let serverCartCount = 0;

export function getServerCartCount() {
  return serverCartCount;
}

export function incrementServerCart(qty: number) {
  serverCartCount += qty;
  return serverCartCount;
}

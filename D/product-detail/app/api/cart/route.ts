import { NextRequest, NextResponse } from "next/server";
import { MOCK_PRODUCT, getServerCartCount, incrementServerCart } from "@/lib/mockData";
import { CartPayload } from "@/types/product";

// Simulate occasional service failure (10% chance)
const FAILURE_RATE = 0.1;

export async function POST(req: NextRequest) {
  // Simulate latency
  await new Promise((r) => setTimeout(r, 500 + Math.random() * 400));

  const body: CartPayload = await req.json();
  const { productId, skuId, quantity } = body;

  // Validate payload
  if (!productId || !skuId || !quantity || quantity < 1) {
    return NextResponse.json(
      { success: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Validate product
  if (productId !== MOCK_PRODUCT.productId) {
    return NextResponse.json(
      { success: false, message: "Product not found." },
      { status: 404 }
    );
  }

  // Validate SKU & stock
  const variant = MOCK_PRODUCT.variants.find((v) => v.skuId === skuId);
  if (!variant) {
    return NextResponse.json(
      { success: false, message: "SKU not found." },
      { status: 404 }
    );
  }

  if (variant.stock < quantity) {
    return NextResponse.json({
      success: false,
      message: `Insufficient stock. Only ${variant.stock} unit${variant.stock !== 1 ? "s" : ""} available.`,
    });
  }

  // Simulate random service failure
  if (Math.random() < FAILURE_RATE) {
    return NextResponse.json({
      success: false,
      message: "Service temporarily unavailable. Please try again.",
    });
  }

  const cartCount = incrementServerCart(quantity);

  return NextResponse.json({ success: true, cartCount });
}

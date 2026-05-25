import { NextRequest, NextResponse } from "next/server";
import { MOCK_PRODUCT } from "@/lib/mockData";

// Simulate occasional network failure (5% chance)
const FAILURE_RATE = 0.05;

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ productId: string }> }
) {
  const { productId } = await params;

  // Simulate network latency
  await new Promise((r) => setTimeout(r, 600 + Math.random() * 400));

  // Simulate random failure
  if (Math.random() < FAILURE_RATE) {
    return NextResponse.json(
      { error: "Network error: failed to load product. Please retry." },
      { status: 503 }
    );
  }

  if (productId !== MOCK_PRODUCT.productId) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  return NextResponse.json({ product: MOCK_PRODUCT });
}

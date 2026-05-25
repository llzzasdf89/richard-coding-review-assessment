# Product Detail Page — Next.js

A production-quality e-commerce Product Detail Page built with **Next.js 16 (App Router)**, **TypeScript**, and **Tailwind CSS**.

---

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── product/[productId]/route.ts   # GET /api/product/:id
│   │   └── cart/route.ts                  # POST /api/cart
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── product/
│   │   ├── ProductDetail.tsx              # Main page controller (client)
│   │   └── ProductImage.tsx              # Image with skeleton loader
│   └── ui/
│       ├── CartIcon.tsx                  # Cart indicator with count badge
│       ├── ColorSwatch.tsx               # Color variant selector
│       ├── FeedbackToast.tsx             # Success / error feedback
│       ├── QuantityControl.tsx           # ± quantity stepper
│       ├── StockBadge.tsx                # In stock / low stock / out of stock
│       └── EditionSelector.tsx           # Edition variant selector
├── lib/
│   ├── apiService.ts                     # Client-side fetch wrappers
│   ├── mockData.ts                       # Mock product data + server cart store
│   └── variantUtils.ts                   # Pure helper functions for SKU logic
├── types/
│   └── product.ts                        # Shared TypeScript interfaces
└── __tests__/
    └── lib/
        └── apiService.test.ts            # Unit tests for getProduct & addToCart
```

---

## Mock APIs

### `GET /api/product/P001`
Returns the full product object with all variants.  
Simulates ~600–1000ms latency and a ~5% random failure rate.

### `POST /api/cart`
Accepts `{ productId, skuId, quantity }`.  
Validates stock, simulates ~500–900ms latency and a ~10% random failure rate.

**Success response:**
```json
{ "success": true, "cartCount": 3 }
```

**Failure response:**
```json
{ "success": false, "message": "Insufficient stock. Only 2 units available." }
```

---

## Testing

Unit tests cover the two API service functions in `lib/apiService.ts`.

```bash
npm test
```

### Test Coverage — `getProduct`

| Scenario | Case |
|---|---|
| Happy path | Returns the product and calls the correct URL |
| 503 Service Unavailable | Throws the server-provided error message |
| 500 without error field | Throws the fallback `"Failed to load product"` message |
| 404 Product Not Found | Throws `"Product not found"` |
| Network unavailable | `TypeError: Failed to fetch` propagates to the caller |
| Connection reset | `socket hang up` error propagates to the caller |

### Test Coverage — `addToCart`

| Scenario | Case |
|---|---|
| Happy path | Returns `{ success: true, cartCount }` and uses correct POST options |
| Insufficient stock | Returns `{ success: false, message }` with no `cartCount` |
| Service temporarily unavailable | Returns `{ success: false, message }` |
| Invalid payload (quantity = 0) | Returns `{ success: false, message }` on 400 |
| Product not found | Returns `{ success: false, message }` on 404 |
| SKU not found | Returns `{ success: false, message }` on 404 |
| Network unavailable | `TypeError: Failed to fetch` propagates to the caller |
| Request timeout | Abort error propagates to the caller |
| Minimum quantity (quantity = 1) | Returns `{ success: true, cartCount: 1 }` |

Global `fetch` is replaced with a `jest.fn()` mock — no real HTTP calls are made.

---

## Feature Checklist

| Requirement | Status |
|---|---|
| Product image with color-based swap | ✅ |
| Product name, price, description | ✅ |
| Stock status badge (in / low / out) | ✅ |
| Color + Edition variant selection | ✅ |
| Price & stock update on variant change | ✅ |
| Quantity control (min 1, max = stock) | ✅ |
| Increment disabled at stock limit | ✅ |
| Add-to-cart disabled when out of stock | ✅ |
| Success feedback + cart count update | ✅ |
| Error message on add-to-cart failure | ✅ |
| Loading state (spinner) | ✅ |
| API error state with retry | ✅ |
| TypeScript throughout | ✅ |
| Component-based architecture | ✅ |
| Reusable API service layer | ✅ |

# Coding Interview Assessment

Four independent exercises (A–D) covering algorithms, API design, and full-stack development. Each exercise lives in its own directory and can be launched individually or through the unified interactive menu at the project root.

---

## Prerequisites

| Requirement | Version |
|---|---|
| Node.js | >= 24.2.0 |
| Python | >= 3.14.3 |

> Exercise D (Next.js) installs its own dependencies — no global Next.js installation required.

---

## Quick Start (Interactive Menu)

Install root dependencies, then launch the menu:

```bash
npm install
node index.js
# or
npm start
```

The menu prompts you to select an exercise (1–4) and runs it directly in the terminal.

---

## Exercises

### A — Mystic Waves (`A/`)

**Topic:** Alternating series sum.

In the land of Elaria, mage Nia casts a spell that produces `n` waves of energy alternating between `x` and `−x`, starting with `x`. Given `t` test cases (1 ≤ t ≤ 100), each containing integers `x` and `n` (1 ≤ x, n ≤ 10), output the total magical energy after all `n` waves.

**Example:** for `x=2, n=5` the sequence is `2, −2, 2, −2, 2`, total = `2`.

**Assumption:** Out-of-range or malformed input produces a blank line rather than crashing.

**Run directly:**

```bash
python3 A/index.py
```

---

### B — CargoCraft Fleet (`B/`)

**Topic:** Combinatorial optimisation with large integer constraints.

In the world of Aerion, CargoCraft operates two craft types — Type A (4 propulsion units) and Type B (6 propulsion units). Given that the fleet totals exactly `n` propulsion units, determine the **minimum and maximum** possible number of crafts. If no valid combination exists, output `-1`.

- Input: `t` test cases (1 ≤ t ≤ 1000), each with one integer `n` (1 ≤ n ≤ 10¹⁸)
- Output: `min max` on one line, or `-1` if impossible
- Constraints: 1-second time limit, 256 MB memory — solution runs in O(1) per test case

**Example:** `n=24` → `4 6` (4 Type-B crafts at minimum; 6 Type-A crafts at maximum)

**Run directly:**

```bash
python3 B/index.py
```

---

### C — Xero API Integration Q&A (`C/`)

**Topic:** REST API troubleshooting and design.

Five scenario-based questions about integrating with the Xero Accounting API, answered in Markdown:

- **C1** — Proving the OAuth 2.0 connection works via `GET /connections` before touching invoices
- **C2** — Diagnosing `GET /Invoices` failures when `/connections` already returns 200
- **C3** — The correct endpoint and useful query parameters to list invoices
- **C4** — Fetching a single invoice by `InvoiceID` or invoice number
- **C5** — Handling `429 Too Many Requests`: reading rate-limit headers, honouring `Retry-After`, exponential backoff, and proactive call-volume reduction

**View directly:**

```bash
open C/index.md        # macOS
xdg-open C/index.md   # Linux
```

Or select option **3** from the interactive menu, which opens the file in your system's default Markdown viewer.

---

### D — Product Detail Page (`D/product-detail/`)

**Topic:** E-commerce frontend with mock API — Next.js + TypeScript + Tailwind CSS.

A fully functional product detail page built with Next.js (v16), TypeScript, and Tailwind CSS. No real backend is required — all data is served through mock API route handlers.

**UI requirements:**
- Product image, name, price, stock status, and description
- At least 2 variant dimensions (e.g. Color: Black / White, Size: 128GB / 256GB)
- Price and stock update reactively when the selected variant (SKU) changes

**Interaction requirements:**
- Variant selection drives the active SKU
- Quantity control: minimum 1, maximum = current stock; increment disabled at limit
- Add-to-cart button disabled when the selected SKU is out of stock
- Success feedback shown and cart count updated on successful add-to-cart
- User-friendly error message shown on add-to-cart failure (no cart count update)

**Mock API:**
- `GET /api/product/:productId` — returns product data including a `variants` array with `skuId`, `color`, `size`, `price`, and `stock` per SKU
- `POST /api/cart` — accepts `{ productId, skuId, quantity }`, returns `{ success: true, cartCount }` or `{ success: false, message }`

**Required states handled:** Loading, API error, Out of stock, Add-to-cart success, Add-to-cart failure.

**Run directly:**

```bash
cd D/product-detail
npm install
npm run dev
```

**Other commands:**

```bash
npm run build   # production build
npm test        # run Jest test suite
npm run lint    # ESLint
```

The dev server starts at `http://localhost:3000` by default.

---

## Project Structure

```
.
├── index.js              # Interactive menu entry point
├── package.json
├── A/
│   └── index.py          # Exercise A — Mystic Waves
├── B/
│   └── index.py          # Exercise B — CargoCraft Fleet
├── C/
│   └── index.md          # Exercise C — Xero API Q&A
└── D/
    └── product-detail/   # Exercise D — Next.js product detail page
```

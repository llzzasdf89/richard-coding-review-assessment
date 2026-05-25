import { getProduct, addToCart } from '@/lib/apiService'
import { CartPayload, Product } from '@/types/product'

const mockFetch = jest.fn()
global.fetch = mockFetch

function makeResponse(body: unknown, ok = true, status = 200): Promise<Response> {
  return Promise.resolve({
    ok,
    status,
    json: () => Promise.resolve(body),
  } as Response)
}

const MOCK_PRODUCT: Partial<Product> = {
  productId: 'P001',
  name: 'Pro Wireless Headphones',
  description: 'Test description',
  variants: [
    { skuId: 'SKU-001', color: 'Black', edition: 'Standard', price: 199, stock: 8 },
  ],
}

const CART_PAYLOAD: CartPayload = {
  productId: 'P001',
  skuId: 'SKU-001',
  quantity: 2,
}

beforeEach(() => {
  mockFetch.mockReset()
})

// ─── getProduct ────────────────────────────────────────────────────────────────

describe('getProduct', () => {
  it('returns the product on a successful response', async () => {
    mockFetch.mockReturnValue(makeResponse({ product: MOCK_PRODUCT }))

    const result = await getProduct('P001')

    expect(result).toEqual(MOCK_PRODUCT)
    expect(mockFetch).toHaveBeenCalledWith('/api/product/P001', { cache: 'no-store' })
  })

  it('throws the server error message when the API returns a non-ok response (503)', async () => {
    mockFetch.mockReturnValue(
      makeResponse(
        { error: 'Network error: failed to load product. Please retry.' },
        false,
        503,
      ),
    )

    await expect(getProduct('P001')).rejects.toThrow(
      'Network error: failed to load product. Please retry.',
    )
  })

  it('throws a fallback message when the error field is absent', async () => {
    mockFetch.mockReturnValue(makeResponse({}, false, 500))

    await expect(getProduct('P001')).rejects.toThrow('Failed to load product')
  })

  it('throws "Product not found" on a 404 response', async () => {
    mockFetch.mockReturnValue(
      makeResponse({ error: 'Product not found' }, false, 404),
    )

    await expect(getProduct('P001')).rejects.toThrow('Product not found')
  })

  // No network condition：fetch will throw type error
  it('propagates the error when the network is unavailable', async () => {
    mockFetch.mockRejectedValue(new TypeError('Failed to fetch'))

    await expect(getProduct('P001')).rejects.toThrow('Failed to fetch')
  })

  // No network condition：connection is reset
  it('propagates the error when the connection is reset (ECONNRESET)', async () => {
    const networkErr = new Error('socket hang up')
    mockFetch.mockRejectedValue(networkErr)

    await expect(getProduct('P001')).rejects.toThrow('socket hang up')
  })
})

// ─── addToCart ─────────────────────────────────────────────────────────────────

describe('addToCart', () => {
  it('returns success response with updated cartCount', async () => {
    mockFetch.mockReturnValue(makeResponse({ success: true, cartCount: 3 }))

    const result = await addToCart(CART_PAYLOAD)

    expect(result).toEqual({ success: true, cartCount: 3 })
    expect(mockFetch).toHaveBeenCalledWith('/api/cart', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(CART_PAYLOAD),
    })
  })

  // addToCart Failure: Insufficient stock
  it('returns failure with message when stock is insufficient', async () => {
    mockFetch.mockReturnValue(
      makeResponse({
        success: false,
        message: 'Insufficient stock. Only 1 unit available.',
      }),
    )

    const result = await addToCart({ ...CART_PAYLOAD, quantity: 10 })

    expect(result.success).toBe(false)
    expect(result.message).toMatch(/Insufficient stock/)
    expect(result.cartCount).toBeUndefined()
  })

  // AddToCart Failure when service is temporarily unavailable (503)
  it('returns failure when the service is temporarily unavailable', async () => {
    mockFetch.mockReturnValue(
      makeResponse({
        success: false,
        message: 'Service temporarily unavailable. Please try again.',
      }),
    )

    const result = await addToCart(CART_PAYLOAD)

    expect(result.success).toBe(false)
    expect(result.message).toBe('Service temporarily unavailable. Please try again.')
    expect(result.cartCount).toBeUndefined()
  })

  // addToCart Failure: Invalid payload (quantity < 1)
  it('returns failure on invalid payload — quantity is 0', async () => {
    mockFetch.mockReturnValue(
      makeResponse({ success: false, message: 'Invalid request payload.' }, false, 400),
    )

    const result = await addToCart({ ...CART_PAYLOAD, quantity: 0 })

    expect(result.success).toBe(false)
    expect(result.message).toBe('Invalid request payload.')
  })

  // addToCart Failure: Product not found
  it('returns failure when the product does not exist', async () => {
    mockFetch.mockReturnValue(
      makeResponse({ success: false, message: 'Product not found.' }, false, 404),
    )

    const result = await addToCart({ ...CART_PAYLOAD, productId: 'INVALID' })

    expect(result.success).toBe(false)
    expect(result.message).toBe('Product not found.')
  })

  // addToCart Failure: SKU not found
  it('returns failure when the SKU does not exist', async () => {
    mockFetch.mockReturnValue(
      makeResponse({ success: false, message: 'SKU not found.' }, false, 404),
    )

    const result = await addToCart({ ...CART_PAYLOAD, skuId: 'INVALID-SKU' })

    expect(result.success).toBe(false)
    expect(result.message).toBe('SKU not found.')
  })

  // No network condition：fetch will throw type error
  it('propagates the error when the network is unavailable', async () => {
    mockFetch.mockRejectedValue(new TypeError('Failed to fetch'))

    await expect(addToCart(CART_PAYLOAD)).rejects.toThrow('Failed to fetch')
  })

  // No network condition：request times out
  it('propagates the error when the request times out', async () => {
    mockFetch.mockRejectedValue(new Error('The operation was aborted due to timeout'))

    await expect(addToCart(CART_PAYLOAD)).rejects.toThrow('aborted due to timeout')
  })

  // Boundary: quantity = 1 (minimum valid value)
  it('accepts quantity = 1 (minimum valid value)', async () => {
    mockFetch.mockReturnValue(makeResponse({ success: true, cartCount: 1 }))

    const result = await addToCart({ ...CART_PAYLOAD, quantity: 1 })

    expect(result.success).toBe(true)
    expect(result.cartCount).toBe(1)
  })
})

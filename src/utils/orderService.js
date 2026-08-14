// =========================================================
// ORDER SUBMISSION — FUTURE INTEGRATION BOUNDARY
//
// This project is frontend-only. There is no backend, database, or
// payment processor connected yet. `submitOrder` is the single place
// where that integration should be wired up later (e.g. from Hostinger:
// a serverless function / small PHP endpoint that talks to Stripe,
// PayPal, or another payment + order-storage provider).
//
// Today, this function only validates the shape of the order and
// resolves a simulated response so the frontend flow (checkout ->
// confirmation) can be fully built and tested. It does NOT save
// anything permanently and does NOT process any payment.
// =========================================================

/**
 * @typedef {Object} OrderPayload
 * @property {{name: string, phone: string, email: string}} customer
 * @property {{street: string, city: string, state: string, zipCode: string, notes?: string}} delivery
 * @property {Array<{productId: string, name: string, quantity: number, unitPrice: number, total: number}>} items
 * @property {number} subtotal
 * @property {string} createdAt
 */

/**
 * Validates that an order payload has the minimum required shape.
 * @param {OrderPayload} order
 */
function isValidOrderPayload(order) {
  if (!order || typeof order !== "object") return false;
  if (!order.customer?.name || !order.customer?.email || !order.customer?.phone) return false;
  if (!order.delivery?.street || !order.delivery?.city || !order.delivery?.state || !order.delivery?.zipCode) {
    return false;
  }
  if (!Array.isArray(order.items) || order.items.length === 0) return false;
  return true;
}

/**
 * Integration point for a future payment + order backend.
 *
 * Real implementation (to be added on Hostinger) should:
 *   1. POST `order` to a secure server-side endpoint.
 *   2. That endpoint creates a payment session with the chosen payment
 *      provider (e.g. Stripe Checkout / PayPal Orders API).
 *   3. On successful payment, the endpoint persists the order and
 *      returns a real order confirmation (order number, payment status).
 *
 * @param {OrderPayload} order
 * @returns {Promise<{success: boolean, demo: boolean, orderId: string|null, message: string}>}
 */
export async function submitOrder(order) {
  if (!isValidOrderPayload(order)) {
    return {
      success: false,
      demo: true,
      orderId: null,
      message: "We couldn't prepare your order. Please review your information and try again.",
    };
  }

  // Simulated network latency for a realistic UI during development.
  await new Promise((resolve) => setTimeout(resolve, 600));

  return {
    success: true,
    demo: true, // No real payment/order backend is connected yet.
    orderId: `DEMO-${Date.now().toString(36).toUpperCase()}`,
    message: "Order information received (demo mode — no payment was processed).",
  };
}

export default submitOrder;

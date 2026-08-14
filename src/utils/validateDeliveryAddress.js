import { deliveryConfig } from "../config/delivery";

/**
 * Reasons a delivery address can fail validation.
 */
export const DELIVERY_REASONS = {
  INCOMPLETE: "INCOMPLETE",
  OUTSIDE_STATE: "OUTSIDE_STATE",
  OUTSIDE_SERVICE_AREA: "OUTSIDE_SERVICE_AREA",
};

/**
 * Validates a delivery address against the configured local service area.
 *
 * This is intentionally decoupled from the Checkout UI so the underlying
 * rule (currently: supported state + a confirmed ZIP list) can later be
 * swapped for a real geocoding / address-validation API without touching
 * any component code — only this function needs to change.
 *
 * @param {{ street?: string, city?: string, state?: string, zipCode?: string }} address
 * @returns {{ valid: boolean, message: string, reason: string|null }}
 */
export function validateDeliveryAddress(address = {}) {
  const street = (address.street || "").trim();
  const city = (address.city || "").trim();
  const state = (address.state || "").trim().toUpperCase();
  const zipCode = (address.zipCode || "").trim();

  if (!street || !city || !state || !zipCode) {
    return {
      valid: false,
      message: deliveryConfig.messages.incomplete,
      reason: DELIVERY_REASONS.INCOMPLETE,
    };
  }

  if (state !== deliveryConfig.supportedState) {
    return {
      valid: false,
      message: deliveryConfig.messages.invalidState,
      reason: DELIVERY_REASONS.OUTSIDE_STATE,
    };
  }

  // Normalize ZIP to its 5-digit form before comparing (handles ZIP+4).
  const zip5 = zipCode.slice(0, 5);

  if (!deliveryConfig.supportedZipCodes.includes(zip5)) {
    return {
      valid: false,
      message: deliveryConfig.messages.invalidZip,
      reason: DELIVERY_REASONS.OUTSIDE_SERVICE_AREA,
    };
  }

  return {
    valid: true,
    message: deliveryConfig.messages.valid,
    reason: null,
  };
}

export default validateDeliveryAddress;

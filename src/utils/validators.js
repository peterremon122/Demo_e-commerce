export const isRequired = (value) => Boolean(String(value ?? "").trim().length);

export const isValidEmail = (value) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value ?? "").trim());

// Accepts common US phone formats: (503) 555-0123, 503-555-0123, 5035550123, +1 503 555 0123
export const isValidPhone = (value) => {
  const digits = String(value ?? "").replace(/\D/g, "");
  return digits.length === 10 || (digits.length === 11 && digits.startsWith("1"));
};

export const isValidZip = (value) => /^\d{5}(-\d{4})?$/.test(String(value ?? "").trim());

export const formatCurrency = (amount, currencySymbol = "$") =>
  `${currencySymbol}${Number(amount).toFixed(2)}`;

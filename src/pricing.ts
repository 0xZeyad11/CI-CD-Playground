export interface QuoteInput {
  unitPrice: number;
  quantity: number;
  discountPercent?: number;
}

export interface Quote {
  subtotal: number;
  discount: number;
  total: number;
}

/** Calculates a quote. Monetary values are represented as whole cents. */
export function calculateQuote(input: QuoteInput): Quote {
  const { unitPrice, quantity, discountPercent = 0 } = input;
  console.log("this is just a test for triggering the ci pipeline");
  if (!Number.isInteger(unitPrice) || unitPrice < 0) {
    throw new RangeError("unitPrice must be a non-negative integer (cents)");
  }

  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new RangeError("quantity must be a positive integer");
  }

  if (
    !Number.isFinite(discountPercent) ||
    discountPercent < 0 ||
    discountPercent > 100
  ) {
    throw new RangeError("discountPercent must be between 0 and 100");
  }

  const subtotal = unitPrice * quantity;
  const discount = Math.round((subtotal * discountPercent) / 100);

  return {
    subtotal,
    discount,
    total: subtotal - discount,
  };
}

function getCartTotal(items, discountPercent = 0) {
  if (!Number.isFinite(discountPercent) || discountPercent < 0 || discountPercent > 100) {
    throw new RangeError(`Invalid discount: ${discountPercent}`);
  }
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return subtotal * (1 - discountPercent / 100);
}

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

function showCartTotal(items, discountPercent = 0, customerName = "") {
  const total = getCartTotal(items, discountPercent);
  const greeting = customerName ? `Thanks, ${customerName}! ` : "";
  document.getElementById("cart-summary").textContent =
    `${greeting}Your total is ${currency.format(total)}`;
}

function getCartTotal(items) {
  let total = 0;
  for (const item of items) {
    total += item.price * item.quantity;
  }
  return total;
}

function showCartTotal(items) {
  const total = getCartTotal(items);
  document.getElementById("cart-summary").textContent =
    "Your total is $" + total.toFixed(2);
}

function getCartTotal(items, discountPercent) {
  let total = 0;
  for (const item of items) {
    total += item.price;
  }
  total = total - total * (discountPercent / 100);
  return total;
}

function showCartTotal(items, discountPercent, customerName) {
  const total = getCartTotal(items, discountPercent);
  document.getElementById("cart-summary").innerHTML =
    "Thanks, " + customerName + "! Your total is $" + total;
}

// cart.js - módulo de carrito
function calculateTotal(prices) {
  let total = 0;
  for (let i = 0; i < prices.length; i++) {  // <- observa bien
    total += prices[i];
  }
  return total;
}

function applyDiscount(price, percent) {
  return price - (price * percent/100); // <- ¿y aqui?
}

module.exports = { calculateTotal, applyDiscount };
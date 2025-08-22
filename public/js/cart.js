// cart.js - Lógica de carrito usando wix-storage local
import { local } from 'wix-storage';

const CART_KEY = 'ecovida_cart_v1';

export function getCart() {
  const raw = local.getItem(CART_KEY);
  if (!raw) return [];
  try { return JSON.parse(raw); } catch (e) { return []; }
}

function persist(cart) {
  local.setItem(CART_KEY, JSON.stringify(cart));
}

export function addToCart(product, qty = 1, variantId) {
  const cart = getCart();
  const idx = cart.findIndex(i => i.id === product.id && i.variantId === variantId);
  if (idx >= 0) {
    cart[idx].qty += qty;
  } else {
    cart.push({ id: product.id, nombre: product.nombre, precio: product.precio, qty, variantId });
  }
  persist(cart);
  return cart;
}

export function updateQuantity(productId, qty, variantId) {
  let cart = getCart();
  cart = cart.map(i => (i.id === productId && i.variantId === variantId ? { ...i, qty } : i));
  persist(cart);
  return cart;
}

export function removeFromCart(productId, variantId) {
  let cart = getCart().filter(i => !(i.id === productId && i.variantId === variantId));
  persist(cart);
  return cart;
}

export function clearCart() { persist([]); }

export function cartTotals() {
  const cart = getCart();
  const subtotal = cart.reduce((acc, i) => acc + i.precio * i.qty, 0);
  const items = cart.reduce((acc, i) => acc + i.qty, 0);
  return { items, subtotal };
}

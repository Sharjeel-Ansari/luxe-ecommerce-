const API_BASE = '/api';

function getToken() { return localStorage.getItem('auth_token'); }
function setToken(t) { localStorage.setItem('auth_token', t); }
function removeToken() { localStorage.removeItem('auth_token'); }
function getUser() { return JSON.parse(localStorage.getItem('auth_user') || 'null'); }
function setUser(u) { localStorage.setItem('auth_user', JSON.stringify(u)); }
function removeUser() { localStorage.removeItem('auth_user'); }

function getCookie(name) {
  let v = document.cookie.match('(^|;) ?' + name + '=([^;]*)(;|$)');
  return v ? v[2] : null;
}

async function request(method, endpoint, data = null) {
  const headers = { 'Content-Type': 'application/json' };
  const token = getToken();
  if (token) headers['Authorization'] = `Token ${token}`;
  const csrf = getCookie('csrftoken');
  if (csrf && ['POST','PUT','PATCH','DELETE'].includes(method.toUpperCase())) {
    headers['X-CSRFToken'] = csrf;
  }
  const opts = { method, headers, credentials: 'include' };
  if (data) opts.body = JSON.stringify(data);
  const res = await fetch(API_BASE + endpoint, opts);
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw { status: res.status, data: json };
  return json;
}

const api = {
  // Auth
  register: d => request('POST', '/auth/register/', d),
  login: d => request('POST', '/auth/login/', d),
  logout: () => request('POST', '/auth/logout/'),
  profile: () => request('GET', '/auth/profile/'),
  updateProfile: d => request('PUT', '/auth/profile/', d),

  // Products
  products: (params = '') => request('GET', '/products/' + (params ? '?' + params : '')),
  product: id => request('GET', `/products/${id}/`),
  categories: () => request('GET', '/categories/'),

  // Cart
  cart: () => request('GET', '/cart/'),
  addToCart: d => request('POST', '/cart/add/', d),
  updateCartItem: (id, d) => request('PUT', `/cart/update/${id}/`, d),
  removeCartItem: id => request('DELETE', `/cart/remove/${id}/`),
  clearCart: () => request('DELETE', '/cart/clear/'),

  // Orders
  createOrder: d => request('POST', '/orders/create/', d),
  orders: () => request('GET', '/orders/'),
  order: id => request('GET', `/orders/${id}/`),
};

// Toast helper
function showToast(msg, type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = `<span>${type === 'success' ? '✓' : '✕'}</span> ${msg}`;
  container.appendChild(t);
  setTimeout(() => t.remove(), 3500);
}

// Navbar cart count
async function updateCartCount() {
  try {
    const cart = await api.cart();
    const el = document.getElementById('cart-count');
    if (el) {
      el.textContent = cart.item_count || 0;
      el.style.display = cart.item_count > 0 ? 'flex' : 'none';
    }
  } catch(e) {}
}

// Update auth links
function updateAuthNav() {
  const user = getUser();
  const authLinks = document.getElementById('auth-links');
  if (!authLinks) return;
  if (user) {
    authLinks.innerHTML = `
      <a href="/profile/" class="nav-links"><span class="hide-mobile">👤 ${user.username}</span></a>
      <a href="/orders/" class="hide-mobile">Orders</a>
      <button class="btn btn-outline btn-sm" onclick="doLogout()">Logout</button>`;
  } else {
    authLinks.innerHTML = `
      <a href="/login/" class="btn btn-outline btn-sm">Login</a>
      <a href="/register/" class="btn btn-primary btn-sm">Register</a>`;
  }
}

async function doLogout() {
  try { await api.logout(); } catch(e) {}
  removeToken(); removeUser();
  window.location.href = '/';
}

document.addEventListener('DOMContentLoaded', () => {
  updateAuthNav();
  updateCartCount();
});

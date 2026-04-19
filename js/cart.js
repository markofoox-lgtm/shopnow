/* =============================================
   ShopNow - Lógica del carrito de compras
   Archivo: js/cart.js
   ============================================= */

// Estado del carrito
let cart = [];

/* --------------------------------------------------
   Agregar producto al carrito
-------------------------------------------------- */
function addToCart(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);

  if (existing) {
    if (existing.qty < product.stock) {
      existing.qty++;
    } else {
      alert(`Solo hay ${product.stock} unidades disponibles.`);
      return;
    }
  } else {
    cart.push({ ...product, qty: 1 });
  }

  updateCartCount();
  showAddedFeedback(productId);
}

/* --------------------------------------------------
   Cambiar cantidad de un producto en el carrito
-------------------------------------------------- */
function changeQty(productId, delta) {
  const itemIndex = cart.findIndex((item) => item.id === productId);
  if (itemIndex === -1) return;

  cart[itemIndex].qty += delta;

  if (cart[itemIndex].qty <= 0) {
    cart.splice(itemIndex, 1);
  }

  renderCartItems();
  updateCartCount();
}

/* --------------------------------------------------
   Eliminar producto del carrito
-------------------------------------------------- */
function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  renderCartItems();
  updateCartCount();
}

/* --------------------------------------------------
   Calcular total del carrito
-------------------------------------------------- */
function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

/* --------------------------------------------------
   Calcular cantidad total de artículos
-------------------------------------------------- */
function getCartItemCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

/* --------------------------------------------------
   Actualizar el contador del carrito en el header
-------------------------------------------------- */
function updateCartCount() {
  const countEl = document.getElementById('cartCount');
  if (countEl) {
    countEl.textContent = getCartItemCount();
  }
}

/* --------------------------------------------------
   Renderizar los artículos dentro del panel del carrito
-------------------------------------------------- */
function renderCartItems() {
  const container = document.getElementById('cartItems');
  const totalEl = document.getElementById('cartTotal');
  const checkoutBtn = document.getElementById('checkoutBtn');

  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-cart">
        <div style="font-size: 48px; margin-bottom: 12px;">🛒</div>
        <p>Tu carrito está vacío</p>
        <p style="margin-top: 6px; font-size: 12px;">¡Agrega algunos productos!</p>
      </div>
    `;
    if (totalEl) totalEl.style.display = 'none';
    if (checkoutBtn) checkoutBtn.style.display = 'none';
    return;
  }

  container.innerHTML = cart
    .map(
      (item) => `
    <div class="cart-item" id="cart-item-${item.id}">
      <div class="cart-item-emoji">${item.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">Q${item.price.toFixed(2)} c/u</div>
      </div>
      <div class="cart-item-qty">
        <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
        <span class="qty-number">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
      </div>
    </div>
  `
    )
    .join('');

  if (totalEl) {
    totalEl.style.display = 'flex';
    const totalAmountEl = document.getElementById('totalAmount');
    if (totalAmountEl) {
      totalAmountEl.textContent = `Q${getCartTotal().toFixed(2)}`;
    }
  }

  if (checkoutBtn) {
    checkoutBtn.style.display = 'block';
  }
}

/* --------------------------------------------------
   Abrir / cerrar el panel del carrito
-------------------------------------------------- */
function toggleCart() {
  const overlay = document.getElementById('cartOverlay');
  if (!overlay) return;

  const isOpen = overlay.classList.contains('open');

  if (isOpen) {
    overlay.classList.remove('open');
  } else {
    overlay.classList.add('open');
    renderCartItems();
  }
}

/* --------------------------------------------------
   Cerrar carrito al hacer click fuera del panel
-------------------------------------------------- */
function closeCartOutside(event) {
  if (event.target === document.getElementById('cartOverlay')) {
    toggleCart();
  }
}

/* --------------------------------------------------
   Proceso de pago (placeholder)
-------------------------------------------------- */
function checkout() {
  if (cart.length === 0) return;

  const total = getCartTotal().toFixed(2);
  const confirmed = confirm(
    `Total a pagar: Q${total}\n\n¿Confirmar tu compra?`
  );

  if (confirmed) {
    alert('🎉 ¡Gracias por tu compra!\nTu pedido ha sido procesado con éxito.');
    cart = [];
    renderCartItems();
    updateCartCount();
    toggleCart();
  }
}

/* --------------------------------------------------
   Feedback visual al agregar al carrito
-------------------------------------------------- */
function showAddedFeedback(productId) {
  const btn = document.querySelector(`[data-id="${productId}"] .add-btn`);
  if (!btn) return;

  const originalText = btn.textContent;
  btn.textContent = '✓ Agregado';
  btn.style.background = '#2d7a4e';

  setTimeout(() => {
    btn.textContent = originalText;
    btn.style.background = '';
  }, 1000);
}
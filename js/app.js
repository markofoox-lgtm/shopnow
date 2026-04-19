/* =============================================
   ShopNow - Lógica principal de la aplicación
   Archivo: js/app.js
   ============================================= */

/* --------------------------------------------------
   Estado global de filtros
-------------------------------------------------- */
let currentCategory = 'todos';
let maxPrice = 500;
let searchTerm = '';

/* --------------------------------------------------
   Renderizar todos los productos filtrados
-------------------------------------------------- */
function renderProducts() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  const filtered = getFilteredProducts();

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <div style="font-size: 40px; margin-bottom: 12px;">🔍</div>
        <p>No se encontraron productos.</p>
        <p style="margin-top:6px; font-size:12px; color:#bbb;">Intenta con otro término o filtro.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (p) => `
    <div class="product-card" data-id="${p.id}">
      <div class="product-img">${p.emoji}</div>
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="product-cat">${p.category}</div>
        <div class="product-prices">
          <span class="product-price">Q${p.price}</span>
          <span class="product-original">Q${p.originalPrice}</span>
        </div>
        <div style="font-size:11px; color:#e8b86d; margin-bottom:6px;">
          ${'★'.repeat(Math.floor(p.rating))}${'☆'.repeat(5 - Math.floor(p.rating))}
          <span style="color:#999;">(${p.rating})</span>
        </div>
        <button class="add-btn" onclick="addToCart(${p.id})">+ Agregar al carrito</button>
      </div>
    </div>
  `
    )
    .join('');
}

/* --------------------------------------------------
   Obtener productos aplicando todos los filtros activos
-------------------------------------------------- */
function getFilteredProducts() {
  return PRODUCTS.filter((p) => {
    const matchCategory =
      currentCategory === 'todos' || p.category === currentCategory;
    const matchPrice = p.price <= maxPrice;
    const matchSearch = p.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase().trim());

    return matchCategory && matchPrice && matchSearch;
  });
}

/* --------------------------------------------------
   Filtrar por búsqueda de texto
-------------------------------------------------- */
function filterProducts() {
  const input = document.getElementById('searchInput');
  searchTerm = input ? input.value : '';
  renderProducts();
}

/* --------------------------------------------------
   Filtrar por categoría
   - navEl: elemento <a> de la nav (puede ser null desde sidebar)
-------------------------------------------------- */
function filterByCategory(category, navEl) {
  currentCategory = category;

  // Actualizar estilos de la nav
  document.querySelectorAll('nav a').forEach((a) => a.classList.remove('active'));
  if (navEl) navEl.classList.add('active');

  // Actualizar filter-tags de la barra lateral
  document.querySelectorAll('.filter-tag').forEach((tag) => {
    tag.classList.remove('active');
    if (
      tag.textContent.trim().toLowerCase() === category ||
      (category === 'todos' && tag.textContent.trim().toLowerCase() === 'todos')
    ) {
      tag.classList.add('active');
    }
  });

  renderProducts();
}

/* --------------------------------------------------
   Filtrar por precio máximo
-------------------------------------------------- */
function filterByPrice(value) {
  maxPrice = parseInt(value, 10);
  const label = document.getElementById('priceLabel');
  if (label) label.textContent = `Q${maxPrice}`;
  renderProducts();
}

/* --------------------------------------------------
   Inicialización al cargar la página
-------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();

  // Cerrar carrito con tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const overlay = document.getElementById('cartOverlay');
      if (overlay && overlay.classList.contains('open')) {
        toggleCart();
      }
    }
  });
});
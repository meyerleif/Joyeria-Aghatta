document.addEventListener('DOMContentLoaded', () => {
  const products = [
    {
      id: 1,
      name: "pendientes estilo oso",
      description: "pendiente de plata estilo oso",
      price: 49990,
      image: "images/pendientes_oso.jpg",
      category: "Pendientes"
    },
    {
      id: 2,
      name: "pendientes estilo corazon",
      description: "pendiente de plata estilo corazon",
      price: 49990,
      image: "images/pendientes_de_corazon.jpg",
      category: "Pendientes"
    },
    {
      id: 3,
      name: "pendientes estilo elefante",
      description: "pendiente de plata estilo elefante",
      price: 49990,
      image: "images/pendientes_elefante.jpg",
      category: "Pendientes"
    },
    {
      id: 4,
      name: "herrajes de pandora con circonias",
      description: "herraje de pandora con circonias",
      price: 79.990,
      image: "images/herraje_corazon_azul.jpg",
      category: "herrajes"
    },
    {
      id: 5,
      name: "herrajes de pandora con circonias",
      description: "herraje de pandora con circonias azules",
      price: 79990,
      image: "images/herrajeazul.jpg",
      category: "herrajes"
    },
    {
      id: 6,
      name: "herrajes de pandora con circonias",
      description: "herraje de pandora",
      price: 79990,
      image: "images/herrajeA.jpg",
      category: "herrajes"
    },
    {
      id: 7,
      name: "Herraje Pandora Corazón",
      description: "Pieza de pandora con detalle de corazón",
      price: 79990,
      image: "images/herraje_de_corazon.jpg",
      category: "herrajes"
    },
    {
      id: 8,
      name: "Herraje Pandora Familia",
      description: "Dije pandora con diseño familiar",
      price: 79990,
      image: "images/herraje_familia.jpg",
      category: "herrajes"
    },
    {
      id: 9,
      name: "Herraje Pandora Reina",
      description: "Pieza elegante de pandora con corona",
      price: 79990,
      image: "images/herraje_reina.jpg",
      category: "herrajes"
    },
    {
      id: 10,
      name: "Herraje Pandora Estilo B",
      description: "Herraje moderno con acabado brillante",
      price: 79990,
      image: "images/herrajeB.jpg",
      category: "herrajes"
    },
    {
      id: 11,
      name: "Pendiente Cruz",
      description: "Pendiente de plata con cruz clásica",
      price: 39990,
      image: "images/pendiente%20cruz.jpg",
      category: "pendientes"
    },
    {
      id: 12,
      name: "Pandora Corazón",
      description: "Brazalete Pandora con charm de corazón",
      price: 169990,
      image: "images/pandora_corazon.jpg",
      category: "pandoras"
    },
    {
      id: 13,
      name: "Pandora Sencilla",
      description: "Brazalete Pandora sencillo para uso diario",
      price: 159990,
      image: "images/pandora_sencilla.jpg",
      category: "pandoras"
    },
    {
      id: 14,
      name: "Colgante de Oro",
      description: "Colgante de oro elegante para ocasión especial",
      price: 520990,
      image: "images/colgante%20de%20oro.jpg",
      category: "colgantes"
    },
    {
      id: 15,
      name: "Colgante de Plata",
      description: "Colgante de plata con diseño clásico",
      price: 42990,
      image: "images/colgante%20de%20plata.jpg",
      category: "colgantes"
    }
  ];

  // Estado de la aplicación
  const state = {
    cart: JSON.parse(localStorage.getItem('cart')) || [],
    currentCategory: 'all'
  };

  // Elementos del DOM
  const elements = {
    productContainer: document.getElementById('product-container'),
    cartCount: document.getElementById('cart-count'),
    filterButtons: document.querySelectorAll('.filter-btn'),
    cartModal: document.getElementById('cart-modal'),
    cartItems: document.getElementById('cart-items'),
    cartTotal: document.getElementById('cart-total-price')
  };

  // Inicializar la interfaz
  function init() {
    setupEventListeners();
    updateCartCount();
    renderProducts();
  }

  // Configurar event listeners
  function setupEventListeners() {
    // Filtros
    elements.filterButtons.forEach(button => {
      button.addEventListener('click', () => {
        elements.filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        state.currentCategory = button.dataset.category;
        renderProducts();
      });
    });
    
    // Carrito
    document.querySelector('.cart').addEventListener('click', openCart);
    if (document.querySelector('.close-modal')) {
      document.querySelector('.close-modal').addEventListener('click', closeCart);
    }
    if (document.querySelector('.checkout-btn')) {
      document.querySelector('.checkout-btn').addEventListener('click', checkout);
    }

    const imageModal = document.getElementById('image-modal');
    if (imageModal) {
      imageModal.addEventListener('click', (event) => {
        if (event.target === imageModal) closeImageModal();
      });
    }
  }

  // Funciones para abrir/cerrar el carrito
  function openCart() {
    elements.cartModal.style.display = 'block';
    renderCartItems();
  }

  function closeCart() {
    elements.cartModal.style.display = 'none';
  }

  // Actualizar contador del carrito
  function updateCartCount() {
    elements.cartCount.textContent = state.cart.length;
  }

  // Formatear precio según la moneda seleccionada
  function formatPrice(price) {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0
    }).format(price);
  }

  // Renderizar productos
  function renderProducts() {
    elements.productContainer.innerHTML = '';

    const filteredProducts = state.currentCategory === 'all' 
      ? products 
      : products.filter(p => p.category === state.currentCategory);

    filteredProducts.forEach(product => {
      const productCard = document.createElement('div');
      productCard.className = 'product-card';
      productCard.innerHTML = `
        <img src="${product.image}" alt="${product.name}" loading="lazy" onclick="openImage('${product.image}', '${product.name}')">
        <div class="product-info">
          <span class="product-category">${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</span>
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <span class="price">${formatPrice(product.price)}</span>
          <button onclick="addToCart(${product.id})">Añadir al carrito</button>
        </div>
      `;
      elements.productContainer.appendChild(productCard);
    });
  }

  // Renderizar items del carrito
  function renderCartItems() {
    elements.cartItems.innerHTML = '';
    
    if (state.cart.length === 0) {
      elements.cartItems.innerHTML = '<p class="empty-cart">Tu carrito está vacío</p>';
      elements.cartTotal.textContent = formatPrice(0);
      return;
    }

    let total = 0;
    state.cart.forEach((item, index) => {
      total += item.price;
      const cartItem = document.createElement('div');
      cartItem.className = 'cart-item';
      cartItem.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-item-info">
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-price">${formatPrice(item.price)}</div>
        </div>
        <button class="remove-item" onclick="removeFromCart(${index})">✕</button>
      `;
      elements.cartItems.appendChild(cartItem);
    });

    elements.cartTotal.textContent = formatPrice(total);
  }

  // Añadir al carrito
  window.addToCart = function(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    state.cart.push(product);
    localStorage.setItem('cart', JSON.stringify(state.cart));
    updateCartCount();
    
    // Feedback visual
    showNotification(`✓ ${product.name} añadido al carrito`);
    animateCartIcon();
  }

  // Eliminar del carrito
  window.removeFromCart = function(index) {
    const removedItem = state.cart.splice(index, 1)[0];
    localStorage.setItem('cart', JSON.stringify(state.cart));
    updateCartCount();
    renderCartItems();
    showNotification(`✕ ${removedItem.name} eliminado del carrito`);
  }

  // Checkout
  function checkout() {
    if (state.cart.length === 0) {
      alert('Tu carrito está vacío');
      return;
    }
    const total = state.cart.reduce((sum, item) => sum + item.price, 0);
    alert(`¡Compra exitosa!\nTotal: ${formatPrice(total)}\nGracias por tu compra.`);
    state.cart = [];
    localStorage.setItem('cart', JSON.stringify(state.cart));
    updateCartCount();
    renderCartItems();
    closeCart();
  }

  // Mostrar notificación
  function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification show';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.classList.remove('show');
      setTimeout(() => notification.remove(), 300);
    }, 2000);
  }

  window.openImage = function(imageUrl, name) {
    const modal = document.getElementById('image-modal');
    const image = document.getElementById('image-modal-img');
    const caption = document.getElementById('image-modal-caption');
    if (!modal || !image || !caption) return;
    image.src = imageUrl;
    image.alt = name;
    caption.textContent = name;
    modal.style.display = 'flex';
  }

  window.closeImageModal = function() {
    const modal = document.getElementById('image-modal');
    if (modal) modal.style.display = 'none';
  }

  // Animación del ícono del carrito
  function animateCartIcon() {
    const cartIcon = document.querySelector('.cart');
    cartIcon.classList.add('pulse');
    setTimeout(() => cartIcon.classList.remove('pulse'), 500);
  }

  // Inicializar la aplicación
  init();
});
let currentPage = 1;
const productsPerPage = 9;

function showPage(page) {
  const start = (page - 1) * productsPerPage;
  const end = start + productsPerPage;
  const paginatedProducts = products.slice(start, end);
  // Renderizar solo estos productos
}
document.addEventListener("DOMContentLoaded", () => {
  const rawProducts = [
    { id: 1, name: "Colgante Ancla", description: "Colgante de plata con diseño de ancla", price: 25000, image: "images/colgante ancla.jpg", category: "Colgantes" },
    { id: 2, name: "Colgante Ancla", description: "Colgante de plata con diseño de ancla (versión 2)", price: 25000, image: "images/colgante ancla2.jpg", category: "Colgantes" },
    { id: 3, name: "Colgante Ardilla de Oro", description: "Colgante de oro estilo ardilla", price: 650000, image: "images/colgante ardilla de oro.jpg", category: "Colgantes" },
    { id: 4, name: "Colgante Ardilla de Oro", description: "Colgante de oro estilo ardilla (versión 2)", price: 650000, image: "images/colgante ardilla de oro2.jpg", category: "Colgantes" },
    { id: 5, name: "Colgante Avión", description: "Colgante de plata con diseño de avión", price: 25000, image: "images/colgante avion.jpg", category: "Colgantes" },
    { id: 6, name: "Colgante Avión", description: "Colgante de plata con diseño de avión (versión 2)", price: 25000, image: "images/colgante avion2.jpg", category: "Colgantes" },
    { id: 7, name: "Colgante Avión", description: "Colgante de plata con diseño de avión (versión 3)", price: 25000, image: "images/colgante avion 3.jpg", category: "Colgantes" },
    { id: 8, name: "Colgante Avión", description: "Colgante de plata con diseño de avión (versión 4)", price: 25000, image: "images/colgante avion 4.jpg", category: "Colgantes" },
    { id: 9, name: "Colgante Caballo", description: "Colgante de plata con diseño de caballo", price: 25000, image: "images/colgante caballo.jpg", category: "Colgantes" },
    { id: 10, name: "Colgante Caballo", description: "Colgante de plata con diseño de caballo (versión 2)", price: 25000, image: "images/colgante caballo2.jpg", category: "Colgantes" },
    { id: 11, name: "Colgante Corazón", description: "Colgante de plata con diseño de corazón", price: 25000, image: "images/colgante corazon.jpg", category: "Colgantes" },
    { id: 12, name: "Colgante Corazón", description: "Colgante de plata con diseño de corazón (versión 2)", price: 25000, image: "images/colgante corazon2.jpg", category: "Colgantes" },
    { id: 13, name: "Colgante Cristal", description: "Colgante de plata con diseño de cristal", price: 25000, image: "images/colgante cristal.jpg", category: "Colgantes" },
    { id: 14, name: "Colgante Cristal", description: "Colgante de plata con diseño de cristal (versión 2)", price: 25000, image: "images/colgante cristal2.jpg", category: "Colgantes" },
    { id: 15, name: "Colgante Ala", description: "Colgante de plata con diseño de ala", price: 25000, image: "images/colgante ala.jpg", category: "Colgantes" },
    { id: 16, name: "Colgante Ala", description: "Colgante de plata con diseño de ala (versión 2)", price: 25000, image: "images/colgante de ala2.jpg", category: "Colgantes" },
    { id: 17, name: "Colgante Elefante", description: "Colgante de plata con diseño de elefante", price: 25000, image: "images/colgante elefante.jpg", category: "Colgantes" },
    { id: 18, name: "Colgante Elefante", description: "Colgante de plata con diseño de elefante (versión 2)", price: 25000, image: "images/colgante de elefante2.jpg", category: "Colgantes" },
    { id: 19, name: "Colgante Hoja", description: "Colgante de plata con diseño de hoja", price: 25000, image: "images/colgante de hoja.jpg", category: "Colgantes" },
    { id: 20, name: "Colgante Hoja", description: "Colgante de plata con diseño de hoja (versión 2)", price: 25000, image: "images/colgante de hoja2.jpg", category: "Colgantes" },
    { id: 21, name: "Colgante Dinosaurio", description: "Colgante de plata con diseño de dinosaurio", price: 25000, image: "images/colgante dinosaurio.jpg", category: "Colgantes" },
    { id: 22, name: "Colgante Dinosaurio", description: "Colgante de plata con diseño de dinosaurio (versión 2)", price: 25000, image: "images/colgante dinosaurio2.jpg", category: "Colgantes" },
    { id: 23, name: "Colgante Infinito", description: "Colgante de plata con símbolo de infinito", price: 25000, image: "images/colgante infinito.jpg", category: "Colgantes" },
    { id: 24, name: "Colgante Infinito", description: "Colgante de plata con símbolo de infinito (versión 2)", price: 25000, image: "images/colgante infinito2.jpg", category: "Colgantes" },
    { id: 25, name: "Colgante Letra P", description: "Colgante de plata con letra P personalizada", price: 25000, image: "images/colgante letra P.jpg", category: "Colgantes" },
    { id: 26, name: "Colgante Letra P", description: "Colgante de plata con letra P personalizada (versión 2)", price: 25000, image: "images/colgante letra P2.jpg", category: "Colgantes" },
    { id: 27, name: "Colgante Letra V", description: "Colgante de plata con letra V personalizada", price: 25000, image: "images/colgante letra V.jpg", category: "Colgantes" },
    { id: 28, name: "Colgante Mano", description: "Colgante de plata con diseño de mano", price: 25000, image: "images/colgante mano.jpg", category: "Colgantes" },
    { id: 29, name: "Colgante Mano", description: "Colgante de plata con diseño de mano (versión 2)", price: 25000, image: "images/colgante mano2.jpg", category: "Colgantes" },
    { id: 30, name: "Colgante Pies", description: "Colgante de plata con diseño de pies", price: 25000, image: "images/colgante pies.jpg", category: "Colgantes" },
    { id: 31, name: "Colgante Pies", description: "Colgante de plata con diseño de pies (versión 2)", price: 25000, image: "images/colgante pies2.jpg", category: "Colgantes" },
    { id: 32, name: "Collar Ardilla", description: "Collar de plata con colgante de ardilla", price: 25000, image: "images/collar ardilla.jpg", category: "Collares" },
    { id: 33, name: "Collar Ardilla", description: "Collar de plata con colgante de ardilla (versión 2)", price: 25000, image: "images/collar ardilla2.jpg", category: "Collares" },
    { id: 34, name: "Herraje Pandora Corazón Azul", description: "Herraje de pandora con circonias azules", price: 79990, image: "images/herraje_corazon_azul.jpg", category: "Herrajes" },
    { id: 35, name: "Herraje Pandora Azul", description: "Herraje de pandora con circonias", price: 79990, image: "images/herrajeazul.jpg", category: "Herrajes" },
    { id: 36, name: "Herraje Pandora Estilo A", description: "Herraje de pandora moderno", price: 79990, image: "images/herrajeA.jpg", category: "Herrajes" },
    { id: 37, name: "Herraje Pandora Corazón", description: "Herraje de pandora con detalle de corazón", price: 79990, image: "images/herraje_de_corazon.jpg", category: "Herrajes" },
    { id: 38, name: "Herraje Pandora Familia", description: "Herraje pandora con diseño familiar", price: 79990, image: "images/herraje_familia.jpg", category: "Herrajes" },
    { id: 39, name: "Herraje Pandora Reina", description: "Herraje elegante de pandora con corona", price: 79990, image: "images/herraje_reina.jpg", category: "Herrajes" },
    { id: 40, name: "Herraje Pandora Estilo B", description: "Herraje moderno con acabado brillante", price: 79990, image: "images/herrajeB.jpg", category: "Herrajes" },
    { id: 41, name: "Pandora Corazón", description: "Brazalete Pandora con charm de corazón", price: 169990, image: "images/pandora_corazon.jpg", category: "Herrajes" },
    { id: 42, name: "Pandora Sencilla", description: "Brazalete Pandora sencillo para uso diario", price: 159990, image: "images/pandora_sencilla.jpg", category: "Herrajes" },
    { id: 43, name: "Pendiente Cruz", description: "Pendiente de plata con cruz", price: 40000, image: "images/pendiente cruz3.jpg", category: "Pendientes" },
    { id: 44, name: "Pendiente Cruz", description: "Pendiente de plata con cruz clásica", price: 40000, image: "images/pendientes de cruz1.jpg", category: "Pendientes" },
    { id: 45, name: "Pendiente Cruz", description: "Pendiente de plata con cruz clásica (versión 2)", price: 40000, image: "images/pendientes de cruz2.jpg", category: "Pendientes" },
    { id: 46, name: "Pendiente Ángel", description: "Pendiente de plata estilo ángel", price: 40000, image: "images/pendientes de angel1.jpg", category: "Pendientes" },
    { id: 47, name: "Pendiente Ángel", description: "Pendiente de plata estilo ángel (versión 2)", price: 40000, image: "images/pendientes de angel2.jpg", category: "Pendientes" },
    { id: 48, name: "Pendiente Ángel", description: "Pendiente de plata estilo ángel (versión 3)", price: 40000, image: "images/pendientes de angel3.jpg", category: "Pendientes" },
    { id: 49, name: "Pendiente Búho", description: "Pendiente de plata estilo búho", price: 40000, image: "images/pendientes de buho1.jpg", category: "Pendientes" },
    { id: 50, name: "Pendiente Búho", description: "Pendiente de plata estilo búho (versión 2)", price: 40000, image: "images/pendientes buho3.jpg", category: "Pendientes" },
    { id: 51, name: "Pendiente Caracol", description: "Pendiente de plata estilo caracol", price: 40000, image: "images/pendientes de caracol1.jpg", category: "Pendientes" },
    { id: 52, name: "Pendiente Caracol", description: "Pendiente de plata estilo caracol (versión 2)", price: 40000, image: "images/pendientes de caracol2.jpg", category: "Pendientes" },
    { id: 53, name: "Pendiente Corazón", description: "Pendiente de plata estilo corazón", price: 40000, image: "images/pendientes de corazon1.jpg", category: "Pendientes" },
    { id: 54, name: "Pendiente Corazón", description: "Pendiente de plata estilo corazón (versión 2)", price: 40000, image: "images/pendientes de corazon2.jpg", category: "Pendientes" },
    { id: 55, name: "Pendiente Corazón", description: "Pendiente de plata estilo corazón (versión 3)", price: 40000, image: "images/pendientes de corazon3.jpg", category: "Pendientes" },
    { id: 56, name: "Pendiente Elefante", description: "Pendiente de plata estilo elefante", price: 40000, image: "images/pendientes de elefante3.jpg", category: "Pendientes" },
    { id: 57, name: "Pendiente Estrella", description: "Pendiente de plata estilo estrella", price: 40000, image: "images/pendientes de estrella1.jpg", category: "Pendientes" },
    { id: 58, name: "Pendiente Estrella", description: "Pendiente de plata estilo estrella (versión 2)", price: 40000, image: "images/pendientes de estrella2.jpg", category: "Pendientes" },
    { id: 59, name: "Pendiente Gallo", description: "Pendiente de plata estilo gallo", price: 40000, image: "images/pendientes de gallo1.jpg", category: "Pendientes" },
    { id: 60, name: "Pendiente Gallo", description: "Pendiente de plata estilo gallo (versión 2)", price: 40000, image: "images/pendientes de gallo2.jpg", category: "Pendientes" },
    { id: 61, name: "Pendiente Hipopótamo", description: "Pendiente de plata estilo hipopótamo", price: 40000, image: "images/pendientes de hipopotamo1.jpg", category: "Pendientes" },
    { id: 62, name: "Pendiente Hipopótamo", description: "Pendiente de plata estilo hipopótamo (versión 2)", price: 40000, image: "images/pendientes de hipopotamo2.jpg", category: "Pendientes" },
    { id: 63, name: "Pendiente Libélula", description: "Pendiente de plata estilo libélula", price: 40000, image: "images/pendientes de libelula1.jpg", category: "Pendientes" },
    { id: 64, name: "Pendiente Libélula", description: "Pendiente de plata estilo libélula (versión 2)", price: 40000, image: "images/pendientes de libelula2.jpg", category: "Pendientes" },
    { id: 65, name: "Pendiente Oso", description: "Pendiente de plata estilo oso", price: 40000, image: "images/pendientes de oso.jpg", category: "Pendientes" },
    { id: 66, name: "Pendiente Pies", description: "Pendiente de plata estilo pies", price: 40000, image: "images/pendientes de pies1.jpg", category: "Pendientes" },
    { id: 67, name: "Pendiente Pies", description: "Pendiente de plata estilo pies (versión 2)", price: 40000, image: "images/pendientes de pies2.jpg", category: "Pendientes" },
    { id: 68, name: "Pendiente Pies", description: "Pendiente de plata estilo pies (versión 3)", price: 40000, image: "images/pendientes de pies3.jpg", category: "Pendientes" },
    { id: 69, name: "Pendiente Pulpo", description: "Pendiente de plata estilo pulpo", price: 40000, image: "images/pendientes de pulpo1.jpg", category: "Pendientes" },
    { id: 70, name: "Pendiente Pulpo", description: "Pendiente de plata estilo pulpo (versión 2)", price: 40000, image: "images/pendientes de pulpo2.jpg", category: "Pendientes" },
    { id: 71, name: "Pulsera Cinco Colgantes", description: "Pulsera de plata con cinco colgantes", price: 60000, image: "images/pulsera cinco colgantes.jpg", category: "Pulseras" },
    { id: 72, name: "Pulsera Cinco Colgantes", description: "Pulsera de plata con cinco colgantes (versión 2)", price: 60000, image: "images/pulsera cinco colgantes2.jpg", category: "Pulseras" },
    { id: 73, name: "Pulsera Cinco Colgantes", description: "Pulsera de plata con cinco colgantes (versión 3)", price: 60000, image: "images/pulsera cinco colgantes3.jpg", category: "Pulseras" },
    { id: 74, name: "Pulsera Gruesa", description: "Pulsera de plata gruesa", price: 60000, image: "images/pulsera gruesa.jpg", category: "Pulseras" },
    { id: 75, name: "Pulsera Gruesa", description: "Pulsera de plata gruesa (versión 2)", price: 60000, image: "images/pulsera gruesa2.jpg", category: "Pulseras" },
    { id: 76, name: "Pulsera Love", description: "Pulsera de plata con diseño love", price: 60000, image: "images/pulsera love.jpg", category: "Pulseras" },
    { id: 77, name: "Pulsera Love", description: "Pulsera de plata con diseño love (versión 2)", price: 60000, image: "images/pulsera love2.jpg", category: "Pulseras" },
    { id: 78, name: "Pulsera Siete Colas", description: "Pulsera de plata estilo siete colas", price: 60000, image: "images/pulsera siete colas.jpg", category: "Pulseras" }
  ];

  function supportsWebP() {
    const canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = 1;
    return canvas.toDataURL("image/webp").startsWith("data:image/webp");
  }

  const webpSupported = supportsWebP();

  function getOptimizedImage(imagePath) {
    if (!webpSupported) {
      return imagePath;
    }

    return imagePath.replace(/\.jpg$/i, ".webp");
  }

  function groupProductsByName(products) {
    const grouped = {};

    products.forEach((product) => {
      const key = `${product.category}-${product.name}`;

      if (!grouped[key]) {
        grouped[key] = {
          id: product.id,
          name: product.name,
          description: product.description,
          price: product.price,
          images: [product.image],
          category: product.category
        };
      } else {
        grouped[key].images.push(product.image);
      }
    });

    return Object.values(grouped);
  }

  const products = groupProductsByName(rawProducts);

  const state = {
    cart: JSON.parse(localStorage.getItem("cart")) || [],
    currentCategory: "all",
    currentPage: 1,
    columns: 3
  };

  const elements = {
    productContainer: document.getElementById("product-container"),
    cartCount: document.getElementById("cart-count"),
    filterButtons: document.querySelectorAll(".filter-btn"),
    cartButton: document.querySelector(".cart"),
    cartModal: document.getElementById("cart-modal"),
    cartItems: document.getElementById("cart-items"),
    cartTotal: document.getElementById("cart-total-price"),
    closeModal: document.querySelector(".close-modal"),
    checkoutButton: document.querySelector(".checkout-btn"),
    imageModal: document.getElementById("image-modal")
  };

  function getProductsPerPage() {
    return 6;
  }

  function detectColumns() {
    const width = window.innerWidth;

    if (width >= 1200) {
      state.columns = 4;
    } else if (width >= 768) {
      state.columns = 3;
    } else {
      state.columns = 2;
    }

    elements.productContainer.className = `product-grid cols-${state.columns}`;
  }

  function init() {
    detectColumns();
    setupEventListeners();
    updateCartCount();
    renderProducts();
  }

  function setupEventListeners() {
    elements.filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        elements.filterButtons.forEach((btn) => btn.classList.remove("active"));
        button.classList.add("active");
        state.currentCategory = button.dataset.category;
        state.currentPage = 1;
        renderProducts();
      });
    });

    if (elements.cartButton) {
      elements.cartButton.addEventListener("click", openCart);
    }

    if (elements.closeModal) {
      elements.closeModal.addEventListener("click", closeCart);
    }

    if (elements.checkoutButton) {
      elements.checkoutButton.addEventListener("click", checkout);
    }

    if (elements.cartModal) {
      elements.cartModal.addEventListener("click", (event) => {
        if (event.target === elements.cartModal) {
          closeCart();
        }
      });
    }

    if (elements.imageModal) {
      elements.imageModal.addEventListener("click", (event) => {
        if (event.target === elements.imageModal) {
          closeImageModal();
        }
      });
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeCart();
        closeImageModal();
      }
    });

    window.addEventListener("resize", () => {
      detectColumns();
      renderProducts();
    });
  }

  function openCart() {
    if (!elements.cartModal) {
      return;
    }

    elements.cartModal.style.display = "block";
    elements.cartModal.setAttribute("aria-hidden", "false");
    renderCartItems();
  }

  function closeCart() {
    if (!elements.cartModal) {
      return;
    }

    elements.cartModal.style.display = "none";
    elements.cartModal.setAttribute("aria-hidden", "true");
  }

  function updateCartCount() {
    if (elements.cartCount) {
      elements.cartCount.textContent = String(state.cart.length);
    }
  }

  function formatPrice(price) {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0
    }).format(price);
  }

  function getFilteredProducts() {
    return state.currentCategory === "all"
      ? products
      : products.filter((product) => product.category === state.currentCategory);
  }

  function getPaginatedProducts() {
    const filtered = getFilteredProducts();
    const productsPerPage = getProductsPerPage();
    const start = (state.currentPage - 1) * productsPerPage;
    return filtered.slice(start, start + productsPerPage);
  }

  function renderProducts() {
    if (!elements.productContainer) {
      return;
    }

    elements.productContainer.innerHTML = "";

    const paginatedProducts = getPaginatedProducts();
    const filteredProducts = getFilteredProducts();
    const totalPages = Math.ceil(filteredProducts.length / getProductsPerPage());

    paginatedProducts.forEach((product) => {
      const productCard = document.createElement("div");
      productCard.className = "product-card";

      const hasMultipleImages = product.images.length > 1;
      let imagesHtml = "";

      if (hasMultipleImages) {
        imagesHtml = `
          <div class="product-images-carousel">
            <div class="carousel-images">
              ${product.images.map((img, idx) => {
                const optimizedImg = getOptimizedImage(img);
                return `<img src="${optimizedImg}" alt="${product.name}" loading="${idx === 0 ? "eager" : "lazy"}" fetchpriority="${idx === 0 ? "high" : "auto"}"
                     onload="this.classList.add('loaded')" onerror="this.src='${img}'"
                     onclick="openImage('${img}', '${product.name}')"
                     class="${idx === 0 ? "active" : ""}" data-index="${idx}">`;
              }).join("")}
            </div>
            <div class="carousel-nav">
              <button type="button" class="carousel-btn prev" onclick="changeImage(event, '${product.id}', -1)">❮</button>
              <div class="carousel-dots">
                ${product.images.map((_, idx) => `
                  <span class="dot ${idx === 0 ? "active" : ""}" onclick="goToImage(event, '${product.id}', ${idx})"></span>
                `).join("")}
              </div>
              <button type="button" class="carousel-btn next" onclick="changeImage(event, '${product.id}', 1)">❯</button>
            </div>
          </div>
        `;
      } else {
        const optimizedImg = getOptimizedImage(product.images[0]);
        imagesHtml = `
          <img src="${optimizedImg}" alt="${product.name}" loading="eager" fetchpriority="high"
               onload="this.classList.add('loaded')" onerror="this.src='${product.images[0]}'"
               onclick="openImage('${product.images[0]}', '${product.name}')">
        `;
      }

      productCard.innerHTML = `
        ${imagesHtml}
        <div class="product-info">
          <span class="product-category">${product.category}</span>
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <span class="price">${formatPrice(product.price)}</span>
          <button type="button" onclick="addToCart('${product.id}')">Añadir al carrito</button>
        </div>
      `;

      elements.productContainer.appendChild(productCard);
    });

    renderPagination(totalPages);
  }

  function renderPagination(totalPages) {
    let pagination = document.getElementById("pagination");

    if (!pagination) {
      pagination = document.createElement("div");
      pagination.id = "pagination";
      pagination.className = "pagination";
      elements.productContainer.parentNode.insertBefore(pagination, elements.productContainer.nextSibling);
    }

    if (totalPages <= 1) {
      pagination.innerHTML = "";
      return;
    }

    let paginationHtml = "";

    if (state.currentPage > 1) {
      paginationHtml += `<button type="button" onclick="goToPage(${state.currentPage - 1})">❮ Anterior</button>`;
    }

    for (let i = 1; i <= totalPages; i += 1) {
      if (i === state.currentPage) {
        paginationHtml += `<button type="button" class="active">${i}</button>`;
      } else if (i === 1 || i === totalPages || (i >= state.currentPage - 1 && i <= state.currentPage + 1)) {
        paginationHtml += `<button type="button" onclick="goToPage(${i})">${i}</button>`;
      } else if (i === state.currentPage - 2 || i === state.currentPage + 2) {
        paginationHtml += "<span>...</span>";
      }
    }

    if (state.currentPage < totalPages) {
      paginationHtml += `<button type="button" onclick="goToPage(${state.currentPage + 1})">Siguiente ❯</button>`;
    }

    pagination.innerHTML = paginationHtml;
  }

  window.goToPage = function(page) {
    state.currentPage = page;
    renderProducts();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  window.changeImage = function(event, productId, direction) {
    event.stopPropagation();

    const card = event.target.closest(".product-card");
    if (!card) {
      return;
    }

    const product = products.find((item) => item.id == productId);
    if (!product) {
      return;
    }

    const images = card.querySelectorAll(".carousel-images img");
    const dots = card.querySelectorAll(".dot");

    let currentIndex = 0;

    images.forEach((img, idx) => {
      if (img.classList.contains("active")) {
        currentIndex = idx;
        img.classList.remove("active");
      }
    });

    const newIndex = (currentIndex + direction + images.length) % images.length;
    images[newIndex].classList.add("active");

    dots.forEach((dot, idx) => {
      dot.classList.toggle("active", idx === newIndex);
    });
  };

  window.goToImage = function(event, productId, index) {
    event.stopPropagation();

    const card = event.target.closest(".product-card");
    if (!card) {
      return;
    }

    const product = products.find((item) => item.id == productId);
    if (!product) {
      return;
    }

    const images = card.querySelectorAll(".carousel-images img");
    const dots = card.querySelectorAll(".dot");

    images.forEach((img) => img.classList.remove("active"));
    dots.forEach((dot) => dot.classList.remove("active"));

    if (images[index] && dots[index]) {
      images[index].classList.add("active");
      dots[index].classList.add("active");
    }
  };

  function renderCartItems() {
    if (!elements.cartItems || !elements.cartTotal) {
      return;
    }

    elements.cartItems.innerHTML = "";

    if (state.cart.length === 0) {
      elements.cartItems.innerHTML = '<p class="empty-cart">Tu carrito está vacío</p>';
      elements.cartTotal.textContent = formatPrice(0);
      return;
    }

    let total = 0;

    state.cart.forEach((item, index) => {
      total += item.price;

      const cartItem = document.createElement("div");
      cartItem.className = "cart-item";
      cartItem.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-item-info">
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-price">${formatPrice(item.price)}</div>
        </div>
        <button type="button" class="remove-item" onclick="removeFromCart(${index})">✕</button>
      `;

      elements.cartItems.appendChild(cartItem);
    });

    elements.cartTotal.textContent = formatPrice(total);
  }

  window.addToCart = function(productId) {
    const product = products.find((item) => item.id == productId);
    if (!product) {
      return;
    }

    state.cart.push({
      ...product,
      image: product.images[0]
    });

    localStorage.setItem("cart", JSON.stringify(state.cart));
    updateCartCount();
    showNotification(`✓ ${product.name} añadido al carrito`);
    animateCartIcon();
  };

  window.removeFromCart = function(index) {
    const removedItem = state.cart.splice(index, 1)[0];
    localStorage.setItem("cart", JSON.stringify(state.cart));
    updateCartCount();
    renderCartItems();

    if (removedItem) {
      showNotification(`✕ ${removedItem.name} eliminado del carrito`);
    }
  };

  function checkout() {
    if (state.cart.length === 0) {
      alert("Tu carrito está vacío");
      return;
    }

    const total = state.cart.reduce((sum, item) => sum + item.price, 0);
    alert(`¡Compra exitosa!\nTotal: ${formatPrice(total)}\nGracias por tu compra.`);

    state.cart = [];
    localStorage.setItem("cart", JSON.stringify(state.cart));
    updateCartCount();
    renderCartItems();
    closeCart();
  }

  function showNotification(message) {
    const notification = document.createElement("div");
    notification.className = "notification show";
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
      notification.classList.remove("show");
      setTimeout(() => notification.remove(), 300);
    }, 2000);
  }

  window.openImage = function(imageUrl, name) {
    const modal = document.getElementById("image-modal");
    const image = document.getElementById("image-modal-img");
    const caption = document.getElementById("image-modal-caption");

    if (!modal || !image || !caption) {
      return;
    }

    image.src = imageUrl;
    image.alt = name;
    caption.textContent = name;
    modal.style.display = "flex";
    modal.setAttribute("aria-hidden", "false");
  };

  window.closeImageModal = function() {
    const modal = document.getElementById("image-modal");
    if (modal) {
      modal.style.display = "none";
      modal.setAttribute("aria-hidden", "true");
    }
  };

  function animateCartIcon() {
    if (!elements.cartButton) {
      return;
    }

    elements.cartButton.classList.add("pulse");
    setTimeout(() => elements.cartButton.classList.remove("pulse"), 500);
  }

  init();
});

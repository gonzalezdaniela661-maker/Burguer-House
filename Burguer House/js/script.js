// Variables principales
let productos = [];
let carrito = [];

const productList = document.getElementById("product-list");
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");

// Cargar productos desde el archivo JSON
fetch("data/productos.json")
  .then(response => {
    if (!response.ok) {
      throw new Error("No se pudo cargar el archivo de productos.");
    }
    return response.json();
  })
  .then(data => {
    productos = data;
    mostrarProductos(productos);
  })
  .catch(error => {
    productList.innerHTML = "<p class='no-results'>No se pudieron cargar los productos. Abrí el proyecto con Live Server.</p>";
    console.error(error);
  });

// Mostrar las tarjetas de productos
function mostrarProductos(lista) {
  productList.innerHTML = "";

  if (lista.length === 0) {
    productList.innerHTML = "<p class='no-results'>No encontramos productos.</p>";
    return;
  }

  lista.forEach(producto => {
    productList.innerHTML += `
      <article class="product-card">
        <img src="${producto.imagen}" alt="${producto.nombre}">
        <h3>${producto.nombre}</h3>
        <p class="product-description">${producto.descripcion || ""}</p>
        <p class="product-price">${formatearPrecio(producto.precio)}</p>
        <button onclick="agregarAlCarrito(${producto.id})">🛒 Agregar</button>
      </article>
    `;
  });
}

// Buscar y filtrar productos
function filtrarProductos() {
  const texto = searchInput.value.toLowerCase();
  const categoria = categoryFilter.value;

  const resultado = productos.filter(producto => {
    const coincideNombre = producto.nombre.toLowerCase().includes(texto);
    const coincideDescripcion = (producto.descripcion || "").toLowerCase().includes(texto);
    const coincideCategoria = categoria === "Todas" || producto.categoria === categoria;
    return (coincideNombre || coincideDescripcion) && coincideCategoria;
  });

  mostrarProductos(resultado);
}

searchInput.addEventListener("input", filtrarProductos);
categoryFilter.addEventListener("change", filtrarProductos);

// Agregar un producto al carrito
function agregarAlCarrito(id) {
  const productoElegido = productos.find(producto => producto.id === id);
  const productoEnCarrito = carrito.find(item => item.id === id);

  if (productoEnCarrito) {
    productoEnCarrito.cantidad++;
  } else {
    carrito.push({ ...productoElegido, cantidad: 1 });
  }

  actualizarCarrito();
}

// Quitar un producto del carrito
function quitarDelCarrito(id) {
  carrito = carrito.filter(item => item.id !== id);
  actualizarCarrito();
}

// Actualizar cantidades, productos y total
function actualizarCarrito() {
  cartItems.innerHTML = "";

  if (carrito.length === 0) {
    cartItems.innerHTML = "<p class='empty-cart'>Todavía no agregaste productos.</p>";
  }

  let total = 0;
  let cantidadTotal = 0;

  carrito.forEach(item => {
    total += item.precio * item.cantidad;
    cantidadTotal += item.cantidad;

    cartItems.innerHTML += `
      <div class="cart-row">
        <span>${item.nombre} x ${item.cantidad}</span>
        <strong>${formatearPrecio(item.precio * item.cantidad)}</strong>
        <button onclick="quitarDelCarrito(${item.id})">Quitar</button>
      </div>
    `;
  });

  cartCount.textContent = cantidadTotal;
  cartTotal.textContent = formatearPrecio(total);
}

// Mostrar precios con formato argentino
function formatearPrecio(precio) {
  return precio.toLocaleString("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0
  });
}

// Simular la confirmación de un pedido
document.getElementById("checkout-button").addEventListener("click", function() {
  if (carrito.length === 0) {
    alert("Primero agregá algún producto al carrito.");
    return;
  }

  alert("¡Gracias por tu pedido! Esta es una demostración, no se realizó ningún pago.");
  carrito = [];
  actualizarCarrito();
});

// Formulario de contacto de demostración
document.getElementById("contact-form").addEventListener("submit", function(event) {
  event.preventDefault();
  alert("¡Gracias por escribirnos! Tu mensaje es una demostración.");
  this.reset();
});

// Menú desplegable para celulares
document.getElementById("menu-toggle").addEventListener("click", function() {
  document.getElementById("nav").classList.toggle("active");
});

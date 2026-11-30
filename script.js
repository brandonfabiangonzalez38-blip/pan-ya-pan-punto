let productos = JSON.parse(localStorage.getItem("productos_pan")) || [
  { id: 1, nombre: "Pan blandito", precio: 600, cantidad: 40 },
  { id: 2, nombre: "Croissant", precio: 2500, cantidad: 20 },
  { id: 3, nombre: "Almojábana", precio: 2000, cantidad: 25 },
  { id: 4, nombre: "Pan de bono", precio: 1800, cantidad: 30 }
];

let pedido = JSON.parse(localStorage.getItem("pedido_pan")) || [];

function guardarDatos() {
  localStorage.setItem("productos_pan", JSON.stringify(productos));
  localStorage.setItem("pedido_pan", JSON.stringify(pedido));
}

function mostrarProductos() {
  const contenedor = document.getElementById("contenedor-productos");
  const contador = document.getElementById("contador");
  if (!contenedor) return;

  contador.textContent = "Productos en el pedido: " + pedido.length;
  contenedor.innerHTML = "";

  for (let i = 0; i < productos.length; i++) {
    let p = productos[i];
    contenedor.innerHTML += `
      <div class="tarjeta">
        <h3>${p.nombre}</h3>
        <p>Precio: $${p.precio}</p>
        <p>Disponibles: ${p.cantidad}</p>
        <button onclick="agregarProducto(${p.id})">Agregar</button>
      </div>
    `;
  }
}

function agregarProducto(id) {
  for (let i = 0; i < productos.length; i++) {
    if (productos[i].id === id && productos[i].cantidad > 0) {
      pedido.push(productos[i]);
      guardarDatos();
      mostrarProductos();
      break;
    }
  }
}

function cambiarAviso() {
  let texto = prompt("Escribe el nuevo aviso de pan recién horneado:");
  if (texto) {
    document.getElementById("texto-aviso").textContent = texto;
  }
}

function mostrarPedidosYTabla() {
  const resumen = document.getElementById("resumen-pedido");
  const totalTxt = document.getElementById("total");
  const tabla = document.getElementById("tabla-inventario");

  if (resumen && totalTxt) {
    if (pedido.length === 0) {
      resumen.innerHTML = "No has agregado productos.";
      totalTxt.textContent = "Total: $0";
    } else {
      let html = "";
      let total = 0;
      for (let i = 0; i < pedido.length; i++) {
        html += "<p>- " + pedido[i].nombre + " ($" + pedido[i].precio + ")</p>";
        total += pedido[i].precio;
      }
      resumen.innerHTML = html;
      totalTxt.textContent = "Total: $" + total;
    }
  }

  if (tabla) {
    tabla.innerHTML = "";
    for (let i = 0; i < productos.length; i++) {
      let p = productos[i];
      tabla.innerHTML += `
        <tr>
          <td>${p.nombre}</td>
          <td>$${p.precio}</td>
          <td>${p.cantidad}</td>
        </tr>
      `;
    }
  }
}

const formPedido = document.getElementById("form-pedido");
if (formPedido) {
  formPedido.addEventListener("submit", function(e) {
    e.preventDefault();
    if (pedido.length === 0) {
      alert("Agrega productos primero en Inicio.");
      return;
    }

    for (let i = 0; i < pedido.length; i++) {
      for (let j = 0; j < productos.length; j++) {
        if (pedido[i].id === productos[j].id && productos[j].cantidad > 0) {
          productos[j].cantidad--;
        }
      }
    }

    pedido = [];
    guardarDatos();
    formPedido.reset();
    document.getElementById("mensaje-pedido").textContent = "Pedido confirmado correctamente.";
    mostrarPedidosYTabla();
  });
}

const formInventario = document.getElementById("form-inventario");
if (formInventario) {
  formInventario.addEventListener("submit", function(e) {
    e.preventDefault();
    let nombre = document.getElementById("nombre-pan").value;
    let precio = parseInt(document.getElementById("precio-pan").value);
    let cantidad = parseInt(document.getElementById("cantidad-pan").value);

    productos.push({
      id: productos.length + 1,
      nombre: nombre,
      precio: precio,
      cantidad: cantidad
    });

    guardarDatos();
    formInventario.reset();
    mostrarPedidosYTabla();
  });
}

mostrarProductos();
mostrarPedidosYTabla();

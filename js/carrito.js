// Importación de módulos auxiliares
import { obtenerCarrito } from "./almacen.js";
import { CarritoContador, confirmarAccion } from "./ui.js";
import { eliminarProducto, vaciarCarrito } from "./funciones.js";

// Función auxiliar que construye la tarjeta individual de cada producto en el carrito
const crearTarjeta = (producto, precio, id, contenedor) => {
    const tarjeta = document.createElement("article");
    tarjeta.classList.add("contenido");

    tarjeta.innerHTML = `
            <img src="../${producto.imagen}" alt="${producto.nombre}">
            <h3>${producto.nombre}</h3>
            <p>Precio: $${precio}</p>
            <button class="boton btn--eliminar">
            Eliminar del carrito 
            </button>`;

    // Evento para eliminar un elemento con confirmación modal previa
    const botonEliminar = tarjeta.querySelector("button");
    botonEliminar.addEventListener("click", async () => {
        const acepto = await confirmarAccion(
            "¿Eliminar producto?",
            `¿Seguro que deseas quitar ${producto.nombre} del carrito?`
        );
        if (acepto) {
            eliminarProducto(id);
            mostrarCarrito();
            Swal.fire("Eliminado", "El producto fue quitado.", "success");
        }
    });

    contenedor.appendChild(tarjeta);
};

// Función principal que renderiza el contenido del carrito, calcula totales y gestiona botones
const mostrarCarrito = () => {
    const carrito = obtenerCarrito();
    CarritoContador(carrito);

    // Referencias a los contenedores principales de la página del carrito
    const contenedorCarrito = document.getElementById("carrito--contenedor");
    const resumenCarrito = document.getElementById("carrito--resumen");
    const botonesCarrito = document.getElementById("carrito--botones");

    // Limpieza de contenedores para evitar duplicación de elementos en el DOM
    contenedorCarrito.innerHTML = "";
    resumenCarrito.innerHTML = "";
    botonesCarrito.innerHTML = "";

    // Mensaje en caso de que el carrito no contenga ningún producto
    if (!carrito.length) {
        const mensaje = document.createElement("p");
        mensaje.textContent = "El carrito está vacío.";
        contenedorCarrito.appendChild(mensaje);
        return;
    }

    let precio = 0;
    let PrecioTotal = 0;

    // Recorrido de los productos del carrito para calcular el total a pagar y generar las tarjetas
    carrito.forEach((producto, id) => {
        if (producto.oferta) {
            precio = producto.precioOferta;
        } else {
            precio = producto.precioOriginal;
        }

        PrecioTotal += precio;
        crearTarjeta(producto, precio, id, contenedorCarrito);
    });

    // Inyección del resumen final de la compra
    resumenCarrito.innerHTML = `
        <h3>Cantidad total de productos: ${carrito.length}</h3>
        <h3>Total a Pagar: $${PrecioTotal}</h3>  
    `;

    // Creación y configuración del botón para vaciar el carrito
    const botonVaciar = document.createElement("button");
    botonVaciar.classList.add("boton", "btn--vaciar");
    botonVaciar.textContent = "Vaciar Carrito";

    botonVaciar.addEventListener("click", async () => {
        const acepto = await confirmarAccion(
            "¿Vaciar todo el carrito?",
            "Se perderán todos los productos seleccionados."
        );
        if (acepto) {
            vaciarCarrito();
            mostrarCarrito();
            Swal.fire("Vaciado", "El carrito quedó vacío", "success");
        }
    });

    // Creación y configuración del botón para completar la compra
    const botonPagar = document.createElement("button");
    botonPagar.classList.add("boton");
    botonPagar.textContent = "Completar Compra";

    botonPagar.addEventListener("click", async () => {
        const acepto = await confirmarAccion(
            "¿Confirmar compra?",
            `Total a abonar: $${PrecioTotal}`
        );
        if (acepto) {
            vaciarCarrito();
            mostrarCarrito();
            Swal.fire("¡Compra Exitosa!", "Muchas gracias por tu compra", "success");
        }
    });

    // Inserción de los botones en su contenedor
    botonesCarrito.appendChild(botonVaciar);
    botonesCarrito.appendChild(botonPagar);
};

// Inicialización de la vista del carrito
document.addEventListener("DOMContentLoaded", () => {
    const carrito = obtenerCarrito();
    CarritoContador(carrito);
    mostrarCarrito();
});

// Importación de módulos auxiliares
import { obtenerCarrito } from "./almacen.js";
import { CarritoContador } from "./ui.js";
import { agregarProducto } from "./funciones.js";

// Función auxiliar encargada de crear el elemento del DOM para cada tarjeta de producto
const crearTarjeta = (producto, contenedor) => {
    const tarjeta = document.createElement("article");
    tarjeta.classList.add("contenido");

    // Construcción del bloque de precios según si el producto cuenta con descuento o precio regular
    let precioHTML = "";
    if (producto.oferta) {
        precioHTML = `<p>Precio Original: $${producto.precioOriginal}</p>
                    <p>Precio Oferta: $${producto.precioOferta}</p>`;
    } else {
        precioHTML = `<p>Precio Unitario: $${producto.precioOriginal}</p>`;
    }

    // Estructura interna de la tarjeta de producto
    tarjeta.innerHTML = `
    <img src="./${producto.imagen}" alt="${producto.nombre}">
    <h4>${producto.nombre}</h4>
    <p>${producto.descripcion}</p>
    ${precioHTML}
    <button class="boton">
    Agregar al carrito 
    </button>`;

    // Evento para agregar el producto al carrito al hacer clic en el botón
    const botonComprar = tarjeta.querySelector("button");
    botonComprar.addEventListener("click", () => {
        agregarProducto(producto);
    });

    contenedor.appendChild(tarjeta);
};

// Función principal que consume el catálogo y muestra una selección destacada en el Home
async function mostrarProductos() {
    // Referencias a los contenedores de las 3 secciones principales del Home
    const contenedorOferta = document.getElementById("oferta");
    const contenedorCalzado = document.getElementById("calzado");
    const contenedorIndumen = document.getElementById("indumentaria");

    try {
        // Petición asíncrona para obtener los datos de los productos
        const respuesta = await fetch("./data/productos.json");
        const productos = await respuesta.json();

        // Encabezados de cada sección en el inicio
        contenedorOferta.innerHTML = `<h3>Productos en Oferta</h3><p>Productos con un 15% OFF</p>`;
        contenedorCalzado.innerHTML = `<h3>Calzado Deportivo</h3>`;
        contenedorIndumen.innerHTML = `<h3>Indumentaria Deportiva</h3>`;

        // Arrays para limitar la vista del Home a un máximo de 3 productos por sección
        const prodOfertas = [];
        const prodCalzado = [];
        const prodIndumen = [];

        // Clasificación de los primeros 3 productos de cada categoría
        for (const producto of productos) {
            if (producto.oferta && prodOfertas.length < 3) {
                prodOfertas.push(producto);
            } else if (producto.categoria === "calzado" && !producto.oferta && prodCalzado.length < 3) {
                prodCalzado.push(producto);
            } else if (producto.categoria === "indumentaria" && !producto.oferta && prodIndumen.length < 3) {
                prodIndumen.push(producto);
            }
        }

        // Renderizado dinámico de las tarjetas en sus respectivos contenedores
        prodOfertas.forEach((prod) => {
            crearTarjeta(prod, contenedorOferta);
        });
        prodCalzado.forEach((prod) => {
            crearTarjeta(prod, contenedorCalzado);
        });
        prodIndumen.forEach((prod) => {
            crearTarjeta(prod, contenedorIndumen);
        });

    } catch (error) {
        console.error("Error al cargar los productos:", error);
    }
}

// Inicialización de la aplicación cuando el documento HTML está completamente cargado
document.addEventListener("DOMContentLoaded", () => {
    const carrito = obtenerCarrito();
    CarritoContador(carrito);
    mostrarProductos();
});

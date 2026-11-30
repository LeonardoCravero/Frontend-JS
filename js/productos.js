// Importación de módulos auxiliares
import { obtenerCarrito } from "./almacen.js";
import { CarritoContador } from "./ui.js";
import { agregarProducto } from "./funciones.js";

// Función encargada de crear cada tarjeta en el catálogo
const crearTarjeta = (producto, contenedor) => {
    const tarjeta = document.createElement("article");
    tarjeta.classList.add("contenido");

    // Formato de precios según si el artículo tiene descuento
    let precioHTML = "";
    if (producto.oferta) {
        precioHTML = `<p>Precio Original: $${producto.precioOriginal}</p>
                    <p>Precio Oferta: $${producto.precioOferta}</p>`;
    } else {
        precioHTML = `<p>Precio Unitario: $${producto.precioOriginal}</p>`;
    }

    tarjeta.innerHTML = `
    <img src="../${producto.imagen}" alt="${producto.nombre}">
    <h4>${producto.nombre}</h4>
    <p>${producto.descripcion}</p>
    ${precioHTML}
    <button class="boton">
    Agregar al carrito 
    </button>`;

    // Asignación del evento para agregar el artículo seleccionado
    const botonComprar = tarjeta.querySelector("button");
    botonComprar.addEventListener("click", () => {
        agregarProducto(producto);
    });

    contenedor.appendChild(tarjeta);
};

// Variable para almacenar en memoria todos los productos cargados del JSON
let listaProds = [];

// Elementos del DOM para la navegación por solapas y el contenedor de tarjetas
const catalogo = document.getElementById("catalogo");
const btnOfertas = document.getElementById("btn-ofertas");
const btnCalzado = document.getElementById("btn-calzado");
const btnIndumen = document.getElementById("btn-indumen");

// Función que filtra y muestra los artículos correspondientes a la pestaña seleccionada
const mostrarPorCategoria = (categoria, btnSelect) => {
    // Se limpia el contenedor para evitar acumular productos de solapas anteriores
    catalogo.innerHTML = "";

    // Actualización de estilos en las pestañas para indicar cuál está activa
    btnOfertas.classList.remove("btn--pestaña--activa");
    btnCalzado.classList.remove("btn--pestaña--activa");
    btnIndumen.classList.remove("btn--pestaña--activa");
    btnSelect.classList.add("btn--pestaña--activa");

    // Filtrado y renderizado según la categoría elegida
    listaProds.forEach((producto) => {
        if (categoria === "oferta" && producto.oferta) {
            crearTarjeta(producto, catalogo);
        } else if (categoria === "calzado" && !producto.oferta && producto.categoria === "calzado") {
            crearTarjeta(producto, catalogo);
        } else if (categoria === "indumentaria" && !producto.oferta && producto.categoria === "indumentaria") {
            crearTarjeta(producto, catalogo);
        }
    });
};

// Petición asíncrona para cargar la totalidad del catálogo
async function cargarCatalogo() {
    try {
        const respuesta = await fetch("../data/productos.json");
        listaProds = await respuesta.json();

        // Muestra las ofertas por defecto al abrir la página
        mostrarPorCategoria("oferta", btnOfertas);

        // Eventos de clic para cambiar de solapa dinámicamente
        btnOfertas.addEventListener("click", () => {
            mostrarPorCategoria("oferta", btnOfertas);
        });
        btnCalzado.addEventListener("click", () => {
            mostrarPorCategoria("calzado", btnCalzado);
        });
        btnIndumen.addEventListener("click", () => {
            mostrarPorCategoria("indumentaria", btnIndumen);
        });

    } catch (error) {
        console.error("Error al cargar los productos:", error);
    }
}

// Inicialización de la vista del catálogo
document.addEventListener("DOMContentLoaded", () => {
    const carrito = obtenerCarrito();
    CarritoContador(carrito);
    cargarCatalogo();
});

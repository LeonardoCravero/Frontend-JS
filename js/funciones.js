// Importación de funciones de almacenamiento y de interfaz de usuario
import {
    guardarCarrito, 
    obtenerCarrito,
    vaciarAlmacenCarrito
} from "./almacen.js";
import { CarritoContador, notificarExito } from "./ui.js";

// Agrega un producto seleccionado al carrito, lo persiste y actualiza la interfaz
export const agregarProducto = (producto) => {
    const carrito = obtenerCarrito();
    carrito.push(producto);
    guardarCarrito(carrito);
    CarritoContador(carrito);
    notificarExito(`¡${producto.nombre} agregado al carrito!`);
};

// Elimina un producto por su índice en el array, actualiza el storage y el contador
export const eliminarProducto = (id) => {
    const carrito = obtenerCarrito();
    carrito.splice(id, 1);
    guardarCarrito(carrito);
    CarritoContador(carrito);
};

// Vacía por completo el almacenamiento del carrito y restablece el contador a cero
export const vaciarCarrito = () => {
    vaciarAlmacenCarrito();
    CarritoContador([]);
};

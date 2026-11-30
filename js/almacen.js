// Constante con la clave utilizada para almacenar los datos en el LocalStorage
const KEY = "carrito";

// Guarda el estado actual del carrito en LocalStorage convirtiéndolo a texto JSON
export const guardarCarrito = (carrito) => {
    localStorage.setItem(KEY, JSON.stringify(carrito));
};

// Obtiene el carrito almacenado en LocalStorage. Si no existe o está vacío, devuelve un array vacío []
export const obtenerCarrito = () => {
    return JSON.parse(localStorage.getItem(KEY)) || [];
};

// Elimina completamente la clave del carrito del LocalStorage
export const vaciarAlmacenCarrito = () => {
    localStorage.removeItem(KEY);
};

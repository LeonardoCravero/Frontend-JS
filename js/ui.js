// Actualiza el número visible del contador del carrito en el encabezado
export const CarritoContador = (carrito) => {
    const contador = document.getElementById("contador");
    if (contador) {
        // Muestra la cantidad de productos o deja vacío si no hay elementos
        contador.textContent = carrito.length || "";
    }
};

// Muestra una notificación emergente rápida (Toast) en la esquina superior cuando se agrega un producto
export const notificarExito = (mensaje) => {
    Swal.fire({
        title: mensaje,
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
        toast: true,
        position: "top-end"
    });
};

// Despliega un modal de confirmación con botones Aceptar y Cancelar (usado al eliminar o vaciar)
export const confirmarAccion = async (titulo, texto) => {
    const resultado = await Swal.fire({
        title: titulo,
        text: texto,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#00e676",
        cancelButtonColor: "#f62a2a",
        confirmButtonText: "Sí, continuar",
        cancelButtonText: "Cancelar"
    });
    // Devuelve true si el usuario confirmó, false si canceló
    return resultado.isConfirmed;
};

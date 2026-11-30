// Importación de módulos auxiliares
import { obtenerCarrito } from "./almacen.js";
import { CarritoContador } from "./ui.js";

// Inicialización de la página de contacto
document.addEventListener("DOMContentLoaded", () => {
    // Sincronización del contador del carrito en el encabezado
    const carrito = obtenerCarrito();
    CarritoContador(carrito);

    // Gestión del envío asíncrono del formulario a Formspree
    const formulario = document.getElementById("formulario");
    if (formulario) {
        formulario.addEventListener("submit", async (e) => {
            // Evita la redirección nativa hacia la página externa de Formspree
            e.preventDefault();

            // Recolección de los datos ingresados en el formulario
            const datos = new FormData(formulario);

            try {
                // Envío asíncrono en segundo plano mediante fetch
                const respuesta = await fetch(formulario.action, {
                    method: "POST",
                    body: datos,
                    headers: {
                        "Accept": "application/json"
                    }
                });

                // Si Formspree procesó el mensaje exitosamente
                if (respuesta.ok) {
                    Swal.fire({
                        title: "¡Mensaje enviado!",
                        text: "Nos pondremos en contacto contigo lo antes posible.",
                        icon: "success",
                        confirmButtonColor: "#00e676"
                    });
                    formulario.reset(); // Restablece los campos del formulario
                } else {
                    Swal.fire({
                        title: "Error",
                        text: "Hubo un problema al enviar el formulario. Intenta nuevamente.",
                        icon: "error"
                    });
                }
            } catch (error) {
                // Manejo de posibles errores de red o conexión
                Swal.fire({
                    title: "Error de conexión",
                    text: "No se pudo conectar con el servidor.",
                    icon: "error"
                });
            }
        });
    }
});

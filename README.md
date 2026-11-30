# Sports Shop - Tienda Deportiva Online

Proyecto final desarrollado para el curso de Desarrollo Web Frontend.

---

## 📌 Descripción del Proyecto
**Sports Shop** es una plataforma de e-commerce moderna, dinámica e interactiva diseñada para la comercialización de calzado e indumentaria deportiva. 

El sitio web ofrece una experiencia de compra fluida que incluye navegación entre múltiples páginas, visualización destacada de productos en el inicio, un catálogo completo clasificado por categorías interactivas (solapas), sistema de carrito de compras persistente en el navegador y un formulario de contacto funcional conectado a Formspree.

---

## 🚀 Tecnologías y Herramientas Utilizadas

- **HTML5 Semántico:** Estructuración limpia dividida en etiquetas principales (`header`, `nav`, `main`, `section`, `article`, `footer`) y optimización con metaetiquetas básicas y atributos `alt` para accesibilidad.
- **CSS3 Moderno & Responsive:**
  - Maquetación flexible combinando **CSS Grid** y **Flexbox**.
  - Tipografías integradas desde **Google Fonts** (Poppins).
  - Fondos con gradientes lineales e imágenes optimizadas fijas (`background-attachment: fixed`).
  - Adaptabilidad total a dispositivos móviles mediante **Media Queries** (`@media (max-width: 768px)`).
- **JavaScript (ES6+):**
  - Modularización limpia mediante **ES Modules** (`import` / `export`).
  - Consumo asíncrono de datos con **Fetch API** y `async / await` desde un archivo local `productos.json`.
  - Manipulación dinámica del DOM (`document.createElement`, `innerHTML`, `appendChild`).
  - Gestión de eventos del usuario con `addEventListener`.
  - Persistencia del estado del carrito y actualización del contador en tiempo real mediante **LocalStorage**.
- **SweetAlert2:** Integración de modales interactivos y alertas elegantes tipo Toast para notificaciones de compra, confirmación de acciones y envíos.
- **Formspree:** Envío asíncrono de mensajes desde el formulario de contacto sin redirección de página.

---

## 📂 Estructura del Proyecto

```text
Entrega/
├── index.html              # Página de inicio con productos destacados y ofertas
├── README.md               # Documentación y descripción del proyecto
├── data/
│   └── productos.json      # Base de datos con los 30 productos clasificados
├── img/                    # Galería de imágenes optimizadas para web y fondos
├── js/
│   ├── almacen.js          # Métodos para interactuar con LocalStorage
│   ├── ui.js               # Funciones de interfaz (contador y alertas SweetAlert2)
│   ├── funciones.js        # Operaciones del carrito (agregar, eliminar, vaciar)
│   ├── index.js            # Lógica para la sección destacada del Home
│   ├── productos.js        # Lógica de filtrado por pestañas en el catálogo
│   ├── carrito.js          # Renderizado del carrito, resumen de compra y pagos
│   └── contacto.js         # Validación y envío asíncrono del formulario
├── pages/
│   ├── productos.html      # Vista del catálogo completo organizado por solapas
│   ├── carrito.html        # Vista detallada del carrito de compras y checkout
│   └── contactos.html      # Formulario de contacto funcional
└── styles/
    └── styles.css          # Hoja de estilos global y reglas responsive
```

---

## ⚙️ Funcionalidades Principales

1. **Catálogo Dinámico y Ofertas:**
   - La página principal destaca 9 productos (3 ofertas, 3 zapatillas y 3 prendas).
   - La sección de Catálogo permite alternar instantáneamente entre *Ofertas*, *Calzado* e *Indumentaria* mediante solapas interactivas sin recargar la página.
2. **Carrito de Compras Persistente:**
   - Permite agregar productos desde cualquier vista de la tienda con notificaciones visuales inmediatas.
   - Persistencia asegurada en `localStorage`: los productos y el contador se mantienen al actualizar o cerrar el navegador.
   - Visualización detallada de artículos, cálculo dinámico del total a pagar y posibilidad de eliminar artículos individuales o vaciar todo el carrito.
   - Cuadros de diálogo de confirmación previa para evitar eliminaciones o compras accidentales.
3. **Formulario de Contacto Asíncrono:**
   - Envío de consultas mediante `fetch` en segundo plano utilizando Formspree, manteniendo al usuario dentro de la tienda con confirmación visual de éxito.

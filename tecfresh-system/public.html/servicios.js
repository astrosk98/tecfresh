
document.addEventListener("DOMContentLoaded", () => {
    // ==============================
    // MENÚ RESPONSIVE
    // ==============================

    const botonMenu = document.getElementById("menuServicios");
    const navegacion = document.getElementById("navServicios");

    if (botonMenu && navegacion) {
        botonMenu.addEventListener("click", () => {
            const abierto = navegacion.classList.toggle("abierto");

            botonMenu.setAttribute(
                "aria-expanded",
                String(abierto)
            );

            botonMenu.setAttribute(
                "aria-label",
                abierto ? "Cerrar menú" : "Abrir menú"
            );
        });

        // Cerrar el menú al seleccionar una opción.
        navegacion.querySelectorAll("a").forEach(enlace => {
            enlace.addEventListener("click", () => {
                navegacion.classList.remove("abierto");
                botonMenu.setAttribute("aria-expanded", "false");
                botonMenu.setAttribute("aria-label", "Abrir menú");
            });
        });

        // Cerrar al hacer clic fuera del encabezado.
        document.addEventListener("click", evento => {
            if (!evento.target.closest(".servicios-header")) {
                navegacion.classList.remove("abierto");
                botonMenu.setAttribute("aria-expanded", "false");
                botonMenu.setAttribute("aria-label", "Abrir menú");
            }
        });

        // Cerrar al pasar a escritorio.
        window.addEventListener("resize", () => {
            if (window.innerWidth > 800) {
                navegacion.classList.remove("abierto");
                botonMenu.setAttribute("aria-expanded", "false");
            }
        });
    }

    // ==============================
    // AÑO AUTOMÁTICO DEL FOOTER
    // ==============================

    const anio = document.getElementById("anioActual");

    if (anio) {
        anio.textContent = new Date().getFullYear();
    }

    // ==============================
    // PREGUNTAS FRECUENTES
    // Solo una respuesta abierta
    // a la vez.
    // ==============================

    const preguntas = document.querySelectorAll(
        ".faq-lista details"
    );

    preguntas.forEach(pregunta => {
        pregunta.addEventListener("toggle", () => {
            if (!pregunta.open) return;

            preguntas.forEach(otraPregunta => {
                if (otraPregunta !== pregunta) {
                    otraPregunta.open = false;
                }
            });
        });
    });

    console.log("Página de servicios Tecfresh inicializada.");
});

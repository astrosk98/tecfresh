
/* ==========================================
   TECFRESH SAC - NOSOTROS
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // MENÚ RESPONSIVE
    // =====================================

    const menuToggle = document.getElementById("nosMenuToggle");
    const nav = document.getElementById("nosNav");

    if (menuToggle && nav) {

        menuToggle.addEventListener("click", () => {

            const abierto = nav.classList.toggle("abierto");

            menuToggle.setAttribute(
                "aria-expanded",
                String(abierto)
            );

            menuToggle.setAttribute(
                "aria-label",
                abierto ? "Cerrar menú" : "Abrir menú"
            );

            menuToggle.innerHTML = abierto
                ? '<i class="fa-solid fa-xmark"></i>'
                : '<i class="fa-solid fa-bars"></i>';

        });

        // Cerrar el menú al seleccionar un enlace.

        nav.querySelectorAll("a").forEach(enlace => {

            enlace.addEventListener("click", () => {

                nav.classList.remove("abierto");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuToggle.setAttribute(
                    "aria-label",
                    "Abrir menú"
                );

                menuToggle.innerHTML =
                    '<i class="fa-solid fa-bars"></i>';

            });

        });

    }


    // =====================================
    // MOSTRAR Y OCULTAR FUNCIONES
    // =====================================

    const botonesFunciones = document.querySelectorAll(
        ".nos-role-toggle"
    );

    botonesFunciones.forEach(boton => {

        boton.addEventListener("click", () => {

            const detalle = boton.nextElementSibling;

            if (!detalle || !detalle.classList.contains("nos-role-details")) {
                return;
            }

            const expandido =
                boton.getAttribute("aria-expanded") === "true";

            // Cerrar todos los detalles abiertos de la página.

            document.querySelectorAll(".nos-role-toggle").forEach(otroBoton => {

                const otroDetalle = otroBoton.nextElementSibling;

                otroBoton.setAttribute("aria-expanded", "false");

                const icono = otroBoton.querySelector("i");

                if (icono) {
                    icono.className = "fa-solid fa-chevron-down";
                }

                if (
                    otroDetalle &&
                    otroDetalle.classList.contains("nos-role-details")
                ) {
                    otroDetalle.hidden = true;
                }

            });

            // Abrir el detalle seleccionado.

            if (!expandido) {

                detalle.hidden = false;

                boton.setAttribute("aria-expanded", "true");

                const icono = boton.querySelector("i");

                if (icono) {
                    icono.className = "fa-solid fa-chevron-up";
                }

            }

        });

    });


    // =====================================
    // AÑO AUTOMÁTICO EN EL FOOTER
    // =====================================

    const year = document.getElementById("nosYear");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // =====================================
    // DESPLAZAMIENTO SUAVE A LAS SECCIONES
    // =====================================

    document.querySelectorAll(
        '.pagina-nosotros a[href^="#"]'
    ).forEach(enlace => {

        enlace.addEventListener("click", evento => {

            const destinoId = enlace.getAttribute("href");

            if (!destinoId || destinoId === "#") {
                return;
            }

            const destino = document.querySelector(destinoId);

            if (!destino) {
                return;
            }

            evento.preventDefault();

            destino.scrollIntoView({
                behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches ? "auto" : "smooth",
                block: "start"
            });

        });

    });

});

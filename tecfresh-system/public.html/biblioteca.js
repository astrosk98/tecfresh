/* ============================================================
   TECFRESH - BIBLIOTECA DOCUMENTAL
   BIBLIOTECA.JS
============================================================ */

document.addEventListener("DOMContentLoaded", function () {

    /* ========================================================
       ELEMENTOS
    ======================================================== */

    const searchInput = document.getElementById("librarySearch");
    const searchButton = document.getElementById("librarySearchBtn");

    const tableBody = document.getElementById("libraryTableBody");
    const counter = document.getElementById("libraryCounter");
    const emptyMessage = document.getElementById("libraryEmpty");

    const title = document.getElementById("libraryTitle");
    const description = document.getElementById("libraryDescription");

    const headerSearch = document.getElementById("libraryHeaderSearch");
    const headerInput = document.getElementById("libraryHeaderInput");

    const menuToggle = document.getElementById("tfDocsMenuToggle");
    const navigation = document.getElementById("tfDocsNavigation");

    /* ========================================================
       CATEGORÍA URL
    ======================================================== */

    const params = new URLSearchParams(window.location.search);

    const categoria = params.get("categoria") || "todos";

    /* ========================================================
       NOMBRES DE CATEGORÍAS
    ======================================================== */

    const nombresCategorias = {

        todos: "Biblioteca de documentos",
        manuales: "Biblioteca de manuales",
        catalogos: "Biblioteca de catálogos",
        fichas: "Biblioteca de fichas técnicas",
        certificados: "Biblioteca de certificados",
        guias: "Biblioteca de guías de usuario",
        homologaciones: "Biblioteca de homologaciones"

    };

    /* ========================================================
       DESCRIPCIONES
    ======================================================== */

    const descripcionesCategorias = {

        todos:
            "Busca por modelo, código de catálogo o descripción.",

        manuales:
            "Consulta manuales de funcionamiento, instalación y configuración de nuestros equipos.",

        catalogos:
            "Consulta catálogos de productos, marcas e instrumentos.",

        fichas:
            "Consulta especificaciones técnicas, características y rangos de medición.",

        certificados:
            "Consulta certificados de calibración y documentación de trazabilidad.",

        guias:
            "Consulta guías de usuario, procedimientos y configuraciones.",

        homologaciones:
            "Consulta documentos de homologación y aprobaciones técnicas."

    };

    if (title) {

        title.textContent =
            nombresCategorias[categoria] ||
            nombresCategorias.todos;

    }

    if (description) {

        description.textContent =
            descripcionesCategorias[categoria] ||
            descripcionesCategorias.todos;

    }

    /* ========================================================
       DOCUMENTOS DE EJEMPLO

       REEMPLAZA ESTOS REGISTROS CON TUS DOCUMENTOS REALES.

       pdf:
       Ruta del archivo PDF.

       video:
       URL del video.

       categoria:
       manuales
       catalogos
       fichas
       certificados
       guias
       homologaciones
    ======================================================== */

    const documentos = [

        {
            modelo: "PAL-1",
            codigo: "3810",
            descripcion: "Refractómetro digital PAL-1",
            categoria: "manuales",
            pdf: "documentos/manuales/PAL-1.pdf",
            video: ""
        },

        {
            modelo: "PAL-1",
            codigo: "3810",
            descripcion: "Video de uso del refractómetro PAL-1",
            categoria: "guias",
            pdf: "",
            video: "https://www.youtube.com/"
        },

        {
            modelo: "PAL-1 BLT/A+W",
            codigo: "3810A",
            descripcion: "Refractómetro PAL-1 BLT/A+W",
            categoria: "manuales",
            pdf: "documentos/manuales/PAL-1-BLT.pdf",
            video: ""
        },

        {
            modelo: "PAL-2",
            codigo: "3820",
            descripcion: "Refractómetro digital PAL-2",
            categoria: "fichas",
            pdf: "documentos/fichas/PAL-2.pdf",
            video: ""
        },

        {
            modelo: "PAL-3",
            codigo: "3830",
            descripcion: "Refractómetro digital PAL-3",
            categoria: "catalogos",
            pdf: "documentos/catalogos/PAL.pdf",
            video: ""
        },

        {
            modelo: "PAL-α",
            codigo: "3840",
            descripcion: "Refractómetro digital PAL Alpha",
            categoria: "certificados",
            pdf: "",
            video: ""
        }

    ];

    /* ========================================================
       ESCAPAR HTML
    ======================================================== */

    function escapar(texto) {

        return String(texto || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");

    }

    /* ========================================================
       NORMALIZAR TEXTO
    ======================================================== */

    function normalizar(texto) {

        return String(texto || "")
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .trim();

    }

    /* ========================================================
       RENDERIZAR DOCUMENTOS
    ======================================================== */

    function renderizarDocumentos() {

        if (!tableBody) return;

        const textoBusqueda = normalizar(
            searchInput ? searchInput.value : ""
        );

        /* FILTRAR */

        const filtrados = documentos.filter(function (doc) {

            const coincideCategoria =
                categoria === "todos" ||
                doc.categoria === categoria;

            const datos = normalizar(
                doc.modelo + " " +
                doc.codigo + " " +
                doc.descripcion + " " +
                doc.categoria
            );

            const coincideBusqueda =
                textoBusqueda === "" ||
                datos.includes(textoBusqueda);

            return coincideCategoria && coincideBusqueda;

        });

        /* LIMPIAR TABLA */

        tableBody.innerHTML = "";

        /* GENERAR FILAS */

        filtrados.forEach(function (doc) {

            const fila = document.createElement("tr");

            /* PDF */

            let botonPDF = "";

            if (doc.pdf) {

                botonPDF = `
                    <a
                        class="library-action library-action-pdf"
                        href="${escapar(doc.pdf)}"
                        target="_blank"
                        rel="noopener noreferrer">

                        <i class="fa-solid fa-file-pdf"></i>
                        Abrir PDF

                    </a>
                `;

            } else {

                botonPDF = `
                    <span class="library-unavailable">
                        —
                    </span>
                `;

            }

            /* VIDEO */

            let botonVideo = "";

            if (doc.video) {

                botonVideo = `
                    <a
                        class="library-action library-action-video"
                        href="${escapar(doc.video)}"
                        target="_blank"
                        rel="noopener noreferrer">

                        <i class="fa-solid fa-circle-play"></i>
                        Ver video

                    </a>
                `;

            } else {

                botonVideo = `
                    <span class="library-unavailable">
                        —
                    </span>
                `;

            }

            /* FILA */

            fila.innerHTML = `

                <td class="library-model">
                    ${escapar(doc.modelo)}
                </td>

                <td class="library-code">
                    ${escapar(doc.codigo)}
                </td>

                <td class="library-description">
                    ${escapar(doc.descripcion)}
                </td>

                <td>
                    ${botonPDF}
                </td>

                <td>
                    ${botonVideo}
                </td>

            `;

            tableBody.appendChild(fila);

        });

        /* CONTADOR */

        if (counter) {

            counter.textContent =
                filtrados.length === 1
                    ? "1 documento"
                    : filtrados.length + " documentos";

        }

        /* MENSAJE VACÍO */

        if (emptyMessage) {

            emptyMessage.style.display =
                filtrados.length === 0
                    ? "block"
                    : "none";

        }

    }

    /* ========================================================
       BUSCADOR
    ======================================================== */

    if (searchInput) {

        searchInput.addEventListener(
            "input",
            renderizarDocumentos
        );

        searchInput.addEventListener(
            "keydown",
            function (event) {

                if (event.key === "Enter") {

                    event.preventDefault();
                    renderizarDocumentos();

                }

            }
        );

    }

    if (searchButton) {

        searchButton.addEventListener(
            "click",
            renderizarDocumentos
        );

    }

    /* ========================================================
       BUSCADOR HEADER
    ======================================================== */

    if (headerSearch) {

        headerSearch.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();

                const texto = headerInput
                    ? headerInput.value.trim()
                    : "";

                if (searchInput && texto !== "") {

                    searchInput.value = texto;

                    renderizarDocumentos();

                    const content = document.querySelector(
                        ".library-content"
                    );

                    if (content) {

                        content.scrollIntoView({
                            behavior: "smooth",
                            block: "start"
                        });

                    }

                }

            }
        );

    }

    /* ========================================================
       MENÚ RESPONSIVE
    ======================================================== */

    function cerrarMenu() {

        if (!navigation || !menuToggle) return;

        navigation.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        const icon = menuToggle.querySelector("i");

        if (icon) {

            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");

        }

    }

    if (menuToggle && navigation) {

        menuToggle.addEventListener(
            "click",
            function (event) {

                event.stopPropagation();

                const abierto =
                    navigation.classList.toggle("open");

                menuToggle.setAttribute(
                    "aria-expanded",
                    String(abierto)
                );

                const icon = menuToggle.querySelector("i");

                if (icon) {

                    icon.classList.toggle(
                        "fa-bars",
                        !abierto
                    );

                    icon.classList.toggle(
                        "fa-xmark",
                        abierto
                    );

                }

            }
        );

        /* CERRAR FUERA */

        document.addEventListener(
            "click",
            function (event) {

                if (
                    !navigation.contains(event.target) &&
                    !menuToggle.contains(event.target)
                ) {

                    cerrarMenu();

                }

            }
        );

        /* CERRAR AL SELECCIONAR */

        navigation.querySelectorAll("a").forEach(
            function (link) {

                link.addEventListener(
                    "click",
                    cerrarMenu
                );

            }
        );

        /* CERRAR AL CAMBIAR A DESKTOP */

        window.addEventListener(
            "resize",
            function () {

                if (window.innerWidth > 1024) {
                    cerrarMenu();
                }

            }
        );

    }

    /* ========================================================
       INICIALIZACIÓN
    ======================================================== */

    renderizarDocumentos();

});
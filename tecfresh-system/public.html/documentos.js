/* ============================================================
   TECFRESH - CENTRO DOCUMENTAL
   DOCUMENTOS.JS
============================================================ */

document.addEventListener("DOMContentLoaded", function () {

    /* ========================================================
       ELEMENTOS
    ======================================================== */

    const searchInput = document.getElementById("docsSearch");
    const searchButton = document.getElementById("docsSearchBtn");

    const filtersContainer = document.getElementById("docsFilters");
    const filterButtons = filtersContainer
        ? filtersContainer.querySelectorAll("button[data-filter]")
        : [];

    const cards = document.querySelectorAll(".docs-card");
    const counter = document.getElementById("docsCounter");
    const emptyMessage = document.getElementById("docsEmpty");

    const menuToggle = document.getElementById("tfDocsMenuToggle");
    const navigation = document.getElementById("tfDocsNavigation");

    const headerSearch = document.getElementById("docsHeaderSearch");
    const headerInput = document.getElementById("docsHeaderInput");

    /* ========================================================
       ESTADO
    ======================================================== */

    let activeFilter = "todos";

    /* ========================================================
       NORMALIZAR TEXTO
    ======================================================== */

    function normalizarTexto(texto) {

        return String(texto || "")
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .trim();

    }

    /* ========================================================
       FILTRAR DOCUMENTOS
    ======================================================== */

    function filtrarDocumentos() {

        const searchText = normalizarTexto(
            searchInput ? searchInput.value : ""
        );

        let visibleCount = 0;

        cards.forEach(function (card) {

            const category = card.dataset.category || "";

            const searchData = normalizarTexto(
                (card.dataset.search || "") +
                " " +
                card.textContent
            );

            const matchesCategory =
                activeFilter === "todos" ||
                category === activeFilter;

            const matchesSearch =
                searchText === "" ||
                searchData.includes(searchText);

            const visible =
                matchesCategory && matchesSearch;

            card.style.display = visible ? "flex" : "none";

            if (visible) {
                visibleCount++;
            }

        });

        /* CONTADOR */

        if (counter) {

            counter.textContent =
                visibleCount === 1
                    ? "1 categoría"
                    : visibleCount + " categorías";

        }

        /* MENSAJE VACÍO */

        if (emptyMessage) {

            emptyMessage.style.display =
                visibleCount === 0 ? "block" : "none";

        }

    }

    /* ========================================================
       FILTROS
    ======================================================== */

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            activeFilter = button.dataset.filter || "todos";

            filtrarDocumentos();

        });

    });

    /* ========================================================
       BUSCADOR
    ======================================================== */

    if (searchInput) {

        searchInput.addEventListener(
            "input",
            filtrarDocumentos
        );

        searchInput.addEventListener(
            "keydown",
            function (event) {

                if (event.key === "Enter") {

                    event.preventDefault();
                    filtrarDocumentos();

                }

            }
        );

    }

    if (searchButton) {

        searchButton.addEventListener(
            "click",
            filtrarDocumentos
        );

    }

    /* ========================================================
       BOTÓN LIMPIAR BÚSQUEDA
       (SI EN EL FUTURO SE AGREGA)
    ======================================================== */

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

                const isOpen =
                    navigation.classList.toggle("open");

                menuToggle.setAttribute(
                    "aria-expanded",
                    String(isOpen)
                );

                const icon = menuToggle.querySelector("i");

                if (icon) {

                    icon.classList.toggle(
                        "fa-bars",
                        !isOpen
                    );

                    icon.classList.toggle(
                        "fa-xmark",
                        isOpen
                    );

                }

            }
        );

        /* CERRAR AL CLIC FUERA */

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

        /* CERRAR AL CAMBIAR TAMAÑO */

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
       BUSCADOR DEL HEADER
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

                    activeFilter = "todos";

                    filterButtons.forEach(
                        function (button) {

                            button.classList.toggle(
                                "active",
                                button.dataset.filter === "todos"
                            );

                        }
                    );

                    filtrarDocumentos();

                    const librarySection =
                        document.getElementById("docs-library");

                    if (librarySection) {

                        librarySection.scrollIntoView({
                            behavior: "smooth",
                            block: "start"
                        });

                    }

                }

            }
        );

    }

    /* ========================================================
       INICIALIZACIÓN
    ======================================================== */

    filtrarDocumentos();

});
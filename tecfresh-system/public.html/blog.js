
/* =========================================================
   TECFRESH BLOG - JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const blogGrid = document.getElementById("blogGrid");
    const blogFilters = document.getElementById("blogFilters");
    const blogSearch = document.getElementById("blogSearch");
    const blogEmpty = document.getElementById("blogEmpty");
    const blogLoadMore = document.getElementById("blogLoadMore");

    const blogDialog = document.getElementById("blogDialog");
    const blogDialogClose = document.getElementById("blogDialogClose");

    let categoriaActual = "Todas";
    let busquedaActual = "";
    let cantidadVisible = 6;

    document.getElementById("blogYear").textContent =
        new Date().getFullYear();

    /* =====================================================
       ARTÍCULOS
       Agrega aquí tus publicaciones
    ===================================================== */

    const articulos = [

        {
            id: 1,
            categoria: "Agricultura",
            fecha: "2026-11-01",
            titulo: "Tecnología y precisión para una agricultura más eficiente",
            resumen: "Descubre cómo la medición y el monitoreo permiten optimizar el manejo de los cultivos.",
            imagen: "img/blog/agricultura.jpg",
            contenido: `
                <p>La agricultura moderna requiere información confiable
                para mejorar la productividad y optimizar los recursos.</p>

                <p>El monitoreo de variables como humedad del suelo,
                temperatura, conductividad eléctrica y condiciones
                ambientales permite tomar decisiones más precisas.</p>

                <p>La tecnología de medición contribuye a una agricultura
                más eficiente, sostenible y competitiva.</p>
            `
        },

        {
            id: 2,
            categoria: "Alimentos",
            fecha: "2026-10-25",
            titulo: "Calidad alimentaria: medir para garantizar resultados",
            resumen: "La importancia de controlar parámetros de calidad durante los procesos agroindustriales.",
            imagen: "img/blog/alimentos.jpg",
            contenido: `
                <p>El control de calidad es fundamental para garantizar
                productos alimentarios seguros y uniformes.</p>

                <p>Los instrumentos de medición permiten evaluar
                parámetros físicos y químicos durante la producción,
                procesamiento y almacenamiento.</p>
            `
        },

        {
            id: 3,
            categoria: "Agua y riego",
            fecha: "2026-10-20",
            titulo: "El agua como recurso estratégico en la agricultura",
            resumen: "Monitorear el agua permite optimizar el riego y mejorar la eficiencia de los cultivos.",
            imagen: "img/blog/agua.jpg",
            contenido: `
                <p>La gestión eficiente del agua es uno de los principales
                desafíos de la agricultura.</p>

                <p>El monitoreo de parámetros del agua y del suelo
                permite optimizar los sistemas de riego y mejorar
                el aprovechamiento de los recursos.</p>
            `
        },

        {
            id: 4,
            categoria: "Laboratorio",
            fecha: "2026-10-15",
            titulo: "El laboratorio como aliado de la industria",
            resumen: "La precisión analítica permite respaldar decisiones técnicas y procesos productivos.",
            imagen: "img/blog/laboratorio.jpg",
            contenido: `
                <p>Los laboratorios cumplen un papel esencial en el
                análisis, control y validación de los procesos
                agroindustriales.</p>

                <p>La selección adecuada de instrumentos y métodos
                de medición contribuye a obtener resultados
                confiables y reproducibles.</p>
            `
        },

        {
            id: 5,
            categoria: "Tecnología",
            fecha: "2026-10-10",
            titulo: "Innovación tecnológica para mejores decisiones",
            resumen: "Conoce cómo la instrumentación transforma la manera de medir y analizar.",
            imagen: "img/blog/tecnologia.jpg",
            contenido: `
                <p>La innovación tecnológica permite acceder a información
                más precisa y oportuna.</p>

                <p>La integración de instrumentos, sensores y sistemas
                de monitoreo facilita el análisis de datos y fortalece
                la toma de decisiones.</p>
            `
        },

        {
            id: 6,
            categoria: "Agricultura",
            fecha: "2026-10-05",
            titulo: "Monitoreo del suelo: información para cada cultivo",
            resumen: "Conoce la importancia de medir las condiciones del suelo para mejorar el manejo agrícola.",
            imagen: "img/blog/suelo.jpg",
            contenido: `
                <p>El suelo presenta variaciones que influyen directamente
                en el desarrollo de los cultivos.</p>

                <p>Medir sus propiedades permite comprender mejor
                las condiciones de crecimiento y planificar
                estrategias de manejo.</p>
            `
        },

        {
            id: 7,
            categoria: "Alimentos",
            fecha: "2026-09-30",
            titulo: "Instrumentos de medición en la agroindustria",
            resumen: "La instrumentación especializada contribuye al control y mejora de los procesos.",
            imagen: "img/blog/instrumentos.jpg",
            contenido: `
                <p>Los instrumentos de medición permiten controlar
                parámetros relevantes en distintas etapas
                de los procesos agroindustriales.</p>
            `
        },

        {
            id: 8,
            categoria: "Agua y riego",
            fecha: "2026-09-25",
            titulo: "Monitoreo de parámetros para una mejor gestión del agua",
            resumen: "La medición de variables del agua ayuda a evaluar su calidad y uso.",
            imagen: "img/blog/agua.jpg",
            contenido: `
                <p>El monitoreo de parámetros fisicoquímicos
                permite evaluar la calidad del agua y apoyar
                su gestión en diferentes aplicaciones.</p>
            `
        },

        {
            id: 9,
            categoria: "Laboratorio",
            fecha: "2026-09-20",
            titulo: "Precisión y confiabilidad en el análisis",
            resumen: "La calidad de los resultados depende de instrumentos, métodos y buenas prácticas.",
            imagen: "img/blog/laboratorio.jpg",
            contenido: `
                <p>La confiabilidad analítica requiere instrumentos
                adecuados, procedimientos establecidos y
                buenas prácticas de laboratorio.</p>
            `
        }

    ];

    /* =====================================================
       UTILIDADES
    ===================================================== */

    function escaparHTML(texto) {
        return String(texto).replace(/[&<>"']/g, caracter => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[caracter]));
    }

    function formatearFecha(fecha) {
        const opciones = {
            day: "2-digit",
            month: "long",
            year: "numeric"
        };

        return new Date(fecha + "T12:00:00").toLocaleDateString(
            "es-PE",
            opciones
        );
    }

    /* =====================================================
       FILTRAR ARTÍCULOS
    ===================================================== */

    function obtenerArticulosFiltrados() {

        return articulos.filter(articulo => {

            const coincideCategoria =
                categoriaActual === "Todas" ||
                articulo.categoria === categoriaActual;

            const texto = (
                articulo.titulo + " " +
                articulo.resumen + " " +
                articulo.categoria
            ).toLowerCase();

            const coincideBusqueda =
                texto.includes(busquedaActual);

            return coincideCategoria && coincideBusqueda;

        });

    }

    /* =====================================================
       CREAR TARJETA
    ===================================================== */

    function crearTarjeta(articulo) {

        return `
            <article class="blog-card">

                <a href="#"
                   class="blog-card-image"
                   data-open="${articulo.id}">

                    <img
                        src="${escaparHTML(articulo.imagen)}"
                        alt="${escaparHTML(articulo.titulo)}"
                        loading="lazy"
                        onerror="this.style.display='none'">

                    <span class="blog-card-category">
                        ${escaparHTML(articulo.categoria)}
                    </span>

                </a>

                <div class="blog-card-content">

                    <time class="blog-card-date">
                        ${formatearFecha(articulo.fecha)}
                    </time>

                    <h3>
                        ${escaparHTML(articulo.titulo)}
                    </h3>

                    <p>
                        ${escaparHTML(articulo.resumen)}
                    </p>

                    <a href="#"
                       class="blog-card-link"
                       data-open="${articulo.id}">
                        Leer artículo <span>→</span>
                    </a>

                </div>

            </article>
        `;
    }

    /* =====================================================
       MOSTRAR ARTÍCULOS
    ===================================================== */

    function mostrarArticulos() {

        const filtrados = obtenerArticulosFiltrados();

        const visibles = filtrados.slice(0, cantidadVisible);

        blogGrid.innerHTML = visibles
            .map(crearTarjeta)
            .join("");

        blogEmpty.hidden = filtrados.length !== 0;

        blogLoadMore.hidden =
            visibles.length >= filtrados.length;

        activarEnlacesArticulos();

    }

    /* =====================================================
       FILTROS
    ===================================================== */

    blogFilters.addEventListener("click", evento => {

        const boton = evento.target.closest("[data-category]");

        if (!boton) return;

        categoriaActual = boton.dataset.category;

        blogFilters.querySelectorAll(".blog-filter")
            .forEach(btn => btn.classList.remove("active"));

        boton.classList.add("active");

        cantidadVisible = 6;

        mostrarArticulos();

    });

    /* =====================================================
       BUSCADOR
    ===================================================== */

    blogSearch.addEventListener("input", () => {

        busquedaActual = blogSearch.value
            .trim()
            .toLowerCase();

        cantidadVisible = 6;

        mostrarArticulos();

    });

    /* =====================================================
       VER MÁS
    ===================================================== */

    blogLoadMore.addEventListener("click", () => {

        cantidadVisible += 6;

        mostrarArticulos();

    });

    /* =====================================================
       ARTÍCULO DESTACADO
    ===================================================== */

    const destacado = articulos[0];

    if (destacado) {

        document.getElementById("featuredImg").src =
            destacado.imagen;

        document.getElementById("featuredImg").alt =
            destacado.titulo;

        document.getElementById("featuredCategory").textContent =
            destacado.categoria;

        document.getElementById("featuredTitle").textContent =
            destacado.titulo;

        document.getElementById("featuredDescription").textContent =
            destacado.resumen;

        document.getElementById("featuredLink")
            .dataset.open = destacado.id;

        document.getElementById("featuredRead")
            .dataset.open = destacado.id;

    }

    /* =====================================================
       ABRIR ARTÍCULO
    ===================================================== */

    function abrirArticulo(id) {

        const articulo = articulos.find(
            item => item.id === Number(id)
        );

        if (!articulo) return;

        document.getElementById("dialogArticleImage").src =
            articulo.imagen;

        document.getElementById("dialogArticleImage").alt =
            articulo.titulo;

        document.getElementById("dialogArticleCategory").textContent =
            articulo.categoria;

        document.getElementById("dialogArticleDate").textContent =
            formatearFecha(articulo.fecha);

        document.getElementById("dialogArticleTitle").textContent =
            articulo.titulo;

        document.getElementById("dialogArticleSummary").textContent =
            articulo.resumen;

        document.getElementById("dialogArticleBody").innerHTML =
            articulo.contenido;

        blogDialog.showModal();

    }

    function activarEnlacesArticulos() {

        document.querySelectorAll("[data-open]")
            .forEach(enlace => {

                enlace.onclick = evento => {

                    evento.preventDefault();

                    abrirArticulo(enlace.dataset.open);

                };

            });

    }

    /* =====================================================
       CERRAR MODAL
    ===================================================== */

    blogDialogClose.addEventListener("click", () => {
        blogDialog.close();
    });

    blogDialog.addEventListener("click", evento => {

        if (evento.target === blogDialog) {
            blogDialog.close();
        }

    });

    document.addEventListener("keydown", evento => {

        if (evento.key === "Escape" && blogDialog.open) {
            blogDialog.close();
        }

    });

    /* =====================================================
       INICIALIZACIÓN
    ===================================================== */

    mostrarArticulos();

});

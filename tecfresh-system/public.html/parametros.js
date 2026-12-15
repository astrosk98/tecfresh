
/* =========================================================
   PARAMETROS.JS - TECFRESH
   Catálogo de productos por parámetro
   MISMO DISEÑO QUE EL HOME
========================================================= */

(() => {

    "use strict";


    // =====================================================
    // CONFIGURACIÓN
    // =====================================================

    const cliente = window.supabaseClient;

    const LIMITE = 500;

    const IMAGEN_DEFAULT =
        "https://ardzgpxgunynuoeocxsj.supabase.co/storage/v1/object/public/imagenes/MARCA%20DE%20AGUA.png";

    let productos = [];

    let productosParametro = [];

    let parametroActual = "";


    // =====================================================
    // UTILIDADES
    // =====================================================

    function escaparHTML(valor) {

        return String(valor ?? "").replace(/[&<>"']/g, caracter => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[caracter]);

    }


    function normalizar(valor) {

        return String(valor ?? "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .trim()
            .toLowerCase();

    }


    function obtenerTexto(valor) {

        return String(valor ?? "").trim();

    }


    function obtenerLista(valor) {

        if (valor === null || valor === undefined) {
            return [];
        }

        if (Array.isArray(valor)) {

            return valor
                .flatMap(item => obtenerLista(item))
                .filter(Boolean);

        }

        if (typeof valor === "object") {
            return [];
        }

        const texto = String(valor).trim();

        if (!texto) return [];

        try {

            const json = JSON.parse(texto);

            if (Array.isArray(json)) {
                return obtenerLista(json);
            }

        } catch (error) {}

        return texto
            .split(/[;,\n|]/)
            .map(item => item.trim())
            .filter(Boolean);

    }


    // =====================================================
    // PARÁMETROS
    // =====================================================

    function obtenerParametros(producto) {

        return obtenerLista(
            producto.parametros ?? producto.parametro
        );

    }


    function obtenerParametroURL() {

        const params = new URLSearchParams(
            window.location.search
        );

        return obtenerTexto(
            params.get("parametro")
        );

    }


    // =====================================================
    // IMÁGENES
    // =====================================================

    function obtenerImagen(producto) {

        return (
            obtenerTexto(producto.imagen_url) ||
            obtenerTexto(producto.imagen_principal) ||
            obtenerTexto(producto.imagen) ||
            IMAGEN_DEFAULT
        );

    }


    // =====================================================
    // PRECIOS - MISMA MONEDA DEL HOME
    // =====================================================

    function obtenerPrecio(producto) {

        let moneda = "PEN";

        try {

            moneda = localStorage.getItem("currency") || "PEN";

        } catch (error) {}


        const usd = Number(producto.precio_usd);

        const pen = Number(
            producto.precio_soles ??
            producto.precio_pen ??
            producto.precio
        );


        if (moneda === "USD") {

            if (Number.isFinite(usd) && usd > 0) {

                return "US$ " + usd.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                });

            }

            if (Number.isFinite(pen) && pen > 0) {

                return "S/ " + pen.toLocaleString("es-PE", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                });

            }

        } else {

            if (Number.isFinite(pen) && pen > 0) {

                return "S/ " + pen.toLocaleString("es-PE", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                });

            }

            if (Number.isFinite(usd) && usd > 0) {

                return "US$ " + usd.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                });

            }

        }

        return "Consultar precio";

    }


    // =====================================================
    // CONSULTAR PRODUCTOS SUPABASE
    // =====================================================

    async function cargarProductosParametro() {

        const grid = document.getElementById("productosGrid");

        if (!grid) return;


        if (!cliente) {

            mostrarEstado(
                "No se encontró la conexión con Supabase."
            );

            return;

        }


        try {

            grid.innerHTML = `
                <div class="loading-products">
                    Cargando productos...
                </div>
            `;


            let todos = [];

            let desde = 0;


            while (true) {

                const hasta = desde + LIMITE - 1;

                const { data, error } = await cliente

                    .from("productos")

                    .select("*")

                    .order("id", { ascending: true })

                    .range(desde, hasta);


                if (error) throw error;


                const lote = Array.isArray(data) ? data : [];

                todos.push(...lote);


                if (lote.length < LIMITE) break;

                desde += LIMITE;

            }


            productos = todos;

            window.productosGlobal = todos;


            console.log(
                "PRODUCTOS TECFRESH:",
                productos.length
            );


            parametroActual = obtenerParametroURL();


            if (!parametroActual) {

                mostrarEstado(
                    "No se especificó un parámetro en la dirección."
                );

                return;

            }


            mostrarParametroActual();


        } catch (error) {

            console.error(
                "ERROR CARGANDO PRODUCTOS:",
                error
            );

            mostrarEstado(
                "No fue posible cargar los productos."
            );

        }

    }


    // =====================================================
    // BUSCAR PRODUCTOS POR PARÁMETRO
    // =====================================================

    function filtrarProductosParametro(parametro) {

        const buscado = normalizar(parametro);

        return productos.filter(producto => {

            return obtenerParametros(producto).some(valor =>
                normalizar(valor) === buscado
            );

        });

    }


    // =====================================================
    // MOSTRAR PARÁMETRO ACTUAL
    // =====================================================

    function mostrarParametroActual() {

        const titulo = document.getElementById(
            "tituloParametro"
        );

        const descripcion = document.getElementById(
            "descripcionParametro"
        );

        const subtitulo = document.getElementById(
            "subtituloProductos"
        );


        if (titulo) {

            titulo.textContent =
                `Equipos que miden ${parametroActual}`;

        }


        if (descripcion) {

            descripcion.textContent =
                `Consulta los equipos disponibles para medir ${parametroActual}.`;

        }


        if (subtitulo) {

            subtitulo.textContent =
                `Productos por parámetro: ${parametroActual}`;

        }


        productosParametro = filtrarProductosParametro(
            parametroActual
        );


        cargarFiltros(productosParametro);

        aplicarFiltros();

    }


    // =====================================================
    // FILTROS DINÁMICOS
    // =====================================================

    function obtenerCampoFiltro(producto, campo) {

        if (campo === "marca") {

            return obtenerLista(producto.marca);

        }

        if (campo === "tipo") {

            return obtenerLista(
                producto.tipo ??
                producto.tipo_equipo ??
                producto.categoria
            );

        }

        if (campo === "uso") {

            return obtenerLista(producto.uso);

        }

        return [];

    }


    function cargarFiltros(lista) {

        crearOpciones("marcaFiltro", lista, "marca");

        crearOpciones("tipoFiltro", lista, "tipo");

        crearOpciones("usoFiltro", lista, "uso");

        configurarDesplegables();

    }


    function crearOpciones(id, lista, campo) {

        const contenedor = document.getElementById(id);

        if (!contenedor) return;


        const opciones = new Map();


        lista.forEach(producto => {

            obtenerCampoFiltro(producto, campo).forEach(valor => {

                const clave = normalizar(valor);

                if (!clave) return;

                if (!opciones.has(clave)) {
                    opciones.set(clave, valor);
                }

            });

        });


        const ordenadas = Array.from(opciones.values())
            .sort((a, b) => a.localeCompare(b, "es"));


        if (!ordenadas.length) {

            contenedor.innerHTML = `
                <p class="filter-empty">
                    No hay opciones disponibles.
                </p>
            `;

            return;

        }


        // MISMO ESTILO DE OPCIONES DEL HOME

        contenedor.innerHTML = ordenadas.map(opcion => `

            <label>

                <input
                    type="checkbox"
                    value="${escaparHTML(opcion)}"
                    data-campo="${campo}"
                >

                ${escaparHTML(opcion)}

            </label>

        `).join("");

    }


    // =====================================================
    // ABRIR Y CERRAR FILTROS
    // =====================================================


function configurarDesplegables() {

    document.querySelectorAll(
        ".pagina-parametro .filters .filter-toggle"
    ).forEach(boton => {

        const grupo = boton.closest(".filter-group");

        const desplegable = grupo?.querySelector(
            ".filter-dropdown"
        );

        if (!desplegable) {
            console.warn(
                "No se encontró el desplegable:",
                boton
            );
            return;
        }

        // Evitar registrar eventos duplicados
        if (boton.dataset.eventoRegistrado === "true") {
            return;
        }

        boton.dataset.eventoRegistrado = "true";

        boton.setAttribute("aria-expanded", "false");

        boton.addEventListener("click", function (e) {

            e.preventDefault();

            e.stopPropagation();

            const abierto = desplegable.classList.toggle("active");

            boton.setAttribute(
                "aria-expanded",
                String(abierto)
            );

        });

    });

}


    // =====================================================
    // OBTENER SELECCIONES
    // =====================================================

    function obtenerSeleccionados(campo) {

        return Array.from(

            document.querySelectorAll(
                `#${campo}Filtro input[type="checkbox"]:checked`
            )

        ).map(input => normalizar(input.value));

    }


    // =====================================================
    // APLICAR FILTROS
    // =====================================================

    function aplicarFiltros() {

        const marcas = obtenerSeleccionados("marca");

        const tipos = obtenerSeleccionados("tipo");

        const usos = obtenerSeleccionados("uso");


        const resultado = productosParametro.filter(producto => {

            const coincideMarca = !marcas.length ||
                obtenerCampoFiltro(producto, "marca").some(valor =>
                    marcas.includes(normalizar(valor))
                );


            const coincideTipo = !tipos.length ||
                obtenerCampoFiltro(producto, "tipo").some(valor =>
                    tipos.includes(normalizar(valor))
                );


            const coincideUso = !usos.length ||
                obtenerCampoFiltro(producto, "uso").some(valor =>
                    usos.includes(normalizar(valor))
                );


            return (
                coincideMarca &&
                coincideTipo &&
                coincideUso
            );

        });


        mostrarProductos(resultado);


        const contador = document.getElementById(
            "cantidadProductos"
        );

        if (contador) {

            contador.textContent =
                `${resultado.length} ${
                    resultado.length === 1 ? "producto" : "productos"
                }`;

        }


        return resultado;

    }


    window.filtrarProductos = aplicarFiltros;


    // =====================================================
    // LIMPIAR FILTROS
    // =====================================================

    function limpiarFiltros() {

        document.querySelectorAll(
            ".filters input[type='checkbox']"
        ).forEach(input => {

            input.checked = false;

        });


        aplicarFiltros();

    }


    window.limpiarFiltros = limpiarFiltros;


    // =====================================================
    // MOSTRAR PRODUCTOS
    // MISMA ESTRUCTURA HTML DEL HOME
    // =====================================================

    function crearTarjetaProducto(producto) {

        const id = escaparHTML(producto.id);

        const nombre = escaparHTML(
            producto.nombre || "Producto Tecfresh"
        );

        const sku = escaparHTML(
            producto.sku || "-"
        );

        const marca = escaparHTML(
            producto.marca || ""
        );

        const tipo = escaparHTML(
            producto.tipo || producto.tipo_equipo || ""
        );

        const imagen = escaparHTML(
            obtenerImagen(producto)
        );

        const precio = escaparHTML(
            obtenerPrecio(producto)
        );


        return `

            <article
                class="product-card"
                data-product-id="${id}"
                role="button"
                tabindex="0"
                aria-label="Ver producto ${nombre}"
            >

                <div class="product-image">

                    <img
                        src="${imagen}"
                        alt="${nombre}"
                        loading="lazy"
                        onerror="this.onerror=null;this.src='${IMAGEN_DEFAULT}'"
                    >

                </div>


                <div class="product-info">

                    <h3>${nombre}</h3>

                    <p class="sku">
                        SKU: ${sku}
                    </p>

                    <div class="product-tags">

                        ${marca ? `
                            <span class="product-tag">
                                ${marca}
                            </span>
                        ` : ""}

                        ${tipo ? `
                            <span class="product-tag">
                                ${tipo}
                            </span>
                        ` : ""}

                    </div>

                    <div class="product-price">
                        ${precio}
                    </div>

                </div>

            </article>

        `;

    }


    function mostrarProductos(lista) {

        const grid = document.getElementById(
            "productosGrid"
        );

        if (!grid) return;


        // Asegurar que se utilice el mismo estilo del Home.

        grid.classList.add("products-grid");


        if (!lista.length) {

            grid.innerHTML = `

                <div class="loading-products">

                    No se encontraron productos
                    con los filtros seleccionados.

                </div>

            `;

            return;

        }


        grid.innerHTML = lista
            .map(crearTarjetaProducto)
            .join("");


    }


    // =====================================================
    // EVENTOS DE LAS TARJETAS
    // =====================================================

    function configurarEventosTarjetas() {

        const grid = document.getElementById(
            "productosGrid"
        );

        if (!grid) return;


        if (grid.dataset.eventosTarjetas === "true") {
            return;
        }

        grid.dataset.eventosTarjetas = "true";


        function abrirTarjeta(tarjeta) {

            const id = tarjeta?.dataset?.productId;

            if (!id) return;

            window.location.href =
                `product.html?id=${encodeURIComponent(id)}`;

        }


        grid.addEventListener("click", evento => {

            const tarjeta = evento.target.closest(
                ".product-card[data-product-id]"
            );

            if (!tarjeta) return;

            abrirTarjeta(tarjeta);

        });


        grid.addEventListener("keydown", evento => {

            if (
                evento.key !== "Enter" &&
                evento.key !== " "
            ) {
                return;
            }

            const tarjeta = evento.target.closest(
                ".product-card[data-product-id]"
            );

            if (!tarjeta) return;

            evento.preventDefault();

            abrirTarjeta(tarjeta);

        });

    }


    // =====================================================
    // ESTADOS
    // =====================================================

    function mostrarEstado(mensaje) {

        const grid = document.getElementById(
            "productosGrid"
        );

        if (!grid) return;

        grid.className = "products-grid";

        grid.innerHTML = `

            <div class="loading-products">
                ${escaparHTML(mensaje)}
            </div>

        `;

    }


    // =====================================================
    // INICIAR
    // =====================================================

    function iniciar() {

        configurarEventosTarjetas();

        cargarProductosParametro();

    }


    window.cargarProductosParametro =
        cargarProductosParametro;


    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            iniciar,
            { once: true }
        );

    } else {

        iniciar();

    }

})();

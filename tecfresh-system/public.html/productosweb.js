/* =========================================================
   PRODUCTOSWEB.JS - TECFRESH
   Inicio, tienda y parámetros
========================================================= */

const PRODUCTOS_POR_PAGINA = 32;

window.productosVistaActual = [];
window.paginaProductosActual = 1;

/* =====================================================
   MOSTRAR PRODUCTOS
===================================================== */

function mostrarProductos(productos, pagina = 1) {

    const grid = document.getElementById("productosGrid");

    if (!grid) return;

    window.productosVistaActual = Array.isArray(productos)
        ? productos
        : [];

    const lista = window.productosVistaActual;

    const ruta = window.location.pathname.toLowerCase();

    const esTienda = ruta.endsWith("/tienda.html");
    const esParametro = ruta.endsWith("/parametros.html");

    const usaPaginacion = esTienda || esParametro;



// IDENTIFICAR LA PAGINA ACTUAL
const esHome = !esTienda && !esParametro;

// HOME: SOLO PRODUCTOS DESTACADOS

const listaParaMostrar = esHome
    ? lista.filter(producto => producto.destacado === true)
    : lista;


// TOTAL DE PRODUCTOS
const totalProductos = listaParaMostrar.length;

const totalPaginas = Math.ceil(
    totalProductos / PRODUCTOS_POR_PAGINA
);

window.paginaProductosActual = usaPaginacion
    ? Math.max(1, Math.min(pagina, totalPaginas || 1))
    : 1;

const paginaActual = window.paginaProductosActual;

const inicio = usaPaginacion
    ? (paginaActual - 1) * PRODUCTOS_POR_PAGINA
    : 0;

const productosVisibles = usaPaginacion
    ? listaParaMostrar.slice(inicio, inicio + PRODUCTOS_POR_PAGINA)
    : listaParaMostrar;



grid.innerHTML = "";

if (esHome && productosVisibles.length === 0) {
    grid.innerHTML = `
        <div class="loading-products">
            PRONTO PUBLICAREMOS NUESTROS PRODUCTOS DESTACADOS.
        </div>
    `;
}

productosVisibles.forEach(producto => {


        const imagen = producto.imagen_url?.trim()
            || "https://ardzgpxgunynuoeocxsj.supabase.co/storage/v1/object/public/imagenes/MARCA%20DE%20AGUA.png";


const precioPen =
    producto.precio_pen ??
    producto.precio_soles ??
    producto.precio ??
    0;

const precioUsd = producto.precio_usd;

// Identificar la página
const monedaGuardada = localStorage.getItem("currency") || "PEN";

// INICIO: siempre dólares.
// TIENDA Y PARÁMETROS: respetan la moneda seleccionada.
const moneda = esHome ? "USD" : monedaGuardada;

let precioMostrar;

if (moneda === "USD") {
    precioMostrar = Number(precioUsd) > 0
        ? "US$ " + Number(precioUsd).toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        })
        : "Consultar precio";
} else {
    precioMostrar = Number(precioPen) > 0
        ? "S/ " + Number(precioPen).toLocaleString("es-PE", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        })
        : "Consultar precio";
}


        grid.innerHTML += `
            <div class="product-card"
                 onclick="abrirProducto('${producto.id}')">

                <div class="product-image">
                    <img
                        src="${imagen}"
                        alt="${producto.nombre || ''}"
                        loading="lazy"
                        onerror="this.onerror=null; this.src='https://ardzgpxgunynuoeocxsj.supabase.co/storage/v1/object/public/imagenes/MARCA%20DE%20AGUA.png';"
                    >
                </div>

                <div class="product-info">

                    <h3>${producto.nombre || "Producto Tecfresh"}</h3>

                    <p class="sku">
                        SKU: ${producto.sku || "-"}
                    </p>

                    <div class="product-tags">

                        ${producto.marca ? `
                            <span class="product-tag">
                                ${producto.marca}
                            </span>
                        ` : ""}

                        ${producto.tipo ? `
                            <span class="product-tag">
                                ${producto.tipo}
                            </span>
                        ` : ""}

                    </div>

                    <div class="product-price">
                        ${precioMostrar}
                    </div>

                </div>

            </div>
        `;
    });

    /* =====================================================
       PAGINACIÓN
    ===================================================== */

    let paginacion = document.getElementById("paginacionProductos");

    if (!usaPaginacion || totalPaginas <= 1) {

        if (paginacion) paginacion.remove();

        return;
    }

    if (!paginacion) {

        paginacion = document.createElement("nav");

        paginacion.id = "paginacionProductos";

        paginacion.setAttribute(
            "aria-label",
            "Paginación de productos"
        );

        grid.insertAdjacentElement("afterend", paginacion);
    }

    const desde = inicio + 1;

    const hasta = Math.min(
        inicio + PRODUCTOS_POR_PAGINA,
        totalProductos
    );

    let botones = "";

    /* ANTERIOR */

    botones += `
        <button
            type="button"
            data-pagina="${paginaActual - 1}"
            ${paginaActual === 1 ? "disabled" : ""}
        >
            Anterior
        </button>
    `;

    /* NÚMEROS DE PÁGINAS */

    const primera = Math.max(1, paginaActual - 2);

    const ultima = Math.min(
        totalPaginas,
        paginaActual + 2
    );

    if (primera > 1) {

        botones += `
            <button type="button" data-pagina="1">1</button>
        `;

        if (primera > 2) {
            botones += `<span>…</span>`;
        }
    }

    for (let i = primera; i <= ultima; i++) {

        botones += `
            <button
                type="button"
                data-pagina="${i}"
                class="${i === paginaActual ? "pagina-activa" : ""}"
                ${i === paginaActual ? 'aria-current="page"' : ""}
            >
                ${i}
            </button>
        `;
    }

    if (ultima < totalPaginas) {

        if (ultima < totalPaginas - 1) {
            botones += `<span>…</span>`;
        }

        botones += `
            <button
                type="button"
                data-pagina="${totalPaginas}"
            >
                ${totalPaginas}
            </button>
        `;
    }

    /* SIGUIENTE */

    botones += `
        <button
            type="button"
            data-pagina="${paginaActual + 1}"
            ${paginaActual === totalPaginas ? "disabled" : ""}
        >
            Siguiente
        </button>
    `;

    paginacion.innerHTML = `
        <div class="paginacion-resumen">
            Mostrando ${desde}–${hasta} de ${totalProductos} productos
        </div>

        <div class="paginacion-botones">
            ${botones}
        </div>
    `;

    /* EVENTOS DE PAGINACIÓN */

    paginacion.querySelectorAll("button[data-pagina]")
        .forEach(boton => {

            boton.addEventListener("click", () => {

                const nuevaPagina = Number(boton.dataset.pagina);

                if (
                    nuevaPagina < 1 ||
                    nuevaPagina > totalPaginas ||
                    nuevaPagina === window.paginaProductosActual
                ) {
                    return;
                }

                mostrarProductos(
                    window.productosVistaActual,
                    nuevaPagina
                );

                const cabecera = document.querySelector("header");

                const alturaCabecera = cabecera
                    ? cabecera.getBoundingClientRect().height
                    : 120;

                const posicion = grid.getBoundingClientRect().top
                    + window.scrollY
                    - alturaCabecera
                    - 20;

                window.scrollTo({
                    top: Math.max(0, posicion),
                    behavior: "smooth"
                });

            });

        });

}

/* FUNCIÓN GLOBAL */

window.mostrarProductos = mostrarProductos;

/* =====================================================
   CARGA AUTOMÁTICA DE PRODUCTOS TECFRESH
===================================================== */

window.productosGlobal = [];

async function cargarProductosPublicos() {

    const grid = document.getElementById("productosGrid");

    if (!grid) {
        console.warn("No existe productosGrid en esta página.");
        return;
    }

    if (!window.supabaseClient) {
        console.error("No existe conexión con Supabase.");
        return;
    }

    try {

        grid.innerHTML = `
            <div class="loading-products">
                Cargando productos...
            </div>
        `;

        console.log("TECFRESH: Consultando Supabase...");

        const { data, error } = await window.supabaseClient
            .from("productos")
            .select("*")
            .order("created_at", { ascending: false });

        if (error) {
            throw error;
        }

        window.productosGlobal = Array.isArray(data)
            ? data
            : [];

        /* CARGAR FILTROS DESPUÉS DE RECIBIR LOS PRODUCTOS */

        cargarFiltros(window.productosGlobal);

        console.log(
            "PRODUCTOS RECIBIDOS:",
            window.productosGlobal.length
        );

        /* MOSTRAR PRODUCTOS */

        window.mostrarProductos(window.productosGlobal);

        /* AVISAR A LOS DEMÁS COMPONENTES */

        document.dispatchEvent(
            new Event("productosTecfreshCargados")
        );

        console.log("PRODUCTOS MOSTRADOS CORRECTAMENTE.");

    } catch (error) {

        console.error("ERROR AL CARGAR PRODUCTOS:", error);

        grid.innerHTML = `
            <div class="loading-products">
                Error al cargar los productos.
                Revisa la consola.
            </div>
        `;

    }

}

/* REGISTRAR FUNCIÓN GLOBAL */

window.cargarProductosPublicos = cargarProductosPublicos;

/* EJECUTAR AUTOMÁTICAMENTE SI EXISTE EL CATÁLOGO */

if (document.getElementById("productosGrid")) {
    cargarProductosPublicos();
}

/* =====================================================
   ABRIR PÁGINA INDIVIDUAL DEL PRODUCTO
===================================================== */

function abrirProducto(id) {

    if (!id) {
        console.error("No se recibió el ID del producto.");
        return;
    }

    window.location.href =
        `product.html?id=${encodeURIComponent(id)}`;

}

window.abrirProducto = abrirProducto;

/* =====================================================
   PARÁMETROS DINÁMICOS TECFRESH
   LECTURA DESDE SUPABASE
===================================================== */

window.obtenerTodosLosParametros = function(productos) {

    const lista = Array.isArray(productos)
        ? productos
        : (window.productosGlobal || []);

    const parametros = new Map();

    lista.forEach(producto => {

        let valores = producto.parametros;

        if (!valores) return;

        /* SUPABASE TEXT[] DEVUELVE UN ARRAY */

        if (!Array.isArray(valores)) {

            if (typeof valores === "string") {

                try {
                    valores = JSON.parse(valores);
                } catch (error) {
                    valores = valores.split(/[;,\n|]/);
                }

            } else {
                valores = [valores];
            }

        }

        valores.forEach(valor => {

            if (typeof valor !== "string") return;

            const nombre = valor.trim();

            if (!nombre) return;

            const clave = nombre.toLocaleLowerCase("es");

            if (!parametros.has(clave)) {
                parametros.set(clave, nombre);
            }

        });

    });

    return Array.from(parametros.values()).sort(
        (a, b) => a.localeCompare(b, "es")
    );

};

console.log(
    "TECFRESH: FUNCIÓN DE PARÁMETROS REGISTRADA",
    typeof window.obtenerTodosLosParametros
);

/* =====================================================
   FILTROS DE TIENDA
   MARCA - TIPO - USO
===================================================== */

/* NORMALIZAR VALORES */

function normalizarValorFiltro(valor) {

    if (valor === null || valor === undefined) {
        return "";
    }

    return String(valor).trim();

}

/* =====================================================
   CARGAR FILTROS
===================================================== */

function cargarFiltros(productos) {

    cargarOpciones(
        productos,
        "marca",
        "marcaFiltro"
    );

    cargarOpciones(
        productos,
        "tipo",
        "tipoFiltro"
    );

    cargarOpciones(
        productos,
        "uso",
        "usoFiltro"
    );

}

/* =====================================================
   CARGAR OPCIONES DINÁMICAS
===================================================== */

function cargarOpciones(productos, campo, contenedorId) {

    const contenedor = document.getElementById(contenedorId);

    if (!contenedor) {
        console.warn(
            `No se encontró el contenedor de filtro: ${contenedorId}`
        );
        return;
    }

    const lista = Array.isArray(productos)
        ? productos
        : [];

    const valores = new Map();

    lista.forEach(producto => {

        const valor = normalizarValorFiltro(
            producto?.[campo]
        );

        if (!valor) return;

        const clave = valor.toLocaleLowerCase("es");

        if (!valores.has(clave)) {
            valores.set(clave, valor);
        }

    });

    const opciones = Array.from(valores.values()).sort(
        (a, b) => a.localeCompare(
            b,
            "es",
            { sensitivity: "base" }
        )
    );

    if (opciones.length === 0) {

        contenedor.innerHTML = `
            <p class="filter-empty">
                No hay opciones disponibles.
            </p>
        `;

        return;
    }

    contenedor.innerHTML = opciones.map(valor => {

        const valorSeguro = valor
            .replace(/&/g, "&amp;")
            .replace(/"/g, "&quot;");

        const textoSeguro = valor
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");

        return `
            <label class="filter-option">

                <input
                    type="checkbox"
                    data-campo="${campo}"
                    value="${valorSeguro}"
                    onchange="aplicarFiltrosTienda()"
                >

                <span>${textoSeguro}</span>

            </label>
        `;

    }).join("");

}

/* =====================================================
   APLICAR FILTROS
===================================================== */

function aplicarFiltrosTienda() {

    const seleccionados = Array.from(
        document.querySelectorAll(
            '#marcaFiltro input:checked, ' +
            '#tipoFiltro input:checked, ' +
            '#usoFiltro input:checked'
        )
    );

    const filtros = {};

    seleccionados.forEach(input => {

        const campo = input.dataset.campo;

        if (!campo) return;

        if (!filtros[campo]) {
            filtros[campo] = [];
        }

        filtros[campo].push(
            input.value
                .toLocaleLowerCase("es")
                .trim()
        );

    });

    const productos = Array.isArray(window.productosGlobal)
        ? window.productosGlobal
        : [];

    const filtrados = productos.filter(producto => {

        return Object.entries(filtros).every(
            ([campo, valores]) => {

                const valorProducto = normalizarValorFiltro(
                    producto?.[campo]
                ).toLocaleLowerCase("es");

                return valores.includes(valorProducto);

            }
        );

    });

    /* REINICIAR PAGINACIÓN */

    window.paginaProductosActual = 1;

    /* MOSTRAR PRODUCTOS FILTRADOS */

    window.mostrarProductos(filtrados, 1);

}

/* =====================================================
   LIMPIAR FILTROS
===================================================== */

function limpiarFiltrosTienda() {

    document.querySelectorAll(
        '#marcaFiltro input[type="checkbox"], ' +
        '#tipoFiltro input[type="checkbox"], ' +
        '#usoFiltro input[type="checkbox"]'
    ).forEach(input => {

        input.checked = false;

    });

    window.paginaProductosActual = 1;

    window.mostrarProductos(
        window.productosGlobal || [],
        1
    );

}

/* =====================================================
   REGISTRAR FUNCIONES GLOBALES
===================================================== */

window.cargarFiltros = cargarFiltros;

window.cargarOpciones = cargarOpciones;

window.aplicarFiltrosTienda = aplicarFiltrosTienda;

window.limpiarFiltrosTienda = limpiarFiltrosTienda;

/* =====================================================
   FIN DE PRODUCTOSWEB.JS - TECFRESH
===================================================== */
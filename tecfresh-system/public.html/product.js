
/* =========================================================
   PRODUCT.JS - TECFRESH
   FICHA INDIVIDUAL DE PRODUCTOS
   Supabase | Galería | Precios | Stock
   Especificaciones | Documentos | Relacionados
   Buscador | Cantidad | Pestañas
========================================================= */

"use strict";

(() => {

    // =====================================================
    // CONFIGURACIÓN
    // =====================================================

    const cliente = window.supabaseClient;

    const TABLA_PRODUCTOS = "productos";

    const TABLA_ESPECIFICACIONES = "producto_especificaciones";

    const IMAGEN_DEFAULT =
        "https://ardzgpxgunynuoeocxsj.supabase.co/storage/v1/object/public/imagenes/MARCA%20DE%20AGUA.png";

    const PARAMETROS_URL = new URLSearchParams(
        window.location.search
    );

    const PRODUCTO_ID = PARAMETROS_URL.get("id");


    // =====================================================
    // UTILIDADES
    // =====================================================

    const elemento = id => document.getElementById(id);


    function escaparHTML(valor) {

        return String(valor ?? "").replace(/[&<>"']/g, caracter => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[caracter]);

    }


    function texto(valor) {

        if (valor === null || valor === undefined) {
            return "";
        }

        return String(valor).trim();

    }


    function numero(valor) {

        if (
            valor === null ||
            valor === undefined ||
            valor === ""
        ) {
            return null;
        }

        const resultado = Number(
            String(valor).replace(/,/g, "").trim()
        );

        return Number.isFinite(resultado) ? resultado : null;

    }


    function monedaActual() {

        try {

            return localStorage.getItem("currency") || "PEN";

        } catch (error) {

            return "PEN";

        }

    }


    function formatearMoneda(valor, moneda) {

        const numeroPrecio = numero(valor);

        if (numeroPrecio === null || numeroPrecio <= 0) {
            return null;
        }

        if (moneda === "USD") {

            return "US$ " + numeroPrecio.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            });

        }

        return "S/ " + numeroPrecio.toLocaleString("es-PE", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

    }


    function obtenerURLSegura(valor) {

        const valorURL = texto(valor);

        if (!valorURL) return "";

        try {

            const resultado = new URL(
                valorURL,
                window.location.href
            );

            if (
                resultado.protocol !== "https:" &&
                resultado.protocol !== "http:"
            ) {
                return "";
            }

            return resultado.href;

        } catch (error) {

            return "";

        }

    }


    // =====================================================
    // PRECIOS
    // =====================================================

    function obtenerPrecios(producto) {

        const usd = numero(producto.precio_usd);

        const pen = numero(
            producto.precio_soles ??
            producto.precio_pen ??
            producto.precio
        );

        return { usd, pen };

    }


    function mostrarPrecios(producto) {

        const contenedor = elemento("productPrice");

        if (!contenedor) return;

        const precios = obtenerPrecios(producto);

        const moneda = monedaActual();

        let principal = null;
        let monedaPrincipal = moneda;

        let secundario = null;
        let monedaSecundaria = null;


        if (moneda === "USD") {

            if (precios.usd !== null && precios.usd > 0) {

                principal = precios.usd;
                monedaPrincipal = "USD";

                if (precios.pen !== null && precios.pen > 0) {
                    secundario = precios.pen;
                    monedaSecundaria = "PEN";
                }

            } else if (precios.pen !== null && precios.pen > 0) {

                principal = precios.pen;
                monedaPrincipal = "PEN";

            }

        } else {

            if (precios.pen !== null && precios.pen > 0) {

                principal = precios.pen;
                monedaPrincipal = "PEN";

                if (precios.usd !== null && precios.usd > 0) {
                    secundario = precios.usd;
                    monedaSecundaria = "USD";
                }

            } else if (precios.usd !== null && precios.usd > 0) {

                principal = precios.usd;
                monedaPrincipal = "USD";

            }

        }


        if (principal === null) {

            contenedor.textContent = "Consultar precio";

            return;

        }


        const precioPrincipal = formatearMoneda(
            principal,
            monedaPrincipal
        );

        const precioSecundario = secundario !== null
            ? formatearMoneda(secundario, monedaSecundaria)
            : null;


        contenedor.innerHTML = `

            <span class="price-main-value">
                ${escaparHTML(precioPrincipal)}
            </span>

            ${precioSecundario ? `

                <small class="price-secondary-value">
                    También: ${escaparHTML(precioSecundario)}
                </small>

            ` : ""}

        `;

    }


    // =====================================================
    // PARÁMETROS
    // =====================================================

    function obtenerParametros(valor) {

        if (valor === null || valor === undefined) {
            return [];
        }

        if (Array.isArray(valor)) {

            return valor
                .flatMap(item => obtenerParametros(item))
                .filter(Boolean);

        }

        if (typeof valor === "object") {
            return [];
        }

        const contenido = String(valor).trim();

        if (!contenido) return [];


        try {

            const json = JSON.parse(contenido);

            if (Array.isArray(json)) {
                return obtenerParametros(json);
            }

        } catch (error) {
            // El contenido puede ser texto normal.
        }


        return contenido
            .split(/[;,\n|]/)
            .map(item => item.trim())
            .filter(Boolean);

    }


    // =====================================================
    // GALERÍA DE IMÁGENES
    // =====================================================

    function obtenerGaleria(producto) {

        let imagenes = [

            producto.imagen_principal,

            producto.imagen_url,

            producto.imagen_secundaria_1,

            producto.imagen_secundaria_2,

            producto.imagen_secundaria_3

        ];


        let galeria = producto.galeria;


        // Interpretar galería JSON.

        if (typeof galeria === "string") {

            try {

                galeria = JSON.parse(galeria);

            } catch (error) {

                galeria = galeria
                    .split(/[;\n]/)
                    .map(item => item.trim());

            }

        }


        if (Array.isArray(galeria)) {

            galeria.forEach(imagen => {

                if (typeof imagen === "string") {

                    imagenes.push(imagen);

                } else if (
                    imagen &&
                    typeof imagen === "object"
                ) {

                    imagenes.push(
                        imagen.url ||
                        imagen.src ||
                        imagen.imagen_url
                    );

                }

            });

        } else if (
            galeria &&
            typeof galeria === "object"
        ) {

            Object.values(galeria).forEach(imagen => {

                if (typeof imagen === "string") {

                    imagenes.push(imagen);

                } else if (imagen && typeof imagen === "object") {

                    imagenes.push(
                        imagen.url ||
                        imagen.src ||
                        imagen.imagen_url
                    );

                }

            });

        }


        return [...new Set(

            imagenes
                .map(imagen => obtenerURLSegura(imagen))
                .filter(Boolean)

        )];

    }


    function mostrarGaleria(producto) {

        const imagenPrincipal = elemento("productImage");

        const miniaturas = elemento("productThumbs");

        if (!imagenPrincipal || !miniaturas) return;


        const imagenes = obtenerGaleria(producto);

        const imagenInicial = imagenes[0] || IMAGEN_DEFAULT;


        imagenPrincipal.src = imagenInicial;

        imagenPrincipal.alt = texto(producto.nombre) || "Producto Tecfresh";


        imagenPrincipal.onerror = function () {

            this.onerror = null;
            this.src = IMAGEN_DEFAULT;

        };


        miniaturas.innerHTML = "";


        imagenes.forEach((imagen, index) => {

            const thumb = document.createElement("img");

            thumb.src = imagen;

            thumb.alt = `${texto(producto.nombre)} - Imagen ${index + 1}`;

            thumb.loading = "lazy";

            thumb.tabIndex = 0;

            thumb.setAttribute("role", "button");

            thumb.setAttribute(
                "aria-label",
                `Ver imagen ${index + 1}`
            );


            if (index === 0) {
                thumb.classList.add("active");
            }


            thumb.addEventListener("click", () => {

                imagenPrincipal.src = imagen;

                miniaturas.querySelectorAll("img").forEach(img => {

                    img.classList.remove("active");

                });

                thumb.classList.add("active");

            });


            thumb.addEventListener("keydown", event => {

                if (
                    event.key === "Enter" ||
                    event.key === " "
                ) {

                    event.preventDefault();
                    thumb.click();

                }

            });


            miniaturas.appendChild(thumb);

        });

    }


    // =====================================================
    // LOGOS DE MARCAS
    // =====================================================

    function mostrarLogoMarca(marca) {

        const logo = elemento("brandLogo");

        if (!logo) return;


        const nombre = texto(marca)
            .toLowerCase()
            .replace(/\s+/g, "");


        const logos = {

            hanna: "img/marcas/hanna.png",

            atago: "img/marcas/atago.png",

            kestrel: "img/marcas/kestrel.png",

            lamotte: "img/marcas/lamotte.png",

            spoton: "img/marcas/spoton.png",

            spectrum: "img/marcas/spectrum.png",

            hach: "img/marcas/hach.png",

            baxlo: "img/marcas/baxlo.png",

            wagner: "img/marcas/wagner.png",

            horiba: "img/marcas/horiba.png",

            metergroup: "img/marcas/metergroup.png"

        };


        const ruta = logos[nombre];


        if (!ruta) {

            logo.style.display = "none";

            return;

        }


        logo.src = ruta;

        logo.alt = texto(marca);

        logo.style.display = "block";


        logo.onerror = function () {

            this.style.display = "none";

        };

    }


    // =====================================================
    // ETIQUETAS DEL PRODUCTO
    // =====================================================

    function mostrarEtiquetas(producto) {

        const contenedor = document.querySelector(
            ".product-badges"
        );

        if (!contenedor) return;


        const etiquetas = [

            producto.marca,

            producto.categoria,

            producto.tipo

        ].filter(Boolean);


        contenedor.innerHTML = etiquetas.map(etiqueta => `

            <span>
                ${escaparHTML(etiqueta)}
            </span>

        `).join("");

    }


    // =====================================================
    // INFORMACIÓN PRINCIPAL
    // =====================================================

    function mostrarInformacionProducto(producto) {

        const nombre = texto(producto.nombre) || "Producto Tecfresh";

        const titulo = elemento("productTitle");

        if (titulo) {
            titulo.textContent = nombre;
        }


        document.title = `${nombre} | Tecfresh`;


        const descripcionCorta = elemento(
            "productShortDescription"
        );

        if (descripcionCorta) {

            descripcionCorta.textContent =

                texto(producto.descripcion_corta) ||

                texto(producto.descripcion) ||

                "";

        }


        const descripcionLarga = elemento(
            "tabDescription"
        );

        if (descripcionLarga) {

            descripcionLarga.textContent =

                texto(producto.descripcion_larga) ||

                texto(producto.descripcion) ||

                texto(producto.descripcion_corta) ||

                "No hay una descripción adicional registrada.";

        }


        const sku = elemento("productSku");

        if (sku) {

            sku.textContent =

                texto(producto.sku) ||

                texto(producto.codigo_erp) ||

                "-";

        }


        const breadcrumb = elemento("productBreadcrumb");

        if (breadcrumb) {
            breadcrumb.textContent = nombre;
        }


        mostrarLogoMarca(producto.marca);

        mostrarEtiquetas(producto);

        mostrarPrecios(producto);

        mostrarStock(producto);

    }


    // =====================================================
    // STOCK
    // =====================================================

    function mostrarStock(producto) {

        const contenedor = elemento("stockBadge");

        if (!contenedor) return;


        const valor = producto.stock;

        const stockNumero = numero(valor);

        let estado = "consultar";

        let titulo = "Consultar disponibilidad";

        let detalle = "Consulta con nuestro equipo comercial.";


        if (stockNumero !== null) {

            if (stockNumero > 10) {

                estado = "green";

                titulo = "En stock";

                detalle = `${stockNumero} unidades disponibles`;

            } else if (stockNumero > 0) {

                estado = "orange";

                titulo = "Últimas unidades";

                detalle = `Disponibles: ${stockNumero}`;

            } else {

                estado = "red";

                titulo = "Agotado";

                detalle = "Consulta el plazo de reposición.";

            }

        } else {

            const textoStock = texto(valor).toLowerCase();

            if (
                textoStock.includes("existencia") ||
                textoStock.includes("disponible") ||
                textoStock.includes("hay stock")
            ) {

                estado = "green";

                titulo = "Hay existencias";

                detalle = "Consulta la disponibilidad con Tecfresh.";

            } else if (
                textoStock.includes("agotado") ||
                textoStock.includes("sin stock")
            ) {

                estado = "red";

                titulo = "Agotado";

                detalle = "Consulta el plazo de reposición.";

            }

        }


        contenedor.innerHTML = `

            <span class="stock-dot ${estado}"></span>

            <div>

                <strong>${escaparHTML(titulo)}</strong>

                <small>${escaparHTML(detalle)}</small>

            </div>

        `;

    }




/* =====================================================
   CARGAR ESPECIFICACIONES TÉCNICAS REALES
===================================================== */

async function cargarEspecificaciones(productoId) {

    const grid = document.getElementById("specsGrid");

    if (!grid) return;

    grid.innerHTML = `
        <div class="spec-item">
            <span class="spec-value">
                Cargando especificaciones técnicas...
            </span>
        </div>
    `;

    try {

        const { data, error } = await cliente
            .from("producto_especificaciones")
            .select("atributo, valor")
            .eq("producto_id", productoId);

        if (error) {
            throw error;
        }

        const especificaciones = (data || []).filter(spec => {

            return (
                texto(spec.atributo) !== "" &&
                texto(spec.valor) !== ""
            );

        });

        if (especificaciones.length === 0) {

            grid.innerHTML = `
                <div class="spec-item">
                    <span class="spec-value">
                        No hay especificaciones técnicas registradas.
                    </span>
                </div>
            `;

            return;
        }

        grid.innerHTML = especificaciones.map(spec => `

            <div class="spec-item">

                <span class="spec-label">
                    ${escaparHTML(spec.atributo)}
                </span>

                <span class="spec-value">
                    ${escaparHTML(spec.valor)}
                </span>

            </div>

        `).join("");

        console.log(
            "ESPECIFICACIONES CARGADAS:",
            especificaciones
        );

    } catch (error) {

        console.error(
            "ERROR ESPECIFICACIONES:",
            error
        );

        grid.innerHTML = `
            <div class="spec-item">
                <span class="spec-value">
                    No se pudieron cargar las especificaciones técnicas.
                </span>
            </div>
        `;

    }

}




    // =====================================================
    // CARGAR ESPECIFICACIONES DE SUPABASE
    // =====================================================

    async function cargarEspecificaciones(productoId, producto) {

        const grid = elemento("specsGrid");

        if (!grid) return;


        const especificacionesGenerales =
            obtenerEspecificacionesGenerales(producto);


        let especificacionesTecnicas = [];


        try {

            const { data, error } = await cliente

                .from(TABLA_ESPECIFICACIONES)

                .select("*")

                .eq("producto_id", productoId);


            if (error) {

                console.warn(
                    "No se pudieron consultar las especificaciones técnicas:",
                    error.message
                );

            } else if (Array.isArray(data)) {

                especificacionesTecnicas = data.map(spec => ({

                    atributo:

                        spec.atributo ||

                        spec.nombre ||

                        spec.campo ||

                        "Especificación",

                    valor:

                        spec.valor ??

                        spec.contenido ??

                        ""

                }));

            }


        } catch (error) {

            console.warn(
                "Error consultando especificaciones:",
                error
            );

        }


        const todas = [
            ...especificacionesGenerales,
            ...especificacionesTecnicas
        ];


        if (todas.length === 0) {

            grid.innerHTML = `

                <div class="spec-item">

                    <span class="spec-value">
                        No hay especificaciones técnicas registradas.
                    </span>

                </div>

            `;

            return;

        }


        grid.innerHTML = todas.map(spec => `

            <div class="spec-item">

                <span class="spec-label">
                    ${escaparHTML(spec.atributo)}
                </span>

                <span class="spec-value">
                    ${escaparHTML(spec.valor)}
                </span>

            </div>

        `).join("");

    }


    // =====================================================
    // DOCUMENTACIÓN Y RECURSOS
    // =====================================================

    function obtenerDocumentosAdicionales(valor) {

        if (!valor) return [];

        if (Array.isArray(valor)) {

            return valor;

        }


        if (typeof valor === "object") {

            return Object.values(valor);

        }


        const contenido = String(valor).trim();

        if (!contenido) return [];


        try {

            const json = JSON.parse(contenido);

            if (Array.isArray(json)) {
                return json;
            }

            if (json && typeof json === "object") {
                return Object.values(json);
            }

        } catch (error) {

            // Se interpreta como una URL individual.

        }


        return [contenido];

    }


    function mostrarDocumentos(producto) {

        const contenedor = elemento("technicalSheet");

        if (!contenedor) return;


        const documentos = [];


        function agregar(nombre, url, icono, descripcion) {

            const segura = obtenerURLSegura(url);

            if (!segura) return;

            documentos.push({
                nombre,
                url: segura,
                icono,
                descripcion
            });

        }


        agregar(
            "Ficha técnica",
            producto.ficha_tecnica_url,
            "📄",
            "Consultar ficha técnica"
        );


        agregar(
            "Manual de usuario",
            producto.manual_url,
            "📘",
            "Consultar manual"
        );


        agregar(
            "Guía del producto",
            producto.guia_url,
            "📋",
            "Consultar guía"
        );


        agregar(
            "Video demostrativo",
            producto.video_url,
            "🎥",
            "Ver video"
        );


        agregar(
            "Página del fabricante",
            producto.url,
            "🌐",
            "Visitar sitio web"
        );


        const adicionales = obtenerDocumentosAdicionales(
            producto.documentos_adicionales_url
        );


        adicionales.forEach((documento, index) => {

            if (typeof documento === "string") {

                agregar(
                    `Documento adicional ${index + 1}`,
                    documento,
                    "📎",
                    "Abrir documento"
                );

            } else if (
                documento &&
                typeof documento === "object"
            ) {

                agregar(
                    documento.nombre ||
                    documento.titulo ||
                    `Documento adicional ${index + 1}`,

                    documento.url ||
                    documento.href ||
                    documento.archivo,

                    "📎",

                    documento.descripcion ||
                    "Abrir documento"
                );

            }

        });


        if (documentos.length === 0) {

            contenedor.innerHTML = `
                <p>No hay documentos o recursos disponibles para este producto.</p>
            `;

            return;

        }


        contenedor.innerHTML = documentos.map(documento => `

            <a
                href="${escaparHTML(documento.url)}"
                class="resource-card"
                target="_blank"
                rel="noopener noreferrer"
            >

                <div class="resource-icon">
                    ${documento.icono}
                </div>

                <div>

                    <strong>
                        ${escaparHTML(documento.nombre)}
                    </strong>

                    <span>
                        ${escaparHTML(documento.descripcion)}
                    </span>

                </div>

            </a>

        `).join("");

    }


    // =====================================================
    // PRODUCTOS RELACIONADOS
    // =====================================================

    async function cargarRelacionados(producto) {

        const contenedor = elemento("relatedProducts");

        if (!contenedor) return;


        contenedor.innerHTML = "";


        try {

            let consulta = cliente

                .from(TABLA_PRODUCTOS)

                .select(
                    "id,nombre,sku,marca,categoria,imagen_url,imagen_principal,precio_usd,precio_soles,precio"
                )

                .neq("id", producto.id);


            if (texto(producto.categoria)) {

                consulta = consulta.eq(
                    "categoria",
                    producto.categoria
                );

            } else if (texto(producto.marca)) {

                consulta = consulta.eq(
                    "marca",
                    producto.marca
                );

            } else {

                contenedor.innerHTML = `
                    <p>No hay suficientes datos para sugerir productos relacionados.</p>
                `;

                return;

            }


            const { data, error } = await consulta.limit(4);


            if (error) {
                throw error;
            }


            if (!data || data.length === 0) {

                contenedor.innerHTML = `
                    <p>No hay productos relacionados disponibles.</p>
                `;

                return;

            }


            contenedor.innerHTML = data.map(item => {

                const imagen = obtenerURLSegura(
                    item.imagen_principal ||
                    item.imagen_url
                ) || IMAGEN_DEFAULT;


                const precio = obtenerPrecios(item);

                const moneda = monedaActual();

                let mostrarPrecio = null;


                if (moneda === "USD") {

                    mostrarPrecio =
                        precio.usd !== null
                            ? formatearMoneda(precio.usd, "USD")
                            : formatearMoneda(precio.pen, "PEN");

                } else {

                    mostrarPrecio =
                        precio.pen !== null
                            ? formatearMoneda(precio.pen, "PEN")
                            : formatearMoneda(precio.usd, "USD");

                }


                return `

                    <a
                        href="product.html?id=${encodeURIComponent(item.id)}"
                        class="related-product"
                    >

                        <div class="related-product-image">

                            <img
                                src="${escaparHTML(imagen)}"
                                alt="${escaparHTML(item.nombre)}"
                                loading="lazy"
                                onerror="this.onerror=null;this.src='${IMAGEN_DEFAULT}'"
                            >

                        </div>

                        <div class="related-product-info">

                            <small>
                                ${escaparHTML(item.marca || "")}
                            </small>

                            <h3>
                                ${escaparHTML(item.nombre || "Producto Tecfresh")}
                            </h3>

                            <p>
                                SKU: ${escaparHTML(item.sku || "-")}
                            </p>

                            <strong>
                                ${escaparHTML(mostrarPrecio || "Consultar precio")}
                            </strong>

                        </div>

                    </a>

                `;

            }).join("");


        } catch (error) {

            console.error(
                "ERROR PRODUCTOS RELACIONADOS:",
                error
            );

            contenedor.innerHTML = `
                <p>No fue posible cargar los productos relacionados.</p>
            `;

        }

    }


    // =====================================================
    // ERROR DE PRODUCTO
    // =====================================================

    function mostrarErrorProducto(mensaje) {

        console.error(mensaje);


        const layout = document.querySelector(
            ".product-layout"
        );

        const tabs = document.querySelector(
            ".product-tabs"
        );


        if (layout) {

            layout.hidden = true;

        }

        if (tabs) {

            tabs.hidden = true;

        }


        let errorBox = elemento("productLoadError");


        if (!errorBox) {

            errorBox = document.createElement("div");

            errorBox.id = "productLoadError";

            errorBox.className = "product-load-error";

            document.body.insertBefore(
                errorBox,
                document.querySelector(".footer")
            );

        }


        errorBox.innerHTML = `

            <h2>No encontramos este producto</h2>

            <p>
                ${escaparHTML(mensaje)}
            </p>

            <a href="tienda.html">
                Volver a la tienda
            </a>

        `;

    }



    
// =====================================================
// CARGAR PRODUCTO INDIVIDUAL
// =====================================================

async function cargarProducto() {

    console.log("PRODUCT.JS - TECFRESH");

    if (!PRODUCTO_ID) {
        mostrarErrorProducto(
            "No se recibió el identificador del producto."
        );
        return;
    }

    if (!cliente) {
        mostrarErrorProducto(
            "No se pudo conectar con Supabase. Revisa supabase.js."
        );
        return;
    }

    let data;

    // 1. CONSULTAR PRODUCTO
    try {

        console.log("BUSCANDO PRODUCTO:", PRODUCTO_ID);

        const resultado = await cliente
            .from(TABLA_PRODUCTOS)
            .select("*")
            .eq("id", PRODUCTO_ID)
            .maybeSingle();

        if (resultado.error) {
            throw resultado.error;
        }

        data = resultado.data;

        if (!data) {
            mostrarErrorProducto(
                "El producto solicitado no existe."
            );
            return;
        }

    } catch (error) {

        console.error("ERROR CONSULTANDO PRODUCTO:", error);

        mostrarErrorProducto(
            "No fue posible consultar el producto en Supabase."
        );

        return;
    }

    // 2. PRODUCTO ENCONTRADO
    console.log("PRODUCTO ENCONTRADO:", data);

    window.productoActual = data;

    // Quitar mensajes de error anteriores.
    document.getElementById("productLoadError")?.remove();

    // Asegurar que la ficha esté visible.
    const layout = document.querySelector(".product-layout");
    const tabs = document.querySelector(".product-tabs");

    if (layout) layout.hidden = false;
    if (tabs) tabs.hidden = false;

    // 3. MOSTRAR INFORMACIÓN PRINCIPAL
    try {

        mostrarGaleria(data);

        mostrarInformacionProducto(data);

        mostrarDocumentos(data);

    } catch (error) {

        console.error(
            "ERROR MOSTRANDO INFORMACIÓN:",
            error
        );

    }

    // 4. CARGAR SECCIONES SECUNDARIAS
    const resultados = await Promise.allSettled([

        cargarEspecificaciones(data.id),

        cargarRelacionados(data)

    ]);

    resultados.forEach((resultado, index) => {

        if (resultado.status === "rejected") {

            console.error(
                "ERROR EN SECCIÓN:",
                index,
                resultado.reason
            );

        }

    });

    console.log(
        "FICHA TECFRESH CARGADA:",
        data.sku
    );

}


    // =====================================================
    // CANTIDAD
    // =====================================================

    function iniciarCantidad() {

        const cantidad = elemento("qtyInput");

        const sumar = elemento("plusQty");

        const restar = elemento("minusQty");


        if (!cantidad || !sumar || !restar) {
            return;
        }


        sumar.addEventListener("click", () => {

            const actual = Math.max(
                1,
                parseInt(cantidad.value, 10) || 1
            );

            cantidad.value = actual + 1;

        });


        restar.addEventListener("click", () => {

            const actual = Math.max(
                1,
                parseInt(cantidad.value, 10) || 1
            );

            cantidad.value = Math.max(
                1,
                actual - 1
            );

        });

    }


    // =====================================================
    // BUSCADOR
    // =====================================================

    const searchInput = elemento("searchInput");

    const searchResults = elemento("searchResults");

    let temporizadorBusqueda = null;


    function cerrarBuscador() {

        if (!searchResults) return;

        searchResults.style.display = "none";

        searchResults.innerHTML = "";

    }


    function mostrarResultadosBusqueda(productos) {

        if (!searchResults) return;


        searchResults.innerHTML = "";


        if (!productos || productos.length === 0) {

            searchResults.innerHTML = `

                <div class="search-footer">

                    No se encontraron productos.

                </div>

            `;

            searchResults.style.display = "block";

            return;

        }


        searchResults.innerHTML = productos.map(producto => {

            const imagen = obtenerURLSegura(
                producto.imagen_principal ||
                producto.imagen_url
            ) || IMAGEN_DEFAULT;


            const precios = obtenerPrecios(producto);

            const moneda = monedaActual();

            const precio = moneda === "USD"

                ? formatearMoneda(precios.usd, "USD") ||
                  formatearMoneda(precios.pen, "PEN")

                : formatearMoneda(precios.pen, "PEN") ||
                  formatearMoneda(precios.usd, "USD");


            return `

                <a
                    href="product.html?id=${encodeURIComponent(producto.id)}"
                    class="search-item"
                >

                    <img
                        src="${escaparHTML(imagen)}"
                        alt="${escaparHTML(producto.nombre)}"
                        onerror="this.onerror=null;this.src='${IMAGEN_DEFAULT}'"
                    >

                    <div class="search-info">

                        <div class="search-title">

                            ${escaparHTML(producto.nombre)}

                        </div>

                        <div class="search-sku">

                            SKU: ${escaparHTML(producto.sku || "-")}

                        </div>

                        <div class="search-price">

                            ${escaparHTML(precio || "Consultar precio")}

                        </div>

                    </div>

                </a>

            `;

        }).join("");


        searchResults.style.display = "block";

    }


    async function buscarProductos() {

        if (!searchInput || !searchResults || !cliente) {
            return;
        }


        const busqueda = searchInput.value.trim();


        if (busqueda.length < 2) {

            cerrarBuscador();

            return;

        }


        // Evitar caracteres que interfieran con el filtro OR de Supabase.

        const busquedaSegura = busqueda

            .replace(/[,%()"'\\]/g, " ")

            .replace(/\s+/g, " ")

            .trim();


        if (busquedaSegura.length < 2) {

            cerrarBuscador();

            return;

        }


        searchResults.innerHTML = `
            <div class="search-footer">
                Buscando productos...
            </div>
        `;

        searchResults.style.display = "block";


        try {

            const { data, error } = await cliente

                .from(TABLA_PRODUCTOS)

                .select(
                    "id,nombre,sku,marca,categoria,tipo,imagen_url,imagen_principal,precio_usd,precio_soles,precio"
                )

                .or(
                    `nombre.ilike.%${busquedaSegura}%,sku.ilike.%${busquedaSegura}%,marca.ilike.%${busquedaSegura}%`
                )

                .limit(8);


            if (error) {

                throw error;

            }


            mostrarResultadosBusqueda(data);


        } catch (error) {

            console.error(
                "ERROR BUSCADOR TECFRESH:",
                error
            );


            searchResults.innerHTML = `

                <div class="search-footer">

                    No fue posible realizar la búsqueda.

                </div>

            `;

            searchResults.style.display = "block";

        }

    }


    function iniciarBuscador() {

        if (!searchInput || !searchResults) {
            return;
        }


        searchInput.addEventListener("input", () => {

            clearTimeout(temporizadorBusqueda);

            temporizadorBusqueda = setTimeout(
                buscarProductos,
                250
            );

        });


        searchInput.addEventListener("keydown", event => {

            if (event.key === "Enter") {

                event.preventDefault();

                clearTimeout(temporizadorBusqueda);

                buscarProductos();

            }


            if (event.key === "Escape") {

                searchInput.value = "";

                cerrarBuscador();

            }

        });


        document.addEventListener("click", event => {

            if (
                !event.target.closest(".search-wrapper")
            ) {

                cerrarBuscador();

            }

        });

    }


    // =====================================================
    // INICIAR PÁGINA
    // =====================================================

    window.cargarProducto = cargarProducto;

    iniciarCantidad();

    iniciarBuscador();

    cargarProducto();

})();

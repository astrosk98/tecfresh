/* ======================================================
   HERO SLIDER
====================================================== */

document.addEventListener("DOMContentLoaded",()=>{

    const language =
    localStorage.getItem("language") || "es";

    changeLanguage(language);

    const track = document.querySelector(".hero-track");
    const slides = document.querySelectorAll(".hero-slide");

    const next = document.querySelector(".next");
    const prev = document.querySelector(".prev");

    if (track && slides.length) {

        let currentIndex = 0;
        const visibleSlides = 3;

        function updateSlider() {

            const slideWidth =
                slides[0].offsetWidth + 20;

            track.style.transform =
                `translateX(-${currentIndex * slideWidth}px)`;

        }


        /* siguiente */

        next?.addEventListener("click", () => {

            if (currentIndex < slides.length - visibleSlides) {

                currentIndex++;

            } else {

                currentIndex = 0;

            }

            updateSlider();

        });


        /* anterior */

        prev?.addEventListener("click", () => {

            if (currentIndex > 0) {

                currentIndex--;

            } else {

                currentIndex =
                    slides.length - visibleSlides;

            }

            updateSlider();

        });


        /* automático */

        setInterval(() => {

            if (currentIndex < slides.length - visibleSlides) {

                currentIndex++;

            } else {

                currentIndex = 0;

            }

            updateSlider();

        }, 3500);


        window.addEventListener(
            "resize",
            updateSlider
        );

        updateSlider();

    }

});


/* ======================================================
   MEGA MENU
====================================================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const megadropdowns =
            document.querySelectorAll(
                ".mega-dropdown"
            );

        const overlay =
            document.querySelector(
                ".menu-overlay"
            );

        let closeTimer;

        megadropdowns.forEach(dropdown => {

            function abrir() {

                clearTimeout(
                    closeTimer
                );

                megadropdowns.forEach(d => {

                    d.classList.remove(
                        "active"
                    );

                });

                dropdown.classList.add(
                    "active"
                );

                overlay?.classList.add(
                    "active"
                );

            }

            function cerrar() {

                closeTimer = setTimeout(() => {

                    dropdown.classList.remove(
                        "active"
                    );

                    const algunoActivo =

                        document.querySelector(
                            ".mega-dropdown.active"
                        );

                    if (!algunoActivo) {

                        overlay?.classList.remove(
                            "active"
                        );

                    }

                }, 200);

            }

            dropdown.addEventListener(
                "mouseenter",
                abrir
            );

            dropdown.addEventListener(
                "mouseleave",
                cerrar
            );

        });

    });



/* ======================================================
   MENU SANDWICH
====================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const menuBtn =
        document.querySelector(".menu-btn");

    const megaMenu =
        document.querySelector(
            ".mega-dropdown .mega-menu"
        );

    menuBtn?.addEventListener(
        "click",
        (e) => {

            e.stopPropagation();

            megaMenu?.classList.toggle(
                "show-menu"
            );

        });

    document.addEventListener(
        "click",
        () => {

            megaMenu?.classList.remove(
                "show-menu"
            );

        });

    megaMenu?.addEventListener(
        "click",
        (e) => {

            e.stopPropagation();

        });

});


/* ======================================================
   CONTENIDO DINÁMICO MENÚ
====================================================== */

const items =
    document.querySelectorAll(".menu-item");

const title =
    document.getElementById("menuTitle");

const sub =
    document.getElementById("subCategories");

const image =
    document.getElementById("menuImage");


items.forEach(item => {

    item.addEventListener("mouseenter", () => {

        items.forEach(i => {

            i.classList.remove("active");

        });

        item.classList.add("active");

        title.textContent =
            item.dataset.title;

        image.src =
            item.dataset.image;

        sub.innerHTML = "";


let categories = (item.dataset.sub || "")
    .split(",")
    .map(p => p.trim())
    .filter(Boolean);

const esParametro =
    (item.dataset.title || "").trim().toLowerCase() === "parámetro";

if (esParametro) {

    const productos = Array.isArray(window.productosGlobal)
        ? window.productosGlobal
        : [];

    categories = typeof window.obtenerTodosLosParametros === "function"
        ? window.obtenerTodosLosParametros(productos)
        : [];

    if (categories.length === 0) {

        sub.className = "subcategories parameter-layout";

        sub.innerHTML = `
            <p class="parameter-empty">
                No hay parámetros registrados en los productos.
            </p>
        `;

        return;
    }
}

if (!item.dataset.sub && !esParametro) return;


        /* ======================================================
           PARAMETROS
        ====================================================== */

        const parameterMap = {

            "Acidez": "AC",
            "Ácido paracético": "AP",
            "Alcalinidad": "AL",
            "Alcohol": "OH",
            "Aluminio": "Al",
            "Amoníaco": "NH3",
            "Amonio": "NH4",
            "Boro": "B",
            "Brix": "Bx",
            "Bromo": "Br",
            "Bromuro": "Br−",
            "Cadmio": "Cd",
            "Calcio": "Ca",
            "Cianuro": "CN",
            "Cloro": "Cl",
            "Cloruro": "Cl−",
            "Cobre": "Cu",
            "Color": "Co",
            "Conductividad": "EC",
            "Cromo": "Cr",
            "Demanda química de oxígeno": "DQO",
            "Dióxido de azufre": "SO₂",
            "Dióxido de carbono": "CO₂",
            "Dióxido de cloro": "ClO₂",
            "Dureza": "DH"

        };



        /* ======================================================
           TIPO
        ====================================================== */

        const typeMap = {

            "Accesorios": { icon: "🔩", desc: "Complementos" },
            "Electrodos y Sensores": { icon: "📡", desc: "Sensores especializados" },
            "Equipos de laboratorio": { icon: "🧪", desc: "Instrumentación" },
            "Espectrofotómetros": { icon: "🔬", desc: "Análisis óptico" },
            "Fotómetros": { icon: "📷", desc: "Medición" },
            "Instrumentos o Equipos de campo": { icon: "🌱", desc: "Uso agrícola" },
            "Material de laboratorio": { icon: "⚗️", desc: "Consumibles" },
            "Medidores de bolsillo": { icon: "📱", desc: "Compactos" },
            "Medidores de mesa o fijos": { icon: "🖥️", desc: "Instalación fija" },
            "Medidores portátiles": { icon: "🎒", desc: "Portátiles" },
            "Multiparamétricos": { icon: "📊", desc: "Multianálisis" },
            "Reactivos": { icon: "🧫", desc: "Químicos" },
            "Repuestos": { icon: "⚙️", desc: "Partes" },
            "Soluciones buffer y otros": { icon: "🧴", desc: "Calibración" },
            "Test rápidos": { icon: "✅", desc: "Resultados rápidos" },
            "Tituladores": { icon: "🧬", desc: "Análisis volumétrico" }

        };



        /* ======================================================
           USO
        ====================================================== */

        const useMap = {

            "Agua": { icon: "💧", desc: "Calidad y tratamiento" },
            "Alimentos": { icon: "🍎", desc: "Control alimentario" },
            "Clima": { icon: "🌦️", desc: "Monitoreo ambiental" },
            "Laboratorio": { icon: "🧪", desc: "Análisis y precisión" },
            "Planta": { icon: "🌿", desc: "Control agronómico" },
            "Suelo": { icon: "🌱", desc: "Monitoreo agrícola" }

        };



        /* ======================================================
           MARCAS
        ====================================================== */

        const brandMap = {

            "Hanna": "HA",
            "Baxlo": "BX",
            "Isolab": "IS",
            "Atago": "AT",
            "Hach": "HC",
            "Lamotte": "LM",
            "Meter Group": "MG",
            "SpotOn": "SP",
            "SE": "SE",
            "Ritherm": "RT",
            "Spectrum": "SC",
            "Lutron": "LT",
            "Kestrel": "KS",
            "GoGo": "GG",
            "Felix": "FX",
            "Extech": "EX",
            "HoBo": "HB",
            "Irrometer": "IR",
            "Oakton": "OK",
            "Tecfresh": "TF",
            "Whatman": "WM",
            "Wagner": "WG",
            "AMS": "AMS",
            "Control Company": "CC",
            "Gastec": "GS"

        };



        /* PARAMETRO */

        if (item.textContent.includes("Parámetro")) 
            
            {

            sub.className = "subcategories parameter-layout";

            
categories.forEach(cat => {
    const codigo = parameterMap[cat] ||
        cat.substring(0, 2);

    sub.innerHTML += `
        <button
            type="button"
            class="parameter-box"
            data-param="${cat.replace(/"/g, "&quot;")}"
            title="Ver productos que miden ${cat}"
        >
            <div class="parameter-code">${codigo}</div>
            <div class="parameter-name">${cat}</div>
        </button>
    `;
});


        }


        /* TIPO */

        else if (item.textContent.includes("Tipo")) {

            sub.className = "subcategories type-layout";

            categories.forEach(cat => {

                const data = typeMap[cat];

                sub.innerHTML += `

<div class="type-card">

<div class="type-icon">
${data?.icon || "📦"}
</div>

<div class="type-content">

<h4>${cat}</h4>

<p>${data?.desc || ""}</p>

</div>

</div>

`;

            });

        }


        /* USO */

        else if (item.textContent.includes("Uso")) {

            sub.className = "subcategories use-layout";

            categories.forEach(cat => {

                const data = useMap[cat];

                sub.innerHTML += `

<div class="use-card">

<div class="use-icon">
${data?.icon || "📦"}
</div>

<h4>${cat}</h4>

<p>${data?.desc || ""}</p>

</div>

`;

            });

        }


        /* MARCA */

        else if (item.textContent.includes("Marca")) {

            sub.className = "subcategories brand-layout";

            const brandImages = {

                "Hanna": "img/marcas/hanna.png",
                "Baxlo": "img/marcas/baxlo.png",
                "Isolab": "img/marcas/isolab.png",
                "Atago": "img/marcas/atago.png",
                "Hach": "img/marcas/hach.png",
                "Lamotte": "img/marcas/lamotte.png",
                "Meter Group": "img/marcas/metergroup.png",
                "SpotOn": "img/marcas/spoton.png",
                "SE": "img/marcas/se.png",
                "Ritherm": "img/marcas/ritherm.png",
                "Spectrum": "img/marcas/spectrum.png",
                "Lutron": "img/marcas/lutron.png",
                "Kestrel": "img/marcas/kestrel.png",
                "GoGo": "img/marcas/gogo.png",
                "Felix": "img/marcas/felix.png",
                "Extech": "img/marcas/extech.png",
                "HoBo": "img/marcas/hobo.png",
                "Irrometer": "img/marcas/irrometer.png",
                "Horiba": "img/marcas/horiba.png",
                "Tecfresh": "img/marcas/tecfresh.png",
                "Whatman": "img/marcas/whatman.png",
                "Wagner": "img/marcas/wagner.png",
                "AMS": "img/marcas/ams.png",
                "Control Company": "img/marcas/controlcompany.png",
                "Gastec": "img/marcas/gastec.png"

            };

            categories.forEach(cat => {

                sub.innerHTML += `

<div class="brand-card">

<div class="brand-logo">

<img src="${brandImages[cat]}" alt="${cat}" loading="lazy">

</div>

</div>

`;

            });

        }


        /* DEFAULT */

        else {

            categories.forEach(cat => {

                sub.innerHTML += `

<span class="parameter-chip">

${cat}

</span>

`;

            });

        }

    });

});


/*************** CERRAR EVENTOS ***************/
/* cargar automáticamente el primer elemento */

if (items.length > 0) {

    items[0].dispatchEvent(
        new Event("mouseenter")
    );
}


/* =========================================
   FILTRAR PRODUCTOS AL HACER CLIC
   EN UNA TARJETA DE PARÁMETRO
========================================= */

if (sub) {
    sub.addEventListener("click", function(e) {
        const tarjeta = e.target.closest(".parameter-box[data-param]");

        if (!tarjeta) return;

        const parametro = tarjeta.dataset.param;


window.location.href =
    `parametros.html?parametro=${encodeURIComponent(parametro)}`;

    });
}

/* Actualizar el menú cuando terminen de cargar los productos */
document.addEventListener("productosTecfreshCargados", function() {
    const itemParametro = Array.from(items).find(item =>
        (item.dataset.title || "").trim().toLowerCase() === "parámetro"
    );

    if (itemParametro) {
        itemParametro.dispatchEvent(new Event("mouseenter"));
    }
});

/* =====================================
   BUSCADOR TECFRESH
===================================== */

const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");
const searchPreview = document.getElementById("searchPreview");

function cerrarBuscador() {
    if (searchResults) {
        searchResults.classList.remove("active");
        searchResults.innerHTML = "";
    }

    if (searchPreview) {
        searchPreview.classList.remove("active");
        searchPreview.innerHTML = "";
    }
}

/* =====================================================
   FUNCIONES DEL BUSCADOR TECFRESH
===================================================== */

// Evitar que los nombres de productos rompan el HTML.
function escaparTextoHTML(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, caracter => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[caracter]);
}


// Mostrar resultados encontrados.
function mostrarResultadosHeader(productos) {

    if (!searchResults) return;

    if (!productos.length) {
        searchResults.innerHTML = `
            <div class="search-empty">
                No se encontraron productos.
            </div>
        `;

        searchResults.classList.add("active");
        return;
    }

    searchResults.innerHTML = productos.map(producto => `
        <button
            type="button"
            class="search-result-item"
            data-product-id="${escaparTextoHTML(producto.id)}"
        >
            <span>
                ${escaparTextoHTML(
                    producto.nombre || producto.descripcion || "Producto Tecfresh"
                )}
            </span>

            <small>
                SKU: ${escaparTextoHTML(producto.sku || "-")}
                ·
                ${escaparTextoHTML(producto.marca || "")}
            </small>
        </button>
    `).join("");

    searchResults.classList.add("active");
}


// Buscar productos por nombre, SKU, marca o tipo.
function buscarProductosHeader() {

    if (!searchInput || !searchResults) return;

    const termino = searchInput.value
        .trim()
        .toLowerCase();

    if (!termino) {
        cerrarBuscador();
        return;
    }

    const productos = Array.isArray(window.productosGlobal)
        ? window.productosGlobal
        : [];

    if (!productos.length) {

        searchResults.innerHTML = `
            <div class="search-empty">
                Cargando productos...
            </div>
        `;

        searchResults.classList.add("active");
        return;
    }

    const encontrados = productos.filter(producto => {

        const contenido = [
            producto.nombre,
            producto.sku,
            producto.marca,
            producto.tipo,
            producto.categoria,
            producto.descripcion
        ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

        return contenido.includes(termino);

    }).slice(0, 10);

    mostrarResultadosHeader(encontrados);
}



/* =========================================
   PREVISUALIZACIÓN DE PRODUCTO
========================================= */

function mostrarPreviewProducto(id) {

    if (!searchPreview) return;

    const producto = (window.productosGlobal || [])
        .find(p => String(p.id) === String(id));

    if (!producto) return;

    const moneda = localStorage.getItem("currency") || "PEN";

    const precio = moneda === "USD"
        ? "US$ " + Number(producto.precio_usd || 0).toFixed(2)
        : "S/ " + Number(
            producto.precio_pen ||
            producto.precio_soles ||
            producto.precio ||
            0
        ).toFixed(2);

    const imagen = escaparTextoHTML(
        producto.imagen_url ||
        producto.imagen ||
        "img/no-image.png"
    );

    searchPreview.innerHTML = `
        <div class="preview-product-card">

            <div class="preview-product-image">
                <img
                    src="${imagen}"
                    alt="${escaparTextoHTML(producto.nombre || "")}"
                    onerror="this.onerror=null;this.src='img/no-image.png'"
                >
            </div>

            <div class="preview-product-info">

                <span class="preview-product-brand">
                    ${escaparTextoHTML(producto.marca || "TECFRESH")}
                </span>

                <h3>
                    ${escaparTextoHTML(producto.nombre || "Producto")}
                </h3>

                <div class="preview-product-sku">
                    SKU: ${escaparTextoHTML(producto.sku || "-")}
                </div>

                <div class="preview-product-stock">
                    <span>Stock disponible</span>
                    <strong>${escaparTextoHTML(producto.stock ?? 0)}</strong>
                </div>

                <div class="preview-product-price">
                    ${precio}
                </div>

                <p class="preview-product-description">
                    ${escaparTextoHTML(
                        producto.descripcion || "Sin descripción disponible."
                    )}
                </p>

                <button
                    type="button"
                    class="preview-product-button"
                    data-product-id="${escaparTextoHTML(producto.id)}"
                >
                    Ver producto →
                </button>

            </div>
        </div>
    `;

    searchPreview.classList.add("active");
}


/* =========================================
   PREVISUALIZAR Y ABRIR PRODUCTOS
========================================= */


/* =========================================
   PREVISUALIZAR Y ABRIR PRODUCTOS
========================================= */

if (searchResults) {

    // Mostrar vista previa al pasar el cursor
    searchResults.addEventListener("mouseover", function(e) {

        const boton = e.target.closest(".search-result-item");

        if (!boton) return;

        mostrarPreviewProducto(boton.dataset.productId);
    });

    // Abrir producto al hacer clic en su nombre
    searchResults.addEventListener("click", function(e) {

        const boton = e.target.closest(".search-result-item");

        if (!boton) return;

        const id = boton.dataset.productId;

        if (!id) return;

        window.location.href =
            `product.html?id=${encodeURIComponent(id)}`;

    });
}



/* =========================================
   ABRIR PRODUCTO AL HACER CLIC EN SU FICHA
========================================= */

if (searchPreview) {

    searchPreview.style.cursor = "pointer";

    searchPreview.addEventListener("click", function(e) {

        // Evitar que se active dos veces
        e.preventDefault();

        const boton = e.target.closest("[data-product-id]");

        // Obtener el ID del producto de la ficha
        const id = boton
            ? boton.dataset.productId
            : searchPreview.querySelector(
                ".preview-product-button"
              )?.dataset.productId;

        if (!id) {
            console.error("No se encontró el ID del producto.");
            return;
        }

        // Abrir directamente la ficha del producto
        window.location.href =
            `product.html?id=${encodeURIComponent(id)}`;

    });

}





// Buscar mientras se escribe.
if (searchInput) {
    searchInput.addEventListener("input", buscarProductosHeader);
}

// Actualizar búsqueda cuando Supabase termine de cargar productos.
document.addEventListener("productosTecfreshCargados", function() {

    if (searchInput && searchInput.value.trim()) {
        buscarProductosHeader();
    }

});

/* CERRAR LA FICHA Y LOS RESULTADOS AL HACER CLIC FUERA */
document.addEventListener("click", function (e) {
    const buscador = document.querySelector(".header-search");
    const resultados = document.getElementById("searchResults");
    const ficha = document.getElementById("searchPreview");

    if (buscador && !buscador.contains(e.target)) {
        resultados?.classList.remove("active");
        ficha?.classList.remove("active");

        if (ficha) {
            ficha.innerHTML = "";
        }
    }
});



// Buscar mientras se escribe.
if (searchInput) {
    searchInput.addEventListener("input", buscarProductosHeader);
}

// Cerrar ambos paneles al hacer clic fuera del buscador.
document.addEventListener("click", e => {
    const buscador = document.querySelector(".header-search");

    if (buscador && !buscador.contains(e.target)) {
        cerrarBuscador();
    }
});

// Si se borra el texto con Escape, cerrar los paneles.
if (searchInput) {
    searchInput.addEventListener("keydown", e => {
        if (e.key === "Escape") {
            searchInput.value = "";
            cerrarBuscador();
        }
    });
}



const translations = {

    es: {

        deliverToPeru:"Entregar en Perú",
        cart:"Carrito",
        signIn:"Iniciar Sesión",
        createAccount:"Crear cuenta",

        home:"Inicio",
        services:"Servicios",
        contact:"Contacto",
        about:"Nosotros",
        blog:"Blog",

        search:"Buscar",
        searchPlaceholder:"Buscar equipos, marcas, parámetros o aplicaciones...",

        allCategories:"Todas las categorías",
        
        distributors:"Distribuidores Autorizados",
        orders:"Pedidos y tracking",
tracking:"Seguimiento de pedidos",
technicalService:"Servicio técnico",
calibration:"Servicio de calibración",
offers:"Novedades",
        heroTitle:"Soluciones Tecnológicas para agricultura",

        heroDescription:"Instrumentos de medición, sensores y automatización para maximizar precisión, productividad y control.",

        exploreProducts:"Explorar productos",
        viewCategories:"Ver categorías",

        precisionAgriculture:"Agricultura de precisión",

        cropMonitoring:"Monitoreo Nutricional del cultivo",

        cropMonitoringDesc:"Equipos profesionales para medir, analizar y optimizar cada etapa.",

        viewProducts:"Ver productos",

        waterIrrigation:"Agua y riego",
        waterQualityEquipment:"Equipos para calidad de agua",

        brandsWeDistribute:"Marcas que distribuimos",

        mainCategories:"Categorías principales",

        soil:"Suelo",
        water:"Agua",
        plant:"Planta",
        climateIot:"Clima / IoT",
        laboratory:"Laboratorio",
        food:"Alimentos",

        filters:"Filtros",

        allBrands:"Todas las marcas",
        allTypes:"Todos los tipos",
        allUses:"Todos los usos"
    },

    en: {

        deliverToPeru:"Deliver to Peru",
        cart:"Cart",
        signIn:"Sign In",
        createAccount:"Create Account",

        home:"Home",
        services:"Services",
        contact:"Contact",
        about:"About Us",
        blog:"Blog",

        search:"Search",
        searchPlaceholder:"Search equipment, brands, parameters or applications...",

        allCategories:"All Categories",

        distributors:"Authorized Distributors",
        orders:"Orders & Tracking",
tracking:"Order Tracking",
technicalService:"Technical Service",
calibration:"Calibration Service",
offers:"News & Promotions",

        heroTitle:"Technology Solutions for Agriculture",

        heroDescription:"Measurement instruments, sensors and automation to maximize precision, productivity and control.",

        exploreProducts:"Explore Products",
        viewCategories:"View Categories",

        precisionAgriculture:"Precision Agriculture",

        cropMonitoring:"Crop Nutritional Monitoring",

        cropMonitoringDesc:"Professional equipment to measure, analyze and optimize every stage.",

        viewProducts:"View Products",

        waterIrrigation:"Water & Irrigation",
        waterQualityEquipment:"Water Quality Equipment",

        brandsWeDistribute:"Brands We Distribute",

        mainCategories:"Main Categories",

        soil:"Soil",
        water:"Water",
        plant:"Plant",
        climateIot:"Climate / IoT",
        laboratory:"Laboratory",
        food:"Food",

        filters:"Filters",

        allBrands:"All Brands",
        allTypes:"All Types",
        allUses:"All Uses"
    }

};

function changeLanguage(lang) {

    if (!translations[lang]) {
        lang = "es";
    }

    localStorage.setItem(
        "language",
        lang
    );

    if (!translations[lang]) {
        lang = "es";
    }

    localStorage.setItem(
        "language",
        lang
    );

    document
        .querySelectorAll("[data-lang]")
        .forEach(element => {

            const key =
                element.dataset.lang;

            if (translations[lang][key]) {

                element.textContent =
                    translations[lang][key];

            }

        });

    const searchInput =
        document.getElementById(
            "searchInput"
        );

    if (searchInput) {

        searchInput.placeholder =
            translations[lang]
                .searchPlaceholder;

    }

document.addEventListener(
"DOMContentLoaded",
()=>{

    const currency =
    localStorage.getItem(
        "currency"
    ) || "PEN";

    const current =
    document.getElementById(
        "currentCurrency"
    );

    if(current){

        current.textContent =
        currency;

    }

});

}
window.changeLanguage = changeLanguage;

function changeCurrency(currency){

    console.log("MONEDA:", currency);
    localStorage.setItem(
        "currency",
        currency
    );

    const current =
    document.getElementById(
        "currentCurrency"
    );

    if(current){
        current.textContent =
        currency;
    }

    actualizarPrecios();

}


document.addEventListener(
    "DOMContentLoaded",
    () => {

        const idioma =
        localStorage.getItem("language")
        || "es";

        changeLanguage(idioma);

    }
);

function changeCurrency(currency){

    localStorage.setItem(
        "currency",
        currency
    );

    const current =
    document.getElementById(
        "currentCurrency"
    );

    if(current){
        current.textContent =
        currency;
    }

    location.reload();

}



function changeCurrency(currency){

    localStorage.setItem(
        "currency",
        currency
    );

    document.getElementById(
        "currentCurrency"
    ).textContent = currency;

    mostrarProductos(
        productosGlobal
    );

}

window.changeCurrency =
changeCurrency;

function changeCurrency(currency){

    localStorage.setItem(
        "currency",
        currency
    );

    const current =
    document.getElementById(
        "currentCurrency"
    );

    if(current){

        current.textContent =
        currency;

    }

    if(
        typeof mostrarProductos ===
        "function"
    ){

        mostrarProductos(
            productosGlobal
        );

    }

}

window.changeCurrency = changeCurrency;


/* =========================================
   FILTROS TIENDA: ABRIR Y CERRAR
========================================= */

document.addEventListener("click", function (e) {

    const boton = e.target.closest(".filter-toggle");

    // Si se hizo clic en un botón de filtro
    if (boton) {
        e.preventDefault();

        const dropdown = boton.nextElementSibling;

        if (!dropdown || !dropdown.classList.contains("filter-dropdown")) {
            console.warn("No se encontró el desplegable del filtro");
            return;
        }

        // Cerrar los demás desplegables
        document.querySelectorAll(".filter-dropdown.active").forEach(item => {
            if (item !== dropdown) {
                item.classList.remove("active");
            }
        });

        // Abrir o cerrar el seleccionado
        dropdown.classList.toggle("active");

        return;
    }

    // Cerrar filtros al hacer clic fuera
    if (!e.target.closest(".filter-dropdown")) {
        document.querySelectorAll(".filter-dropdown.active").forEach(item => {
            item.classList.remove("active");
        });
    }

});



/* ==========================================
   SLIDER AUTOMÁTICO DEL BANNER PRINCIPAL
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const slider = document.getElementById("heroSlider");

    if (!slider) return;

    const slides = slider.querySelectorAll(".hero-bg-slide");
    const dots = slider.querySelectorAll(".hero-dot");
    const next = slider.querySelector(".hero-next");
    const prev = slider.querySelector(".hero-prev");

    if (!slides.length) return;

    let current = 0;
    let autoplay;

    function showSlide(index) {

        current = (index + slides.length) % slides.length;

        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === current);
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === current);
        });
    }

    function nextSlide() {
        showSlide(current + 1);
    }

    function prevSlide() {
        showSlide(current - 1);
    }

    function startAutoplay() {
        stopAutoplay();
        autoplay = setInterval(nextSlide, 5000);
    }

    function stopAutoplay() {
        clearInterval(autoplay);
    }

    next?.addEventListener("click", () => {
        nextSlide();
        startAutoplay();
    });

    prev?.addEventListener("click", () => {
        prevSlide();
        startAutoplay();
    });

    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            showSlide(index);
            startAutoplay();
        });
    });

    slider.addEventListener("mouseenter", stopAutoplay);
    slider.addEventListener("mouseleave", startAutoplay);

    showSlide(0);
    startAutoplay();

});



/* ==========================================
   TECFRESH | LUXURY VIP INTERACTION
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const cards = document.querySelectorAll(
        ".premium-logo-card"
    );

    cards.forEach(card => {

        card.addEventListener("pointermove", (e) => {

            if (e.pointerType !== "mouse") return;

            const rect = card.getBoundingClientRect();

            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateY = ((x - centerX) / centerX) * 5;
            const rotateX = ((centerY - y) / centerY) * 5;

            card.style.setProperty(
                "--pointer-x", `${x}px`
            );

            card.style.setProperty(
                "--pointer-y", `${y}px`
            );

            card.style.setProperty(
                "--rotate-x", `${rotateX}deg`
            );

            card.style.setProperty(
                "--rotate-y", `${rotateY}deg`
            );

        });

        card.addEventListener("pointerleave", () => {

            card.style.setProperty("--rotate-x", "0deg");
            card.style.setProperty("--rotate-y", "0deg");

            card.style.setProperty("--pointer-x", "50%");
            card.style.setProperty("--pointer-y", "50%");

        });

    });

});


/* ==========================================
   MENÚ LATERAL RESPONSIVE TECFRESH
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const openBtn = document.getElementById("mobileMenuToggle");
    const closeBtn = document.getElementById("mobileMenuClose");
    const panel = document.getElementById("mobileMenuPanel");
    const overlay = document.getElementById("mobileMenuOverlay");

    if (!openBtn || !closeBtn || !panel || !overlay) return;

    function abrirMenu() {
        panel.classList.add("active");
        overlay.classList.add("active");
        document.body.classList.add("mobile-menu-open");
        openBtn.setAttribute("aria-expanded", "true");
    }

    function cerrarMenu() {
        panel.classList.remove("active");
        overlay.classList.remove("active");
        document.body.classList.remove("mobile-menu-open");
        openBtn.setAttribute("aria-expanded", "false");
    }

    openBtn.addEventListener("click", abrirMenu);
    closeBtn.addEventListener("click", cerrarMenu);
    overlay.addEventListener("click", cerrarMenu);

    document.addEventListener("keydown", e => {
        if (e.key === "Escape") cerrarMenu();
    });

});
/* =========================================
   TECFRESHNEWS
   Noticias, filtros y archivo de ediciones
========================================= */

/*
  IMPORTANTE:
  Las noticias siguientes son ejemplos de diseño.
  Sustitúyelas por noticias reales y verificadas
  antes de publicar la página.
*/

const newsItems = [

  {
    id: 1,
    featured: true,
    category: "Agroexportación",
    date: "2026-10-23",

    title:
      "ADEX pide que prevención de anomalías climáticas sea una política de Estado",

    summary:
      "El presidente de la Asociación de Exportadores (ADEX), César Tello Ramírez, señaló que la prevención frente a eventos climáticos como El Niño, friajes y sequías, debe convertirse en una política de Estado permanente y no activarse solo cuando estos ocurren y amenazan con afectar a la población, la competitividad del aparato productivo, la generación de empleo y el desarrollo de las regiones.",

    image: "img/portada93.png",

    minutes: 4,

    body: [
      "Texto de demostración: reemplaza este párrafo por el contenido de una noticia verificada y redactada por TecfreshNews.",

      "Explica el contexto, los datos relevantes, el impacto para productores y exportadores y las oportunidades o riesgos para la cadena agroindustrial.",

      "Verifica cifras, fechas y declaraciones, y atribuye la información a su fuente original."
    ],

    sourceName: "Agregar fuente de la noticia",
    sourceUrl: ""
  },

  {
    id: 2,
    category: "Clima",
    date: "2026-10-22",

    title:
      "El monitoreo climático gana importancia en la planificación agrícola",

    summary:
      "Las herramientas de medición y el seguimiento de variables ambientales ayudan a anticipar decisiones en campo.",

    image: "img/miniportada2.png",

    minutes: 3,

    body: [
      "Texto de demostración. Incorpora una noticia actual, datos contrastados y recomendaciones respaldadas por fuentes fiables.",

      "Explica qué variables observar, qué zonas o cultivos podrían verse afectados y dónde consultar reportes oficiales."
    ],

    sourceName: "Agregar fuente de la noticia",
    sourceUrl: ""
  },

  {
    id: 3,
    category: "Agrotecnología",
    date: "2026-10-21",

    title:
      "Agricultura de precisión: medir para mejorar la productividad",

    summary:
      "Sensores, estaciones y equipos de medición permiten convertir datos de campo en decisiones más informadas.",

    image: "img/monitoreo del cultivo.jpg",

    minutes: 3,

    body: [
      "Texto de demostración: presenta una innovación, estudio o aplicación concreta y explica su relevancia para la agroindustria.",

      "Evita afirmaciones o cifras de rendimiento si no existe una fuente que las respalde."
    ],

    sourceName: "Agregar fuente de la noticia",
    sourceUrl: ""
  },

  {
    id: 4,
    category: "Agua y riego",
    date: "2026-10-20",

    title:
      "Gestión eficiente del agua: datos para tomar mejores decisiones de riego",

    summary:
      "La medición de humedad y el control del agua disponible son herramientas relevantes para gestionar los cultivos.",

    image: "img/agua.jpg",

    minutes: 4,

    body: [
      "Texto de demostración. Completa con información verificada sobre manejo hídrico, tecnologías de riego o recomendaciones de una fuente técnica.",

      "Incluye las condiciones en las que aplica la información."
    ],

    sourceName: "Agregar fuente de la noticia",
    sourceUrl: ""
  },

  {
    id: 5,
    category: "Mercados",
    date: "2026-10-18",

    title:
      "Mercados internacionales: qué indicadores conviene seguir en el agro",

    summary:
      "Precios, demanda, requisitos de calidad y logística influyen en la competitividad de los productos agrícolas.",

    image: "img/alimentos.png",

    minutes: 3,

    body: [
      "Texto de demostración. Añade indicadores recientes y cita organismos, gremios o entidades que publiquen la información.",

      "Separa los datos de la fuente de cualquier análisis u opinión editorial."
    ],

    sourceName: "Agregar fuente de la noticia",
    sourceUrl: ""
  },

  {
    id: 6,
    category: "Agroexportación",
    date: "2026-10-16",

    title:
      "Calidad y trazabilidad: claves para fortalecer la cadena agroexportadora",

    summary:
      "La documentación, el control de procesos y la medición contribuyen a sostener estándares en la cadena.",

    image: "img/plant a.jpg",

    minutes: 4,

    body: [
      "Texto de demostración. Desarrolla aquí la noticia real, con cifras y referencias comprobables.",

      "Puedes incorporar implicancias para productores, plantas de proceso, laboratorios y exportadores."
    ],

    sourceName: "Agregar fuente de la noticia",
    sourceUrl: ""
  }

];


/* =========================================
   ARCHIVO DE EDICIONES
========================================= */

/*
  Agrega aquí los enlaces reales de tus boletines
  PDF o páginas archivadas.

  Ejemplo:
  {
    number: 90,
    date: "2026-10-15",
    title: "Edición N.º 90",
    url: "documentos/tecfreshnews-90.pdf"
  }
*/

const editions = [

  {
    number: 93,
    date: "2026-10-15",
    title: "Edición N.º 93",
    url: ""
  },

  {
    number: 92,
    date: "2026-10-01",
    title: "Edición N.º 92",
    url: ""
  },

  {
    number: 91,
    date: "2026-09-15",
    title: "Edición N.º 91",
    url: ""
  },

  {
    number: 90,
    date: "2026-09-01",
    title: "Edición N.º 90",
    url: ""
  },

  {
    number: 89,
    date: "2026-08-15",
    title: "Edición N.º 89",
    url: ""
  }

];


/* =========================================
   VARIABLES Y FUNCIONES GENERALES
========================================= */

const state = {
  category: "Todas",
  query: "",
  visible: 6
};

const $ = id => document.getElementById(id);


/* Evita que los textos insertados en HTML
   interpreten etiquetas o código HTML. */

const esc = value =>
  String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));


/* Formato de fecha en español */

const fmt = date => {

  if (!date) {
    return "Fecha por confirmar";
  }

  return new Intl.DateTimeFormat("es-PE", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(new Date(date + "T12:00:00"));

};


/* Prepara las imágenes */

const bg = image => {

  return image
    ? `url("${encodeURI(image).replace(/#/g, "%23")}")`
    : "none";

};


/* =========================================
   NOTICIA DESTACADA
========================================= */

function renderFeatured() {

  const article =
    newsItems.find(item => item.featured) || newsItems[0];

  if (!article) return;

  $("featuredImage").style.backgroundImage =
    bg(article.image);

  $("featuredCategory").textContent =
    article.category;

  $("featuredDate").textContent =
    fmt(article.date);

  $("featuredTitle").textContent =
    article.title;

  $("featuredSummary").textContent =
    article.summary;

  $("featuredReading").textContent =
    `Lectura: ${article.minutes || 3} min`;

  $("featuredRead").onclick = () =>
    openArticle(article.id);

  $("editionDate").textContent =
    `Actualizado: ${fmt(article.date)}`;

}


/* =========================================
   FILTRAR Y BUSCAR NOTICIAS
========================================= */

function filteredNews() {

  const query =
    state.query.trim().toLocaleLowerCase("es");

  return newsItems

    // La noticia principal no se repite en el listado
    .filter(article => !article.featured)

    // Filtrar por categoría
    .filter(article =>
      state.category === "Todas" ||
      article.category === state.category
    )

    // Buscar por título, resumen o categoría
    .filter(article => {

      const text =
        `${article.title} ${article.summary} ${article.category}`
          .toLocaleLowerCase("es");

      return !query || text.includes(query);

    })

    // Ordenar de la fecha más reciente a la más antigua
    .sort((a, b) => b.date.localeCompare(a.date));

}


/* =========================================
   MOSTRAR TARJETAS DE NOTICIAS
========================================= */

function renderNews() {

  const articles = filteredNews();

  const visibleArticles =
    articles.slice(0, state.visible);

  $("newsGrid").innerHTML = visibleArticles.map(article => `

    <article class="tn-card">

      <div
        class="tn-card-img"
        role="img"
        aria-label="${esc(article.category)}"
        style="background-image:url('${article.image}');">
      </div>

      <div class="tn-card-copy">

        <span class="tn-category">
          ${esc(article.category)}
        </span>

        <time>
          ${esc(fmt(article.date))}
        </time>

        <h3>
          ${esc(article.title)}
        </h3>

        <p>
          ${esc(article.summary)}
        </p>

        <div class="tn-card-bottom">

          <span>
            ${Number(article.minutes) || 3} min de lectura
          </span>

          <button
            class="tn-read"
            data-read="${article.id}"
            type="button">
            Leer noticia →
          </button>

        </div>

      </div>

    </article>

  `).join("");


  // Mensaje cuando no hay resultados
  $("emptyState").hidden =
    articles.length > 0;


  // Mostrar el botón solo cuando haya más noticias
  $("moreNews").hidden =
    articles.length <= state.visible;


  // Activar los botones para abrir cada noticia
  document.querySelectorAll("[data-read]").forEach(button => {

    button.addEventListener("click", () => {

      openArticle(Number(button.dataset.read));

    });

  });

}


/* =========================================
   ABRIR NOTICIA COMPLETA
========================================= */

function openArticle(id) {

  const article =
    newsItems.find(item => item.id === id);

  if (!article) return;


  $("dialogImage").style.backgroundImage =
    bg(article.image);

  $("dialogCategory").textContent =
    article.category;

  $("dialogDate").textContent =
    fmt(article.date);

  $("dialogTitle").textContent =
    article.title;

  $("dialogSummary").textContent =
    article.summary;


  // Construir los párrafos de la noticia
  $("dialogBody").innerHTML =
    (article.body || [])
      .map(paragraph => `<p>${esc(paragraph)}</p>`)
      .join("");


  // Mostrar la fuente de la noticia
  if (article.sourceUrl && article.sourceName) {

    $("dialogSource").innerHTML = `
      Fuente:
      <a
        href="${esc(article.sourceUrl)}"
        target="_blank"
        rel="noopener noreferrer">
        ${esc(article.sourceName)}
      </a>
    `;

  } else {

    $("dialogSource").textContent =
      `Fuente: ${article.sourceName || "Pendiente de añadir"}`;

  }


  // Abrir la ventana de lectura
  const dialog = $("articleDialog");

  if (dialog.showModal) {

    dialog.showModal();

  } else {

    alert(
      "Actualiza el navegador para leer la noticia."
    );

  }

}


/* =========================================
   ARCHIVO DE EDICIONES ANTERIORES
========================================= */

function renderEditions() {

  const sortedEditions =
    [...editions].sort((a, b) => b.number - a.number);


  // Mostrar la edición más reciente en el banner
  $("editionCurrent").textContent =
    sortedEditions.length
      ? `Edición N.º ${sortedEditions[0].number}`
      : "Próxima edición";


  // Llenar el selector
  $("editionSelect").innerHTML = `

    <option value="">
      Elige una edición
    </option>

  ` + sortedEditions.map(edition => `

    <option value="${edition.number}">

      ${esc(
        edition.title || `Edición N.º ${edition.number}`
      )}

      ${edition.date ? " — " + esc(fmt(edition.date)) : ""}

    </option>

  `).join("");


  // Configurar el enlace de la edición seleccionada
  $("editionSelect").addEventListener("change", () => {

    const edition = sortedEditions.find(item =>
      String(item.number) === $("editionSelect").value
    );

    const link = $("editionOpen");


    if (edition && edition.url) {

      link.href = edition.url;

      link.classList.remove("disabled");

      link.setAttribute("aria-disabled", "false");

      link.target = "_blank";

      link.rel = "noopener noreferrer";

    } else {

      link.href = "#";

      link.classList.add("disabled");

      link.setAttribute("aria-disabled", "true");

      link.removeAttribute("target");

      link.removeAttribute("rel");

    }

  });

}


/* =========================================
   FILTROS POR CATEGORÍA
========================================= */

function setupFilters() {

  $("filters")
    .querySelectorAll("[data-cat]")
    .forEach(button => {

      button.addEventListener("click", () => {

        state.category = button.dataset.cat;

        state.visible = 6;


        // Marcar el filtro seleccionado
        $("filters")
          .querySelectorAll("button")
          .forEach(item => {

            item.classList.toggle(
              "active",
              item === button
            );

          });


        renderNews();

      });

    });


  // Buscador
  $("searchNews").addEventListener("input", event => {

    state.query = event.target.value;

    state.visible = 6;

    renderNews();

  });


  // Cargar más noticias
  $("moreNews").addEventListener("click", () => {

    state.visible += 6;

    renderNews();

  });

}


/* =========================================
   CERRAR VENTANA DE NOTICIA
========================================= */

function setupDialog() {

  const dialog = $("articleDialog");


  // Botón X
  $("closeDialog").addEventListener("click", () => {

    dialog.close();

  });


  // Clic fuera de la ventana
  dialog.addEventListener("click", event => {

    if (event.target === dialog) {

      dialog.close();

    }

  });

}


/* =========================================
   INICIAR LA PÁGINA
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // Año automático del pie de página
  $("year").textContent =
    new Date().getFullYear();


  // Cargar secciones
  renderFeatured();

  renderNews();

  renderEditions();


  // Activar filtros y lectura
  setupFilters();

  setupDialog();

});
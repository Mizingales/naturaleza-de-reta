const environmentGrid = document.querySelector(".environments .environment-grid");
const speciesGrid = document.querySelector(".species-grid");
const { environments, pickRandom, createEnvironmentCard } = window.naturalezaDeReta;

if (!environmentGrid || !speciesGrid) {
  throw new Error("No se encontraron las grillas de Inicio.");
}

// Selección aleatoria de 6 fichas (mezclando fauna y flora); en móvil CSS muestra las 3 primeras
const HOME_SPECIES_COUNT = 6;

const species = [
  {
    name: "Carpincho",
    slug: "carpincho",
    category: "fauna",
    image: "img/carpincho.png",
    alt: "Carpincho en un entorno natural de ribera",
    description: "El roedor viviente más grande del mundo; pasa gran parte del día descansando o alimentándose cerca de lagunas y cursos de agua."
  },
  {
    name: "Colibrí",
    slug: "colibri",
    category: "fauna",
    image: "img/colibri.png",
    alt: "Colibrí en vuelo alimentándose de una flor",
    description: "Ave muy pequeña que se sostiene en el aire mediante un aleteo rápido y se alimenta principalmente del néctar de las flores."
  },
  {
    name: "Flamenco",
    slug: "flamenco",
    category: "fauna",
    image: "img/flamenco.png",
    alt: "Flamenco en aguas poco profundas con las alas extendidas",
    description: "Ave acuática de patas y cuello largos que filtra el agua y el barro con su pico curvo para obtener pequeños invertebrados."
  },
  {
    name: "Garza",
    slug: "garza",
    category: "fauna",
    image: "img/garza.png",
    alt: "Garza blanca en un ambiente acuático calmo",
    description: "Ave zancuda asociada a ambientes acuáticos y orillas, donde permanece inmóvil antes de capturar peces e invertebrados."
  },
  {
    name: "Lechuza",
    slug: "lechuza",
    category: "fauna",
    image: "img/lechuza.png",
    alt: "Lechuza entre pastos naturales",
    description: "Ave rapaz que vigila desde posaderos o suelo abierto y contribuye al control natural de poblaciones de pequeños roedores e insectos."
  },
  {
    name: "Tucu-tucu",
    slug: "tucu-tucu",
    category: "fauna",
    image: "img/tucu-tucu.png",
    alt: "Tucu-tucu asomándose sobre un montículo de arena y vegetación",
    description: "Pequeño roedor adaptado a los suelos arenosos de la costa, cuyas galerías ayudan a airear y dinamizar el terreno dunar."
  },
  {
    name: "Cortaderas",
    slug: "cortaderas",
    category: "flora",
    image: "img/cortadera.png",
    alt: "Mata de cortadera con inflorescencias plumosas",
    description: "Gramínea de porte destacado con hojas de borde aserrado e inflorescencias plumosas que brinda reparo y refugio a la fauna."
  },
  {
    name: "Don Diego de la noche",
    slug: "don-diego-de-la-noche",
    category: "flora",
    image: "img/don-diego-de-la-noche.png",
    alt: "Flor amarilla de Don Diego de la noche en un entorno natural",
    description: "Planta herbácea de flores vistosas que se abren al atardecer y atraen insectos polinizadores crepusculares y nocturnos."
  },
  {
    name: "Glandularia tenera",
    slug: "glandularia-tenera",
    category: "flora",
    image: "img/glandularia-tenera.png",
    alt: "Flor violeta de Glandularia tenera en detalle",
    description: "Especie nativa de flores pequeñas y coloridas que forma manchones bajos sobre el pastizal y atrae mariposas y abejas."
  },
  {
    name: "Margarita de campo",
    slug: "margarita-de-campo",
    category: "flora",
    image: "img/margarita-de-campo.png",
    alt: "Flores amarillas de margarita de campo en un entorno abierto",
    description: "Planta herbácea de capítulos florales llamativos que aporta color al paisaje de llanura y recurso floral para insectos."
  },
  {
    name: "Redondita de agua",
    slug: "redondita-de-agua",
    category: "flora",
    image: "img/Redondita-de-agua.png",
    alt: "Hojas redondeadas de redondita de agua sobre suelo húmedo",
    description: "Planta de hojas redondeadas vinculada a márgenes de lagunas y arroyos, donde ayuda a proteger y conservar la humedad del suelo."
  },
  {
    name: "Uña de gato",
    slug: "una-de-gato",
    category: "flora",
    image: "img/una-de-gato.png",
    alt: "Flores rosadas de uña de gato en un ambiente arenoso",
    description: "Especie costera adaptada al viento salino y la exposición solar que contribuye a fijar la arena y embellece las dunas."
  }
];

const createSpeciesCard = (item, template) => {
  const card = template.cloneNode(true);
  const link = card.querySelector(".card__link");
  link.href = `biodiversidad-${item.category}.html?especie=${encodeURIComponent(item.slug)}`;
  card.dataset.searchTerms = item.slug;

  const currentImage = card.querySelector(".card__image");
  if (item.image) {
    currentImage.src = item.image;
    currentImage.alt = item.alt;
  } else {
    const placeholder = document.createElement("div");
    placeholder.className = "card__image card__image--placeholder";
    placeholder.setAttribute("aria-hidden", "true");
    currentImage.replaceWith(placeholder);
  }

  card.querySelector(".card__title").textContent = item.name;
  card.querySelector(".card__description").textContent = item.description;
  return card;
};

const environmentTemplate = environmentGrid.querySelector(".card--environment");
const speciesTemplate = speciesGrid.querySelector(".card--species");

if (!environmentTemplate || !speciesTemplate) {
  throw new Error("No se encontraron tarjetas estáticas para usar como plantilla.");
}

environmentGrid.replaceChildren(
  ...pickRandom(environments, 3).map((environment) => createEnvironmentCard(environment, environmentTemplate))
);
speciesGrid.replaceChildren(
  ...pickRandom(species, HOME_SPECIES_COUNT).map((item) => createSpeciesCard(item, speciesTemplate))
);
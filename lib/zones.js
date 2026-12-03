// ============================================================
//  CATÁLOGO DE ZONAS
//
//  Entidad ligera de referencia (no de listado): cada zona tiene su
//  propia descripción editorial e imagen, para alimentar en el
//  futuro /zonas/[slug]. Las propiedades y desarrollos apuntan aquí
//  vía su campo `zoneSlug`, en vez de repetir esta descripción en
//  cada uno.
// ============================================================

export const zones = [
  {
    slug: "bacalar",
    name: "Bacalar",
    city: "Bacalar",
    region: { es: "Bacalar · Quintana Roo", en: "Bacalar · Quintana Roo" },
    description: {
      es: "Bacalar es un Pueblo Mágico al sur de Quintana Roo, a orillas de la Laguna de Bacalar, conocida como la laguna de los siete colores.",
      en: "Bacalar is a Pueblo Mágico in southern Quintana Roo, on the shores of Bacalar Lagoon, known as the lagoon of seven colors.",
    },
    heroImage: "/propiedades/terreno-bacalar/frente-laguna-01.webp",
  },
  {
    slug: "doctores",
    name: "Doctores",
    city: "Cancún",
    region: { es: "Col. Doctores · Cancún", en: "Col. Doctores · Cancún" },
    description: {
      es: "La Col. Doctores es una zona céntrica de Cancún con oficinas, consultorios y comercios, bien conectada con las principales avenidas.",
      en: "Col. Doctores is a central area of Cancún with offices, medical practices and shops, well connected to the main avenues.",
    },
    heroImage: "/propiedades/oficina-bodega-doctores/planta-abierta-01.webp",
  },
  {
    slug: "centro",
    name: "Centro",
    city: "Cancún",
    region: { es: "Centro · Cancún", en: "Downtown · Cancún" },
    description: {
      es: "El centro de Cancún concentra oficinas, comercios y servicios, con edificios residenciales sobre avenidas como Nader, Tulum y Cobá.",
      en: "Downtown Cancún concentrates offices, shops and services, with residential buildings on avenues such as Nader, Tulum and Cobá.",
    },
    heroImage: "/propiedades/estudio-leu-nader/roof-terraza-01.webp",
  },
  {
    slug: "via-cumbres",
    name: "Vía Cumbres",
    city: "Cancún",
    region: { es: "Vía Cumbres · Cancún", en: "Vía Cumbres · Cancún" },
    description: {
      es: "Vía Cumbres es una zona residencial de Cancún con fraccionamientos privados como Santamarina, rodeados de áreas verdes y lagos.",
      en: "Vía Cumbres is a residential area of Cancún with gated communities such as Santamarina, surrounded by green areas and lakes.",
    },
    heroImage: "/propiedades/casa-via-cumbres-santamarina/entorno-01.webp",
  },
  {
    slug: "areka-towers",
    name: "Areka Towers",
    city: "Cancún",
    region: { es: "Areka Towers · Cancún", en: "Areka Towers · Cancún" },
    description: {
      es: "Areka Towers es un desarrollo de torres de departamentos en Cancún, con alberca, palapa con asador, roof top, gimnasio y jardines.",
      en: "Areka Towers is an apartment tower development in Cancún, with a pool, palapa with grill, rooftop, gym and gardens.",
    },
    heroImage: "/propiedades/departamento-areka-piso-9/terraza-01.webp",
  },
  {
    slug: "poligono-sur",
    name: "Polígono Sur",
    city: "Cancún",
    region: { es: "Polígono Sur · Cancún", en: "Polígono Sur · Cancún" },
    description: {
      es: "El Polígono Sur es una zona residencial en crecimiento al sur de Cancún, con fraccionamientos y residenciales de departamentos con amenidades.",
      en: "Polígono Sur is a growing residential area in southern Cancún, with gated communities and apartment complexes with amenities.",
    },
    heroImage: "/propiedades/departamento-lirios/sala-01.webp",
  },
  {
    slug: "supermanzana-13",
    name: "Supermanzana 13",
    city: "Cancún",
    region: { es: "Supermanzana 13 · Cancún", en: "Supermanzana 13 · Cancún" },
    description: {
      es: "La Supermanzana 13 es una zona residencial de Cancún, sobre Av. Nizuc, con edificios de departamentos y amenidades.",
      en: "Supermanzana 13 is a residential area of Cancún, on Av. Nizuc, with apartment buildings and amenities.",
    },
    heroImage: "/propiedades/departamento-residencial-cobalto/edificio-01.webp",
  },
  {
    slug: "supermanzana-19",
    name: "Supermanzana 19",
    city: "Cancún",
    region: { es: "Supermanzana 19 · Cancún", en: "Supermanzana 19 · Cancún" },
    description: {
      es: "La Supermanzana 19 es una zona residencial de Cancún, cerca de las avenidas Contoy y Xpuhil.",
      en: "Supermanzana 19 is a residential area of Cancún, near Avenida Contoy and Avenida Xpuhil.",
    },
    heroImage: "/propiedades/terreno-cerrada-bacalar-cancun/terreno-01.webp",
  },
  {
    slug: "lagos-del-sol",
    name: "Lagos del Sol",
    city: "Cancún",
    region: { es: "Lagos del Sol · Cancún", en: "Lagos del Sol · Cancún" },
    description: {
      es: "Lagos del Sol es un fraccionamiento residencial de Cancún, con alberca, casa club, jardín y seguridad 24 horas.",
      en: "Lagos del Sol is a residential community in Cancún, with a pool, clubhouse, garden and 24-hour security.",
    },
    heroImage: "/propiedades/casa-lagos-del-sol/portada-01.webp",
  },
  {
    slug: "huayacan",
    name: "Huayacán",
    city: "Cancún",
    region: { es: "Av. Huayacán · Cancún", en: "Av. Huayacán · Cancún" },
    description: {
      es: "Av. Huayacán es una zona residencial de Cancún con fraccionamientos privados y servicios cercanos: escuelas, supermercados, restaurantes y plazas.",
      en: "Av. Huayacán is a residential area of Cancún with gated communities and nearby services: schools, supermarkets, restaurants and shopping centers.",
    },
    heroImage: "/propiedades/casa-sayab/fachada-01.webp",
  },
  {
    slug: "prolongacion-la-luna",
    name: "Prolongación La Luna",
    city: "Cancún",
    region: { es: "Prolongación La Luna · Cancún", en: "Prolongación La Luna · Cancún" },
    description: {
      es: "Prolongación La Luna es una zona en crecimiento de Cancún, con desarrollos de departamentos de nueva generación y buena conectividad.",
      en: "Prolongación La Luna is a fast-growing area of Cancún, with new-generation apartment developments and good connectivity.",
    },
    heroImage: "https://koatowers.com/wp-content/uploads/2024/06/Copia-de-ROOFTOP_02-1-scaled.jpg",
  },
  {
    slug: "playa-del-carmen",
    name: "Playa del Carmen",
    city: "Playa del Carmen",
    region: { es: "Playa del Carmen · Riviera Maya", en: "Playa del Carmen · Riviera Maya" },
    description: {
      es: "Playa del Carmen es el corazón de la Riviera Maya: playas de arena blanca, la Quinta Avenida y uno de los mercados de renta vacacional más dinámicos del Caribe Mexicano.",
      en: "Playa del Carmen is the heart of the Riviera Maya: white-sand beaches, Quinta Avenida and one of the most dynamic vacation-rental markets in the Mexican Caribbean.",
    },
    heroImage: "/propiedades/departamento-anah-playa/alberca-01.webp",
  },
  {
    slug: "cumbres",
    name: "Cumbres",
    city: "Cancún",
    region: { es: "Fraccionamiento Cumbres · Cancún", en: "Fraccionamiento Cumbres · Cancún" },
    description: {
      es: "Cumbres es un fraccionamiento residencial de Cancún, con condominios amenidades como alberca, gimnasio, spa y cancha de pádel.",
      en: "Cumbres is a residential subdivision in Cancún, with condominiums featuring amenities such as a pool, gym, spa and padel court.",
    },
    heroImage: "/propiedades/departamento-taina/aerea-01.webp",
  },
  {
    slug: "zona-hotelera",
    name: "Zona Hotelera",
    city: "Cancún",
    region: { es: "Zona Hotelera · Cancún", en: "Hotel Zone · Cancún" },
    description: {
      es: "La Zona Hotelera de Cancún es la franja frente al mar Caribe, con playas de arena blanca, hoteles de lujo y los desarrollos residenciales de mayor exclusividad de la ciudad.",
      en: "Cancún's Hotel Zone is the strip along the Caribbean Sea, with white-sand beaches, luxury hotels and the city's most exclusive residential developments.",
    },
    heroImage: "/propiedades/departamento-punta-cancun/vista-alberca-01.webp",
  },
  {
    slug: "puerto-morelos",
    name: "Puerto Morelos",
    city: "Puerto Morelos",
    region: { es: "Puerto Morelos · Riviera Maya", en: "Puerto Morelos · Riviera Maya" },
    description: {
      es: "Puerto Morelos es uno de los destinos con mayor plusvalía del Caribe Mexicano: un pueblo de pescadores frente al segundo arrecife más grande del mundo, a 25 minutos del aeropuerto de Cancún y con acceso directo al Tren Maya.",
      en: "Puerto Morelos is one of the highest-appreciation destinations in the Mexican Caribbean: a fishing village facing the second-largest reef in the world, 25 minutes from Cancún airport and with direct access to the Maya Train.",
    },
    heroImage: "/articulos/C.jpg",
  },
  {
    slug: "puerto-cancun",
    name: "Puerto Cancún",
    city: "Cancún",
    region: { es: "Puerto Cancún · Cancún", en: "Puerto Cancún · Cancún" },
    description: {
      es: "Puerto Cancún es la zona residencial de mayor plusvalía de Cancún: una marina privada con campo de golf, plaza comercial y acceso directo al mar, a minutos del aeropuerto internacional y del centro de la ciudad.",
      en: "Puerto Cancún is Cancún's highest-appreciation residential area: a private marina with a golf course, a shopping plaza and direct sea access, minutes from the international airport and city center.",
    },
    heroImage: "/articulos/A.jpg",
  },
  {
    slug: "residencial-campestre",
    name: "Residencial Campestre",
    city: "Cancún",
    region: { es: "Residencial Campestre · Cancún", en: "Residencial Campestre · Cancún" },
    description: {
      es: "Residencial Campestre es una colonia residencial de Cancún.",
      en: "Residencial Campestre is a residential neighborhood in Cancún.",
    },
    heroImage: "/propiedades/casa-residencial-campestre/exterior-01.webp",
  },
  {
    slug: "selva-escondida",
    name: "Selva Escondida",
    city: "Puerto Morelos",
    region: { es: "Selva Escondida · Puerto Morelos", en: "Selva Escondida · Puerto Morelos" },
    description: {
      es: "Selva Escondida es un desarrollo residencial de Puerto Morelos rodeado de selva.",
      en: "Selva Escondida is a residential development in Puerto Morelos surrounded by jungle.",
    },
    heroImage: "/propiedades/departamento-selva-escondida/jardines-01.webp",
  },
  {
    slug: "selvamar",
    name: "Selvamar",
    city: "Playa del Carmen",
    region: { es: "Selvamar · Playa del Carmen", en: "Selvamar · Playa del Carmen" },
    description: {
      es: "Selvamar es un desarrollo residencial de Playa del Carmen rodeado de selva.",
      en: "Selvamar is a residential development in Playa del Carmen surrounded by jungle.",
    },
    heroImage: "/propiedades/departamento-parque-real/fachada-01.webp",
  },
  {
    slug: "arbolada",
    name: "Arbolada",
    city: "Cancún",
    region: { es: "Arbolada · Cancún", en: "Arbolada · Cancún" },
    description: {
      es: "Arbolada es un desarrollo residencial de Cancún.",
      en: "Arbolada is a residential development in Cancún.",
    },
    heroImage: "/propiedades/casa-ciruelo/fachada-01.webp",
  },
  {
    slug: "valle-real",
    name: "Valle Real",
    city: "Cancún",
    region: { es: "Valle Real · Cancún", en: "Valle Real · Cancún" },
    description: {
      es: "Valle Real es un desarrollo residencial de Cancún.",
      en: "Valle Real is a residential development in Cancún.",
    },
    heroImage: "/propiedades/casa-valle-real/fachada-01.webp",
  },
  {
    slug: "venado",
    name: "Venado",
    city: "Cancún",
    region: { es: "Venado · Cancún", en: "Venado · Cancún" },
    description: {
      es: "Venado es una colonia de Cancún con uso mixto residencial y comercial.",
      en: "Venado is a neighborhood in Cancún with mixed residential and commercial use.",
    },
    heroImage: "/propiedades/edificio-venado/fachada-01.webp",
  },
  {
    slug: "bonampak",
    name: "Bonampak",
    city: "Cancún",
    region: { es: "Bonampak · Cancún", en: "Bonampak · Cancún" },
    description: {
      es: "Bonampak es una zona céntrica de Cancún, sobre la avenida del mismo nombre, con condominios residenciales y buena conectividad.",
      en: "Bonampak is a central Cancún area, along the avenue of the same name, with residential condominiums and good connectivity.",
    },
    heroImage: "/propiedades/departamento-bonampak-2/alberca-01.webp",
  },
  {
    slug: "palmaris",
    name: "Palmaris",
    city: "Cancún",
    region: { es: "Palmaris · Cancún", en: "Palmaris · Cancún" },
    description: {
      es: "Residencial Palmaris es un desarrollo de casas en Cancún, con Palmarium, jardines y seguridad 24 horas.",
      en: "Residencial Palmaris is a house development in Cancún, with a Palmarium, gardens and 24-hour security.",
    },
    heroImage: "/propiedades/casa-palmaris/fachada-01.webp",
  },
  {
    slug: "isla-dorada",
    name: "Isla Dorada",
    city: "Cancún",
    region: { es: "Isla Dorada · Cancún", en: "Isla Dorada · Cancún" },
    description: {
      es: "Isla Dorada es un residencial de casas frente a canal en Cancún, con acceso directo por muelle privado, casa club, gimnasio, spa y cancha de tenis.",
      en: "Isla Dorada is a canal-front house community in Cancún, with direct private dock access, a clubhouse, gym, spa and tennis court.",
    },
    heroImage: "/propiedades/casa-isla-risuena-ii/fachada-01.webp",
  },
  {
    slug: "aqua",
    name: "Aqua",
    city: "Cancún",
    region: { es: "Aqua Residencial · Cancún", en: "Aqua Residencial · Cancún" },
    description: {
      es: "Aqua Residencial es un desarrollo de casas en Cancún, con casa club, parque infantil y seguridad 24 horas.",
      en: "Aqua Residencial is a house development in Cancún, with a clubhouse, a playground and 24-hour security.",
    },
    heroImage: "/propiedades/casa-fuentes-aqua/fachada-01.webp",
  },
  {
    slug: "rio",
    name: "Río",
    city: "Cancún",
    region: { es: "Río · Cancún", en: "Río · Cancún" },
    description: {
      es: "Residencial Río es un desarrollo de casas en Cancún, con alberca, jardín, casa club y seguridad 24 horas.",
      en: "Residencial Río is a house development in Cancún, with a pool, garden, clubhouse and 24-hour security.",
    },
    heroImage: "/propiedades/casa-rio-residencial/alberca-01.webp",
  },
];

export function getZone(slug) {
  return zones.find((z) => z.slug === slug);
}

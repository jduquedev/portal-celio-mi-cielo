const uploads = "https://celiomicieloreposteria.com/wp-content/uploads";

/** Cambia a false al terminar la temporada para quitar lo navideño. */
export const christmasSeason = true;

/**
 * Descuento en todo el catálogo de Navidad, en porcentaje. Los precios de los
 * productos son los normales, sin descuento. Con 0 se quita la promoción de toda la
 * página. No tiene fecha de fin: hay que cambiarlo y publicar.
 */
export const christmasDiscount: number = 0;

/**
 * Logo horizontal en los colores del manual de marca (pág. 11): blanco sobre lila o
 * colores oscuros, lila sobre blanco y verde oscuro sobre fondos claros como el crema.
 */
export const logos = {
  blanco: "/logo-blanco.png",
  lila: "/logo-lila.png",
  verde: "/logo-verde.png",
};

/**
 * Sello circular con la flor (manual de marca, pág. 7), en blanco. Se sacó del PDF
 * del manual; va en el pie de página, sobre el verde oscuro.
 */
export const sealLogo = { src: "/logo-sello-blanco.png", width: 480, height: 530 };

export type SocialLink = {
  id: "instagram" | "tiktok" | "facebook";
  name: string;
  /** Usuario o página, tal como aparece en el enlace. */
  handle: string;
  /** Texto de la acción en la tarjeta de la sección de redes. */
  cta: string;
  href: string;
};

/** Redes sociales: se muestran en la sección "Síguenos en redes" y en el pie de página. */
export const socialLinks: SocialLink[] = [
  {
    id: "instagram",
    name: "Instagram",
    handle: "@celiomicieloreposteria",
    cta: "Ver Instagram",
    href: "https://www.instagram.com/celiomicieloreposteria/",
  },
  {
    id: "tiktok",
    name: "TikTok",
    handle: "@celiomicielo",
    cta: "Ver TikTok",
    href: "https://www.tiktok.com/@celiomicielo",
  },
  {
    id: "facebook",
    name: "Facebook",
    handle: "celiomicieloreposteria",
    cta: "Ver Facebook",
    href: "https://www.facebook.com/celiomicieloreposteria/",
  },
];

export type Sede = {
  name: string;
  place: string;
  local: string;
  whatsapp: string;
  maps: string;
  menu: string;
  /** Enlace a la tienda de esta sede en Rappi. Vacío = no se muestra. */
  rappi: string;
  /** Si desde esta sede salen domicilios. Si no, solo se puede recoger ahí. */
  delivers: boolean;
  /** Horario de atención en formato 24 h ("HH:MM"). */
  opens: string;
  closes: string;
  /** Hora máxima recomendada para llegar a un Cake Party. */
  cakePartyLastArrival: string;
  /**
   * Foto vertical del local (en /public/sedes). Se muestra en 3:4; `focus` es la altura
   * del recorte (0% = arriba, 100% = abajo). Sin foto, la tarjeta se muestra solo con texto.
   */
  photo?: { src: string; alt: string; focus: string };
};

/** "18:30" → minutos desde la medianoche. */
function toMinutes(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

/** "18:30" → "6:30 p. m."; "12:00" → "12:00 m.". */
export function formatTime(time: string) {
  const total = toMinutes(time);
  const hours = Math.floor(total / 60);
  const minutes = String(total % 60).padStart(2, "0");
  if (hours === 12 && minutes === "00") return "12:00 m.";
  const suffix = hours < 12 ? "a. m." : "p. m.";
  const hour12 = hours % 12 === 0 ? 12 : hours % 12;
  return `${hour12}:${minutes} ${suffix}`;
}

/** "20:00" → "8 p. m." (sin minutos cuando son en punto). */
export function formatHour(time: string) {
  return formatTime(time).replace(":00", "");
}

/** Horas de llegada para un Cake Party, cada 30 minutos desde que abre. */
export function cakePartyTimes(sede: Sede) {
  const times: string[] = [];
  for (let m = toMinutes(sede.opens); m <= toMinutes(sede.cakePartyLastArrival); m += 30) {
    times.push(`${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`);
  }
  return times;
}

export const sedes: Sede[] = [
  {
    name: "Ciudad Jardín",
    place: "La Leyenda Mall",
    local: "Local 37",
    whatsapp: "573127185385",
    maps: "https://www.google.com/maps/search/?api=1&query=La+Leyenda+Mall+Cali",
    menu: `${uploads}/2024/10/MENU-CIUDAD-JARDIN-comprimido.pdf`,
    rappi: "https://www.rappi.com.co/restaurantes/900425804-celio-mi-cielo-reposteria",
    delivers: false,
    opens: "12:00",
    closes: "20:00",
    cakePartyLastArrival: "18:30",
    photo: {
      src: "/sedes/la-leyenda-fachada.webp",
      alt: "Fachada de Celio mi Cielo en La Leyenda Mall, con el letrero lila y mesas afuera",
      focus: "0%",
    },
  },
  {
    name: "Aquarela",
    place: "Centro comercial Aquarela",
    local: "Local 218 · Plazoleta de comidas",
    whatsapp: "573108565822",
    maps: "https://maps.app.goo.gl/iPg41T4MiFUTNf2z9",
    menu: `${uploads}/2024/10/MENU-AQUARELA.pdf`,
    rappi: "https://www.rappi.com.co/restaurantes/900409236-celio-mi-cielo-reposteria",
    delivers: true,
    opens: "11:30",
    closes: "19:00",
    cakePartyLastArrival: "17:30",
    photo: {
      src: "/sedes/aquarela-local.webp",
      alt: "Mostrador de Celio mi Cielo en el centro comercial Aquarela, con el letrero lila de la marca",
      focus: "0%",
    },
  },
];

/**
 * Zonas de domicilio en Cali. Sin tarifas: no hay domiciliario fijo, así que la sede
 * confirma el valor de cada domicilio por WhatsApp.
 */
export type DeliveryZone = { id: string; name: string };

export const deliveryZones: DeliveryZone[] = [
  { id: "sur", name: "Cali Sur" },
  { id: "pance-oeste-centro", name: "Pance, Oeste o Centro" },
  { id: "norte", name: "Cali Norte" },
];

const defaultWhatsapp = "573108565822";

export function whatsappLink(message: string, number = defaultWhatsapp) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

// ---------------------------------------------------------------------------
// Catálogo. Precios tomados de la tienda actual (WooCommerce), en pesos.
// ---------------------------------------------------------------------------

export type Size = { label: string; detail?: string; price: number };

export type Category = "tortas" | "postres" | "galletas" | "navidad";

export type CatalogProduct = {
  id: string;
  name: string;
  image: string;
  /** Clase object-position para encuadrar fotos panorámicas en tarjetas y miniaturas. */
  imagePosition?: string;
  category: Category;
  note?: string;
  sizes: Size[];
  /**
   * Segunda foto (una porción, otra vista…): aparece al pasar el cursor sobre la
   * tarjeta. Sin ella, la foto solo hace un zoom suave.
   */
  hoverImage?: string;
  /** Si existe, el producto tiene su propia página en /productos/[id]. */
  details?: ProductDetails;
};

/** Foto de la galería de un producto; `label` es el texto de su miniatura. */
export type ProductPhoto = { src: string; alt: string; label: string };

export type ProductDetails = {
  /** Párrafo principal de la página. */
  intro: string;
  /** Puntos cortos: qué lleva, textura, para cuántos, etc. */
  highlights: string[];
  /** Pregunta del selector. Por defecto, "¿Qué tamaño quieres?". */
  question?: string;
  /** Fotos de la galería. Por defecto, la torta entera y su porción. */
  photos?: ProductPhoto[];
};

/** Porcentaje de descuento que tiene hoy un producto (0 si no tiene). */
export function discountPercent(product: CatalogProduct) {
  return christmasSeason && product.category === "navidad" ? christmasDiscount : 0;
}

/** Precio que paga el cliente, con el descuento ya aplicado. */
export function finalPrice(product: CatalogProduct, size: Size) {
  return Math.round((size.price * (100 - discountPercent(product))) / 100);
}

const porcion = (price: number): Size => ({ label: "Porción", price });
const pequena = (price: number): Size => ({ label: "Pequeña", detail: "2-4 porciones", price });
const mediana = (price: number): Size => ({ label: "Mediana", detail: "4-8 porciones", price });
const entera = (price: number): Size => ({ label: "Entera", price });
/** Tortas enteras: de 10 a 16 porciones. */
const tortaEntera = (price: number): Size => ({ label: "Entera", detail: "10-16 porciones", price });
const unit = (label: string, price: number): Size => ({ label, price });

export const products: CatalogProduct[] = [
  // Tortas
  {
    id: "birthday-cake",
    name: "Birthday Cake",
    image: `${uploads}/2023/09/birthday.jpg`,
    category: "tortas",
    sizes: [tortaEntera(81000)],
  },
  {
    id: "red-velvet",
    name: "Red Velvet",
    image: `${uploads}/2023/09/redvelvet.jpg`,
    hoverImage: "/productos/red-velvet-porcion.webp",
    category: "tortas",
    details: {
      intro:
        "Nuestra torta red velvet es la mezcla perfecta entre vainilla y cacao. Su color rojo la hace muy atractiva, pero es la combinación de la torta con el frosting de queso crema la que la hace perfecta.",
      highlights: [
        "Bizcocho red velvet con frosting de queso crema",
        "Horneada todos los días, sin conservantes",
        "Pequeña (2-4), mediana (4-8) o entera (10-16 porciones)",
      ],
    },
    sizes: [pequena(31000), mediana(51000), tortaEntera(80000)],
  },
  {
    id: "chocolate-con-arequipe",
    name: "Chocolate con arequipe",
    image: `${uploads}/2023/09/chocolate.jpg`,
    hoverImage: "/productos/chocolate-con-arequipe-porcion.webp",
    category: "tortas",
    details: {
      intro:
        "Suave, esponjosa y húmeda, así es nuestra torta de chocolate con el toque perfecto de arequipe, la preferida de muchos por su balance en azúcar. ¡Estamos seguros de que te encantará así no te guste el chocolate!",
      highlights: [
        "Bizcocho de chocolate con arequipe en el relleno y por encima",
        "Horneada todos los días, sin conservantes",
        "Pequeña (2-4), mediana (4-8) o entera (10-16 porciones)",
      ],
    },
    sizes: [pequena(26500), mediana(49000), tortaEntera(85000)],
  },
  {
    id: "platano-maduro",
    name: "Plátano maduro, bocadillo y queso cuajada",
    image: `${uploads}/2023/09/maduro-y-queso.jpg`,
    hoverImage: "/productos/platano-maduro-porcion.webp",
    category: "tortas",
    details: {
      intro:
        "La preferida de muchos, torta de plátano maduro, bocadillo y queso cuajada te va a sorprender con su explosión de sabores y sus pequeños bocados de bocadillo y queso cuajada. Una torta que te hará sentir como en casa.",
      highlights: [
        "Plátano maduro, bocadillo y queso cuajada",
        "Horneada todos los días, sin conservantes",
        "Pequeña (2-4), mediana (4-8) o entera (10-16 porciones)",
      ],
    },
    sizes: [pequena(28000), mediana(58000), tortaEntera(88000)],
  },
  {
    id: "tres-leches",
    name: "Tres leches",
    image: `${uploads}/2023/09/3-leches.jpg`,
    category: "tortas",
    sizes: [pequena(32000), mediana(46000), tortaEntera(85000)],
  },
  {
    id: "zanahoria",
    name: "Zanahoria",
    image: `${uploads}/2023/10/zanahoria.jpg`,
    category: "tortas",
    note: "Baja en azúcar",
    sizes: [pequena(24000), mediana(42000), tortaEntera(62000)],
  },
  {
    id: "zanahoria-queso-crema",
    name: "Zanahoria con frosting de queso crema",
    image: "/productos/zanahoria-queso-crema.webp",
    hoverImage: "/productos/zanahoria-queso-crema-porcion.webp",
    category: "tortas",
    details: {
      intro:
        "De las preferidas, torta de zanahoria con nueces y frosting de queso crema, es súper equilibrada en azúcar con el toque ideal de especias y el frosting que complementa y eleva el sabor.",
      highlights: [
        "Bizcocho de zanahoria con frosting de queso crema",
        "Horneada todos los días, sin conservantes",
        "Pequeña (2-4), mediana (4-8) o entera (10-16 porciones)",
      ],
    },
    sizes: [pequena(36000), mediana(58000), tortaEntera(93000)],
  },
  {
    id: "torta-brownie-milo",
    name: "Torta de Brownie de Milo melcochudo",
    image: `${uploads}/2024/02/SAN-VALENTIN.jpg`,
    category: "tortas",
    sizes: [pequena(26000), tortaEntera(52000)],
  },
  // Postres
  {
    id: "cheesecake-red-velvet",
    name: "Cheesecake de Red Velvet",
    image: `${uploads}/2023/09/cheesecake.jpg`,
    category: "postres",
    sizes: [porcion(9500), entera(79000)],
  },
  {
    id: "cheesecake-maracuya",
    name: "Cheesecake de maracuyá con base de brownie de Milo",
    image: `${uploads}/2024/05/Cheesecake-de-maracuya.jpg`,
    category: "postres",
    sizes: [pequena(37000), entera(91000)],
  },
  {
    id: "cheesecake-queso-cuajada",
    name: "Cheesecake de queso cuajada y coulis de frutos rojos",
    image: `${uploads}/2024/05/Chesecake-de-queso-coulis-de-frutos-rojos-.jpg`,
    category: "postres",
    note: "Sin azúcar y sin harina",
    sizes: [pequena(41500), entera(93000)],
  },
  {
    id: "tiramisu",
    name: "Tiramisú",
    image: `${uploads}/2023/09/tiramisu.jpg`,
    category: "postres",
    sizes: [porcion(9500), entera(79000)],
  },
  {
    id: "brownie-milo",
    name: "Brownie de Milo melcochudo",
    image: `${uploads}/2023/09/brownie.jpg`,
    category: "postres",
    details: {
      intro:
        "Nuestro producto estrella, brownie melcochudo de Milo es todo lo que está bien en la vida. Su sabor a Milo y melcochudez te robarán el corazón. Te recomendamos calentar un poco el brownie al momento de consumirlo y acompañarlo de una bola de helado. ¡No existe una combinación más perfecta!",
      highlights: [
        "Brownie de chocolate con Milo, de textura melcochuda",
        "Horneado todos los días, sin conservantes",
        "Individual o en caja de 4 o de 6",
      ],
    },
    sizes: [unit("Individual", 8200), unit("Caja x 4", 32500), unit("Caja x 6", 63000)],
  },
  // Galletas
  {
    id: "alfajores",
    name: "Alfajores",
    image: `${uploads}/2023/10/alfajores.jpg`,
    category: "galletas",
    sizes: [unit("Caja x 4", 13000), unit("Caja x 9", 29000)],
  },
  {
    id: "galleta-red-velvet",
    name: "Galleta de Red Velvet rellena de queso crema",
    image: `${uploads}/2023/09/galleta-red-veltet.jpg`,
    category: "galletas",
    sizes: [unit("Individual", 9500), unit("Caja x 4", 38000)],
  },
  // Navidad (catálogo de temporada). Las coronas, la Torta de Pastores y el Pan de
  // jamón agrupan su versión pequeña y la grande en un solo producto.
  // Las explicaciones (intro) salen del catálogo del negocio, salvo la de la galleta
  // de regalo, que no traía texto. El contenido de la galleta y de las cajas lo
  // corrigió el negocio el 2026-12-03. TODO: confirmar el texto principal de la
  // galleta y el contenido de la casita, que se tomó de las fotos.
  {
    id: "corona-chocolate",
    name: "Corona Navideña de Chocolate",
    image: "/navidad/corona-chocolate.webp",
    hoverImage: "/navidad/detalle/corona-chocolate-mini.webp",
    category: "navidad",
    details: {
      intro:
        "Nuestra clásica torta de chocolate, decorada con ganache de chocolate semiamarga, equilibrada e irresistible.",
      highlights: [
        "Torta de chocolate con ganache de chocolate semiamarga",
        "Grande: 6-8 porciones, en caja especial de Navidad",
        "Mini: una porción, en caja especial porción",
      ],
      photos: [
        { src: "/navidad/corona-chocolate.webp", alt: "Corona navideña de chocolate grande", label: "Grande" },
        { src: "/navidad/detalle/corona-chocolate-mini.webp", alt: "Corona navideña de chocolate mini en su caja", label: "Mini" },
      ],
    },
    note: "Torta de chocolate decorada con ganache de chocolate semiamargo",
    sizes: [
      { label: "Mini", detail: "Porción", price: 11500 },
      { label: "Grande", detail: "6-8 porciones", price: 65000 },
    ],
  },
  {
    id: "corona-red-velvet",
    name: "Corona Navideña Red Velvet",
    image: "/navidad/corona-red-velvet.webp",
    hoverImage: "/navidad/detalle/corona-red-velvet-mini.webp",
    category: "navidad",
    details: {
      intro:
        "Nuestra suave torta red velvet, coronada con frosting de queso crema. El equilibrio perfecto entre dulzura y tradición navideña.",
      highlights: [
        "Torta red velvet con frosting de queso crema",
        "Grande: 6-8 porciones, en caja especial de Navidad",
        "Mini: una porción, en caja especial porción",
      ],
      photos: [
        { src: "/navidad/corona-red-velvet.webp", alt: "Corona navideña red velvet grande", label: "Grande" },
        { src: "/navidad/detalle/corona-red-velvet-mini.webp", alt: "Corona navideña red velvet mini en su caja", label: "Mini" },
      ],
    },
    note: "Torta red velvet coronada con frosting de queso crema",
    sizes: [
      { label: "Mini", detail: "Porción", price: 11500 },
      { label: "Grande", detail: "6-8 porciones", price: 65000 },
    ],
  },
  {
    id: "torta-de-pastores",
    name: "Torta de Pastores",
    image: "/navidad/torta-de-pastores.webp",
    hoverImage: "/navidad/detalle/torta-de-pastores-personal.webp",
    category: "navidad",
    details: {
      intro:
        "Una tradición que vuelve a nuestra mesa para celebrar.",
      highlights: [
        "Corona: 6-8 porciones, en caja especial de Navidad",
        "Personal: el tamaño perfecto para ti o para regalar",
      ],
      photos: [
        { src: "/navidad/torta-de-pastores.webp", alt: "Torta de Pastores en forma de corona junto a su caja", label: "Corona" },
        { src: "/navidad/detalle/torta-de-pastores-personal.webp", alt: "Dos tortas de Pastores de tamaño personal", label: "Personal" },
      ],
    },
    sizes: [
      { label: "Personal", price: 14200 },
      { label: "Corona", detail: "6-8 porciones", price: 57800 },
    ],
  },
  {
    id: "tiramisu-consciente",
    name: "Tiramisú Consciente",
    image: "/navidad/tiramisu-consciente.webp",
    hoverImage: "/navidad/detalle/tiramisu-consciente-arriba.webp",
    category: "navidad",
    details: {
      intro:
        "Nuestro tiramisú en una versión irresistible, endulzado con alulosa y elaborado con harina de almendras y arroz.",
      highlights: [
        "Endulzado con alulosa",
        "Elaborado con harina de almendras y arroz",
        "Entero: 10-16 porciones",
      ],
      photos: [
        { src: "/navidad/tiramisu-consciente.webp", alt: "Tiramisú Consciente con un árbol de Navidad dibujado en cacao", label: "Entero" },
        { src: "/navidad/detalle/tiramisu-consciente-arriba.webp", alt: "Tiramisú Consciente visto desde arriba", label: "Desde arriba" },
      ],
    },
    note: "Endulzado con alulosa y hecho con harina de almendras y arroz",
    sizes: [tortaEntera(108500)],
  },
  {
    id: "pan-de-jamon",
    name: "Pan de jamón",
    image: "/navidad/pan-de-jamon.webp",
    hoverImage: "/navidad/detalle/pan-de-jamon-arriba.webp",
    category: "navidad",
    details: {
      intro:
        "Un clásico navideño venezolano, preparado para llenar la mesa de sabor.",
      highlights: [
        "Entero, para compartir en la mesa",
        "Por rollo, para darte el gusto",
      ],
      question: "¿Cómo lo quieres?",
      photos: [
        { src: "/navidad/pan-de-jamon.webp", alt: "Pan de jamón cortado en rollos sobre una tabla", label: "Entero" },
        { src: "/navidad/detalle/pan-de-jamon-arriba.webp", alt: "Pan de jamón y sus rollos vistos desde arriba", label: "Desde arriba" },
      ],
    },
    sizes: [unit("Rollo", 7200), unit("Entero", 47500)],
  },
  {
    id: "casita-de-jengibre",
    name: "Casita de jengibre para decorar",
    image: "/navidad/casita-de-jengibre.webp",
    hoverImage: "/navidad/detalle/casita-de-jengibre-armada.webp",
    category: "navidad",
    details: {
      intro:
        "Una dulce tradición navideña para decorar, compartir y crear recuerdos inolvidables.",
      highlights: [
        "Es un kit para armar y decorar en casa",
        "Piezas de galleta para armar la casita y galletas pequeñas para decorar",
        "Mangas, masmelos y grageas para decorarla",
      ],
      photos: [
        { src: "/navidad/casita-de-jengibre.webp", alt: "Kit de la casita de jengibre con sus piezas y decoraciones", label: "El kit" },
        { src: "/navidad/detalle/casita-de-jengibre-armada.webp", alt: "Casita de jengibre armada y decorada", label: "Decorada" },
      ],
    },
    sizes: [unit("Kit", 75000)],
  },
  {
    id: "galleta-de-regalo",
    name: "Galleta de regalo con tarjeta",
    image: "/navidad/galleta-de-regalo.webp",
    hoverImage: "/navidad/detalle/galleta-de-regalo-angulo.webp",
    category: "navidad",
    details: {
      intro:
        "Un detalle listo para regalar: una galleta empacada con moño y tarjeta de Feliz Navidad para dedicar.",
      highlights: [
        "Escoge el sabor: chips de chocolate blanco y grageas, o red velvet con centro de queso crema",
        "La tarjeta trae espacio para escribir Para y De",
        "El precio es por una galleta",
      ],
      question: "¿Qué sabor quieres?",
      photos: [
        { src: "/navidad/galleta-de-regalo.webp", alt: "Galletas de regalo de grageas y red velvet con su tarjeta", label: "Los dos sabores" },
        { src: "/navidad/detalle/galleta-de-regalo-angulo.webp", alt: "Galletas de regalo de grageas y red velvet vistas desde otro ángulo", label: "Otro ángulo" },
      ],
    },
    note: "Empacada con moño y tarjeta de Feliz Navidad (Para / De)",
    // Mismo precio en los dos sabores: el selector sirve para escoger el sabor.
    sizes: [unit("Grageas", 6500), unit("Red Velvet", 6500)],
  },
  {
    id: "caja-navidad-mini",
    name: "Caja Navidad Mini",
    image: "/navidad/caja-navidad-mini.webp",
    hoverImage: "/navidad/detalle/caja-navidad-mini-arriba.webp",
    category: "navidad",
    details: {
      intro:
        "El detalle perfecto.",
      highlights: [
        "1 galleta red velvet mini y 1 galleta de chips de chocolate blanco y grageas",
        "1 polvorosa de nuez y 1 brownie de Milo mini",
        "Viene en caja especial porción",
      ],
      photos: [
        { src: "/navidad/caja-navidad-mini.webp", alt: "Caja Navidad Mini abierta", label: "La caja" },
        { src: "/navidad/detalle/caja-navidad-mini-arriba.webp", alt: "Caja Navidad Mini vista desde arriba", label: "Desde arriba" },
      ],
    },
    sizes: [{ label: "Caja", detail: "3 galletas y 1 brownie", price: 15000 }],
  },
  {
    id: "caja-navidad-mediana",
    name: "Caja Navidad Mediana",
    image: "/navidad/caja-navidad-mediana.webp",
    hoverImage: "/navidad/detalle/caja-navidad-mediana-angulo.webp",
    category: "navidad",
    details: {
      intro:
        "Una selección de nuestros favoritos, perfectos para regalar, sorprender y endulzar.",
      highlights: [
        "2 galletas de chips de chocolate blanco y grageas y 2 galletas red velvet con centro de queso crema",
        "1 alfajor en forma de árbol, 2 brownies de Milo y 3 polvorosas de nuez",
        "Viene en caja especial mediana",
      ],
      photos: [
        { src: "/navidad/caja-navidad-mediana.webp", alt: "Caja Navidad Mediana abierta", label: "La caja" },
        { src: "/navidad/detalle/caja-navidad-mediana-angulo.webp", alt: "Caja Navidad Mediana vista desde otro ángulo", label: "Otro ángulo" },
      ],
    },
    sizes: [{ label: "Caja", detail: "Galletas surtidas y brownies", price: 27600 }],
  },
  {
    id: "caja-celio-especial",
    name: "Caja Celio Especial",
    image: "/navidad/caja-celio-especial.webp",
    hoverImage: "/navidad/detalle/caja-celio-especial-cerca.webp",
    category: "navidad",
    details: {
      intro:
        "Una selección de nuestros favoritos, perfectos para regalar, sorprender y endulzar.",
      highlights: [
        "4 brownies de Milo mini y 2 alfajores, uno en forma de estrella y otro de árbol",
        "3 galletas con chips de chocolate semiamargo y 2 galletas red velvet con centro de queso crema",
        "Viene en caja especial mediana",
      ],
      photos: [
        { src: "/navidad/caja-celio-especial.webp", alt: "Caja Celio Especial abierta", label: "La caja" },
        { src: "/navidad/detalle/caja-celio-especial-cerca.webp", alt: "Brownies, alfajores y galletas de la Caja Celio Especial", label: "Más cerca" },
      ],
    },
    sizes: [{ label: "Caja", detail: "Brownies, alfajores y galletas", price: 33000 }],
  },
  {
    id: "caja-navidad-grande",
    name: "Caja Navidad Grande",
    image: "/navidad/caja-navidad-grande.webp",
    hoverImage: "/navidad/detalle/caja-navidad-grande-cerca.webp",
    category: "navidad",
    details: {
      intro:
        "Una selección de nuestros favoritos, perfectos para regalar, sorprender y endulzar.",
      highlights: [
        "2 galletas con chips de chocolate semiamargo, 2 galletas red velvet con centro de queso crema y 4 polvorosas de nuez",
        "2 alfajores, uno en forma de árbol y otro de estrella, y 1 brownie de Milo",
        "Viene en caja especial de Navidad",
      ],
      photos: [
        { src: "/navidad/caja-navidad-grande.webp", alt: "Caja Navidad Grande abierta", label: "La caja" },
        { src: "/navidad/detalle/caja-navidad-grande-cerca.webp", alt: "Galletas, alfajores y brownie de la Caja Navidad Grande", label: "Más cerca" },
        { src: "/navidad/detalle/caja-navidad-grande-empaque.webp", alt: "Caja Navidad Grande cerrada con su moño dorado", label: "Empaque" },
      ],
    },
    sizes: [{ label: "Caja", detail: "Nuestra selección completa", price: 47900 }],
  },
];

const byId = new Map(products.map((product) => [product.id, product]));

/** Busca un producto por id sin fallar (para datos guardados en el navegador). */
export function findProduct(id: string): CatalogProduct | undefined {
  return byId.get(id);
}

export function getProduct(id: string): CatalogProduct {
  const product = byId.get(id);
  if (!product) throw new Error(`Producto desconocido: ${id}`);
  return product;
}

/** Sección "Los favoritos" de la portada. */
export const favorites = [
  "red-velvet",
  "chocolate-con-arequipe",
  "zanahoria-queso-crema",
  "platano-maduro",
  "brownie-milo",
].map(getProduct);

export const christmasProducts = [
  "corona-chocolate",
  "corona-red-velvet",
  "torta-de-pastores",
  "tiramisu-consciente",
  "pan-de-jamon",
  "casita-de-jengibre",
  "galleta-de-regalo",
  "caja-navidad-mini",
  "caja-navidad-mediana",
  "caja-celio-especial",
  "caja-navidad-grande",
].map(getProduct);

export const priceFormatter = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0,
});

export function formatPrice(price: number) {
  return priceFormatter.format(price);
}

// ---------------------------------------------------------------------------
// Producto destacado del hero
// ---------------------------------------------------------------------------

export type HeroSlide = {
  src: string;
  alt: string;
  /** Nombre corto que se muestra en el hero mientras esta foto está en pantalla. */
  title: string;
  description: string;
  /** Producto que se agrega al pedido desde el hero con esta foto. */
  product: CatalogProduct;
  /** Foto panorámica con espacio libre a la izquierda: cubre todo el ancho del hero. */
  fullBleed?: boolean;
  /** Proporción ancho/alto de la foto panorámica (por ejemplo 1993 / 789). */
  ratio?: number;
  /** Clases extra para encuadrar la foto. */
  imageClassName?: string;
  /**
   * Color del fondo de la foto en RGB ("149 1 6"), medido en su borde izquierdo. El
   * hero toma este color mientras la foto está en pantalla, para que no se note
   * dónde termina la foto.
   */
  background?: string;
};

export type Feature = {
  eyebrow: string;
  /**
   * Fotos que rotan en el hero. Cada una trae su producto: el nombre, el texto y el
   * selector de tamaño del hero cambian con la foto. La primera es la principal.
   */
  slides: HeroSlide[];
};

/**
 * Para usar fotos propias, guárdalas en public/navidad/ (o public/hero/) y usa su
 * ruta aquí, por ejemplo: src: "/navidad/pastores-mesa.webp".
 */
export const christmasFeature: Feature = {
  eyebrow: "Edición Navidad",
  // Fotos anchas del hero (public/navidad/hero), con espacio alrededor del producto.
  // En escritorio ocupan el lado derecho y se difuminan hacia el rojo por la izquierda.
  slides: [
    {
      src: "/navidad/hero/torta-de-pastores.jpg",
      background: "149 1 6",
      alt: "Torta de Pastores en forma de corona, con brevas y frutas confitadas",
      title: "Torta de Pastores",
      description:
        "La consentida de nuestra mesa de diciembre. Horneada a mano, sin conservantes y lista para compartir en familia.",
      product: getProduct("torta-de-pastores"),
    },
    {
      src: "/navidad/hero/corona-red-velvet.jpg",
      background: "129 1 4",
      alt: "Corona navideña red velvet con frosting de queso crema y moño rojo",
      title: "Corona Red Velvet",
      description: "Torta red velvet coronada con frosting de queso crema. En porción o para 6 a 8 personas.",
      product: getProduct("corona-red-velvet"),
    },
    {
      src: "/navidad/hero/corona-chocolate.jpg",
      background: "163 1 6",
      alt: "Corona navideña de chocolate con ganache y moño rojo",
      title: "Corona de Chocolate",
      description:
        "Torta de chocolate decorada con ganache de chocolate semiamargo. En porción o para 6 a 8 personas.",
      product: getProduct("corona-chocolate"),
    },
    {
      src: "/navidad/hero/tiramisu-consciente.jpg",
      background: "189 5 8",
      alt: "Tiramisú con un árbol de Navidad dibujado en cacao",
      title: "Tiramisú Consciente",
      description: "Endulzado con alulosa y hecho con harina de almendras y arroz. Para 10 a 16 personas.",
      product: getProduct("tiramisu-consciente"),
    },
    {
      src: "/navidad/hero/casita-de-jengibre.webp",
      background: "167 2 8",
      alt: "Casita de jengibre decorada junto a sus piezas, mangas y dulces",
      title: "Casita de jengibre",
      description: "El kit para armarla y decorarla en casa: piezas de galleta, mangas, masmelos y grageas.",
      product: getProduct("casita-de-jengibre"),
    },
    {
      src: "/navidad/hero/caja-navidad-grande.webp",
      background: "159 2 8",
      alt: "Caja dorada con galletas, alfajores, polvorosas y brownie",
      title: "Caja Navidad Grande",
      description: "Galletas, alfajores, polvorosas y un brownie grande en una caja dorada para regalar.",
      product: getProduct("caja-navidad-grande"),
    },
  ],
};

export const defaultFeature: Feature = {
  eyebrow: "Repostería artesanal en Cali",
  slides: [
    {
      src: `${uploads}/2023/09/redvelvet.jpg`,
      alt: "Torta Red Velvet",
      title: "El cielo en cada porción",
      description:
        "Tortas equilibradas en dulce, muy esponjosas y horneadas todos los días, sin conservantes.",
      product: getProduct("red-velvet"),
    },
  ],
};

// ---------------------------------------------------------------------------
// Contenido
// ---------------------------------------------------------------------------

export const values = [
  {
    title: "Equilibrio",
    text: "Nuestras tortas son súper equilibradas en dulce, muy esponjosas y para nada secas.",
  },
  {
    title: "Productos frescos",
    text: "Horneamos todos los días y no usamos conservantes, mejorantes ni aditivos.",
  },
  {
    title: "Producción artesanal",
    text: "Nos esforzamos por tener todo disponible, pero te recomendamos pedir con anticipación.",
  },
  {
    title: "Amor, el ingrediente principal",
    text: "Materia prima de la mejor calidad, trabajada de manera artesanal y con mucho amor.",
  },
];

// ---------------------------------------------------------------------------
// Decora mi torta (antes "Cake Party"): actividad para decorar tu propia mini torta
// ---------------------------------------------------------------------------

export const cakeParty = {
  /** Precio por mini torta. Las cantidades van explícitas para evitar malentendidos. */
  price: 78000,
  includes: ["1 mini torta", "1 crema", "1 relleno", "2 mangas", "Utensilios", "Colorantes"],
  /** Máximo de mini tortas que se pueden reservar desde la página. */
  maxParties: 12,
};

export interface Libro {
  titulo: string;
  descripcion: string;
  plataforma: string;
}

export interface Cortometraje {
  titulo: string;
  descripcion: string;
  fechaEstreno: string;
  lugar: string;
  elencoYEquipo: {
    productora: string;
    director: string;
    actrices: string[];
    entrevistador: string;
  };
}

export interface EstrenoTrailer {
  id: string;
  titulo: string;
  etiqueta?: string;
  url: string;
}

export interface EstrenoCredito {
  rol: string;
  nombres: string[];
}

export interface EstrenoProduccion {
  id: string;
  eyebrow: string;
  formato: string;
  titulo: string;
  tagline?: string;
  origen: string;
  descripcion: string;
  fechaEstreno: string;
  modalidadEstreno: string;
  galeriaCarpeta?: string;
  galeriaLeyendas?: string[];
  creditos: EstrenoCredito[];
  avances?: EstrenoTrailer[];
}

export interface SerieContenido {
  nombre: string;
  descripcion: string;
}

/** Programa de YouTube con identidad propia (logo y color). */
export interface Programa {
  id: "se-dijo-y-punto" | "eso-no-se-dice" | "tu-turno";
  nombre: string;
  descripcion: string;
  formato: string;
}

export interface DatosHome {
  autora: string;
  lema: string;
  libro: Libro;
  cortometraje: Cortometraje;
  estreno: EstrenoProduccion;
  series: SerieContenido[];
  programas: Programa[];
  plataformasSociales: string[];
}

export const datosHome: DatosHome = {
  autora: "Mónica Martínez",
  lema: "Si yo puedo, tú también - Primero ser y después tener.",
  libro: {
    titulo: "El arte de mentirnos",
    descripcion:
      "Un libro lleno de dolor, emoción y honestidad bruta que reúne cuentos sobre mujeres, pérdidas, vínculos y verdades incómodas.",
    plataforma: "Amazon",
  },
  cortometraje: {
    titulo: "Las mujeres son como la muerte",
    descripcion:
      "Adaptación cinematográfica independiente de uno de los relatos del libro, creada junto a talento emergente del cine mexicano.",
    fechaEstreno: "23 de enero de 2026",
    lugar: "Museo de Arte Contemporáneo (MARCO) en Monterrey",
    elencoYEquipo: {
      productora: "Mónica Martínez",
      director: "Raúl Guzmán",
      actrices: ["Lorena Luna", "Mónica Muruato", "Hansy García"],
      entrevistador: "Daniel de la Garza (Bayonetta Medios)",
    },
  },
  estreno: {
    id: "fragil",
    eyebrow: "Próximo estreno · Microserie",
    formato: "Microserie",
    titulo: "Frágil",
    tagline: "Engañar nunca fue tan difícil",
    origen: "Basada en el cuento «Siempre tuya» del libro «El arte de mentirnos»",
    descripcion:
      "Una microserie que explora una de las vulnerabilidades más inquietantes de nuestro tiempo: vivir bajo la sensación de estar siendo observados constantemente. Una historia donde la intimidad se vuelve frágil y la confianza puede convertirse en nuestra mayor debilidad.",
    fechaEstreno: "26 de diciembre",
    modalidadEstreno: "Se sube completa el día del estreno",
    galeriaCarpeta: "images/fragil",
    galeriaLeyendas: [
      "Frágil · Póster I",
      "Frágil · Póster II",
      "Frágil · Póster III",
      "Frágil · Póster IV",
      "Frágil · Sinopsis oficial",
    ],
    creditos: [
      { rol: "Producción ejecutiva", nombres: ["Mónica Martínez"] },
      { rol: "Dirección", nombres: ["Sinhué F. Benavides"] },
      { rol: "Producción", nombres: ["Alexa De Hoyos"] },
      { rol: "Guion", nombres: ["Sinhué F. Benavides", "Edui Tijerina-Chapa"] },
      {
        rol: "Elenco",
        nombres: [
          "Luis Fernando Jiménez Mayagoitia",
          "Sol Juliano",
          "Mónica Muruato",
        ],
      },
      { rol: "Historia original", nombres: ["Cuento «Siempre tuya» · El arte de mentirnos"] },
    ],
    avances: [
      {
        id: "vq0d-sYizqc",
        etiqueta: "Adelanto 01",
        titulo: "Frágil · Avance oficial I",
        url: "https://youtube.com/shorts/vq0d-sYizqc?si=ic0aBEYa65mHnkHN",
      },
      {
        id: "0LBZssVOWic",
        etiqueta: "Adelanto 02",
        titulo: "Frágil · Avance oficial II",
        url: "https://youtube.com/shorts/0LBZssVOWic?si=i0oc0KA1DF3EAjYu",
      },
    ],
  },
  series: [
    {
      nombre: "ENSDPS (Eso no se dice, pero sí)",
      descripcion: "Diálogos íntimos que nacen de lo que normalmente se calla.",
    },
    {
      nombre: "Tu Turno",
      descripcion:
        "Espacio de movimiento y bienestar con rutinas creadas por Mony para entrenar en el gimnasio o desde casa.",
    },
    {
      nombre: "Giveaways",
      descripcion: "Dinámicas mensuales para la comunidad.",
    },
  ],
  programas: [
    {
      id: "se-dijo-y-punto",
      nombre: "Se dijo y punto",
      descripcion:
        "Opiniones claras y sin rodeos sobre los temas que todas comentamos, pero pocas se atreven a decir en voz alta.",
      formato: "Opinión",
    },
    {
      id: "eso-no-se-dice",
      nombre: "Eso no se dice, pero…",
      descripcion: "Diálogos íntimos que nacen de lo que normalmente se calla.",
      formato: "Conversación",
    },
    {
      id: "tu-turno",
      nombre: "Tu Turno",
      descripcion:
        "Espacio de movimiento y bienestar con rutinas creadas por Mony para entrenar en el gimnasio o desde casa.",
      formato: "Bienestar",
    },
  ],
  plataformasSociales: [
    "Instagram (Clips diarios y detrás de cámaras)",
    "Facebook (Clips diarios y comunidad)",
    "TikTok (Clips diarios y contenido corto)",
    "YouTube (Episodios completos todos los viernes)",
  ],
};

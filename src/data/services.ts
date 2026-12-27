export type AreaId = "web" | "software";

export interface Service {
  /** Lo que le pasa a la persona, en sus palabras. */
  need: string;
  /** El servicio que lo resuelve. */
  name: string;
  description: string;
  /** Lo primero que se conversa sobre ese caso. */
  question: string;
  caseStudy?: { type: "cuore"; caption: string; shortCaption: string };
}

export interface Area {
  id: AreaId;
  name: string;
  shortName: string;
  to: string;
  services: Service[];
}

export const SERVICE_AREAS: Area[] = [
  {
    id: "web",
    name: "Diseño y desarrollo web",
    shortName: "Sitios web",
    to: "/diseno-desarrollo-web",
    services: [
      {
        need: "Todavía no tenés sitio",
        name: "Sitios web y landing pages",
        description:
          "Una web que explica qué hacés y deja claro cómo contactarte.",
        question: "¿Qué tiene que saber alguien antes de escribirte?",
        caseStudy: {
          type: "cuore",
          caption: "Cuore, joyería y relojería de Río Grande.",
          shortCaption: "Cuore, joyería en Río Grande",
        },
      },
      {
        need: "No se ve todo lo que vendés",
        name: "Tiendas y catálogos online",
        description:
          "Tus productos ordenados como los busca quien compra, con la consulta o la compra a mano.",
        question: "¿Qué te preguntan siempre antes de comprar?",
        caseStudy: {
          type: "cuore",
          caption: "En Cuore, la consulta llega por WhatsApp y la venta la cierran ellos.",
          shortCaption: "En Cuore, la consulta llega por WhatsApp.",
        },
      },
      {
        need: "Tu sitio ya no te representa",
        name: "Rediseño y optimización de sitios",
        description:
          "Revisamos qué funciona, sacamos lo que estorba y rehacemos lo necesario.",
        question: "¿Qué debería pasar en tu sitio que hoy no pasa?",
      },
      {
        need: "Tenés el diseño, falta construirlo",
        name: "Desarrollo de interfaces web",
        description:
          "Llevamos un diseño terminado a código, fiel y rápido en cualquier pantalla.",
        question: "¿Qué partes van a cambiar seguido?",
      },
    ],
  },
  {
    id: "software",
    name: "Software y aplicaciones",
    shortName: "Apps y software",
    to: "/software-aplicaciones",
    services: [
      {
        need: "Querés que tus clientes lo hagan solos",
        name: "Aplicaciones web",
        description:
          "Se abre en el navegador, y cada persona entra, carga y resuelve sin escribirte.",
        question: "¿Quién la va a usar y para qué?",
      },
      {
        need: "Todo vive en planillas y mensajes",
        name: "Sistemas y herramientas internas",
        description:
          "Un solo lugar para cargar, consultar y seguir el trabajo de todos los días.",
        question: "¿Dónde se pierde tiempo hoy?",
      },
      {
        need: "Ningún programa hace lo que hacés",
        name: "Software a medida",
        description: "Lo construimos alrededor de cómo trabajás, no al revés.",
        question: "¿Qué resolvés hoy a mano?",
      },
      {
        need: "Querés enseñar en línea",
        name: "Plataformas educativas (LMS)",
        description: "Cursos, alumnos y avances en un espacio propio.",
        question: "¿Cómo sabés que alguien aprendió?",
      },
      {
        need: "Tenés una idea y querés probarla",
        name: "Productos digitales interactivos",
        description:
          "Definimos la primera versión que vale la pena poner en manos de la gente.",
        question: "¿Qué tiene que poder hacer alguien el primer día?",
      },
    ],
  },
];

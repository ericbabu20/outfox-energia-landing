/**
 * Social proof, adapted from the UK site (outfox.energy: Trustpilot reviews and awards).
 *
 * PLACEHOLDERS, to be replaced before launch:
 *  - `trust`: the real number of UK customers and the real Trustpilot score. "X" is on purpose, so nobody can miss it.
 *  - `reviews`: SAMPLE reviews written to show the layout. Replace them with real Trustpilot reviews (with permission).
 *    While `reviewsAreSamples` is true each card says "Opinión de ejemplo". Set it to false only for real reviews.
 *  - `award`: confirm that Outfox may use the Uswitch award in Spain.
 */
export const trust = { customers: "X", rating: "4,8" };

export const reviewsAreSamples = true;

/** Stars out of 5, an ISO date and the text in both languages. */
export const reviews = [
  {
    id: "r1",
    name: "Cliente 1",
    place: "Reino Unido",
    date: "2026-03-12",
    stars: 5,
    text: {
      es: "Por fin una factura que entiendo. Me explican cada línea y el precio es el que me dijeron.",
      en: "At last, a bill I understand. They explain every line and the price is the one they told me.",
    },
  },
  {
    id: "r2",
    name: "Cliente 2",
    place: "Reino Unido",
    date: "2026-02-03",
    stars: 5,
    text: {
      es: "El cambio fue sencillo y no me quedé sin luz ni un minuto. Me fueron avisando en cada paso.",
      en: "The switch was easy and I never lost power. They kept me posted at every step.",
    },
  },
  {
    id: "r3",
    name: "Cliente 3",
    place: "Reino Unido",
    date: "2026-01-19",
    stars: 4,
    text: {
      es: "Tuve una duda con una lectura y me contestó una persona el mismo día. Nada de robots.",
      en: "I had a question about a reading and a real person answered the same day. No bots.",
    },
  },
  {
    id: "r4",
    name: "Cliente 4",
    place: "Reino Unido",
    date: "2025-12-08",
    stars: 5,
    text: {
      es: "Sin letra pequeña y sin llamadas para venderme cosas. Justo lo que buscaba.",
      en: "No small print and no sales calls. Exactly what I was looking for.",
    },
  },
  {
    id: "r5",
    name: "Cliente 5",
    place: "Reino Unido",
    date: "2025-11-21",
    stars: 5,
    text: {
      es: "Me avisaron con tiempo de que cambiaba el precio y me explicaron por qué. Se agradece.",
      en: "They told me in good time that the price was changing and explained why. Much appreciated.",
    },
  },
];

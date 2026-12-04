/**
 * Names and descriptions of the tariffs, Spanish (default) and English.
 * Used by the home page (Tarifas section) and the signup prototype.
 * Keyed by the same `id` as the prices in src/config/tariffs.ts.
 * The prices themselves are ILLUSTRATIVE and live only in that file.
 */
export const tariffCopy = {
  es: {
    estable: {
      name: "Outfox Estable",
      tagline: "El mismo precio durante 12 meses.",
      forWho: "Para quien quiere saber siempre lo que va a pagar.",
      details: [
        "El precio de la energía y de la potencia no cambia durante 12 meses.",
        "Sin permanencia: puedes irte cuando quieras, sin penalización.",
        "Una factura al mes, por tu consumo real.",
        "Antes de que acabe el año, te avisaremos con tiempo si el precio va a cambiar.",
      ],
    },
    flexible: {
      name: "Outfox Flexible",
      tagline: "Energía algo más barata, con precio revisable.",
      forWho: "Para quien gasta bastante y acepta que el precio pueda cambiar con aviso.",
      details: [
        "El precio de la energía es algo más bajo, pero puede cambiar.",
        "Si cambia, te avisamos por escrito con tiempo y puedes irte sin penalización.",
        "Sin permanencia: puedes irte cuando quieras.",
        "Una factura al mes, por tu consumo real.",
      ],
    },
    compacta: {
      name: "Outfox Compacta",
      tagline: "Pensada para casas con poco consumo.",
      forWho: "Para pisos y casas con poco consumo.",
      fit: "Suele encajar con un consumo bajo.",
      details: [
        "La potencia sale más barata y la energía algo más cara.",
        "Precio fijo durante 12 meses.",
        "Sin permanencia: puedes irte cuando quieras, sin penalización.",
        "Una factura al mes, por tu consumo real.",
      ],
    },
  },
  en: {
    estable: {
      name: "Outfox Estable",
      tagline: "The same price for 12 months.",
      forWho: "For anyone who wants to know exactly what they will pay.",
      details: [
        "The energy and power prices don't change for 12 months.",
        "No lock-in: you can leave whenever you like, with no penalty.",
        "One bill a month, for your actual use.",
        "Before the year ends, we'll tell you in good time if the price is going to change.",
      ],
    },
    flexible: {
      name: "Outfox Flexible",
      tagline: "Slightly cheaper energy, with a price that can change.",
      forWho: "For people who use a lot and are happy for the price to change with notice.",
      details: [
        "The energy price is a little lower, but it can change.",
        "If it changes, we'll tell you in writing in good time and you can leave with no penalty.",
        "No lock-in: you can leave whenever you like.",
        "One bill a month, for your actual use.",
      ],
    },
    compacta: {
      name: "Outfox Compacta",
      tagline: "Made for homes that use little electricity.",
      forWho: "For flats and homes that use little electricity.",
      fit: "Usually suits low use.",
      details: [
        "Power costs less and energy costs a little more.",
        "Fixed price for 12 months.",
        "No lock-in: you can leave whenever you like, with no penalty.",
        "One bill a month, for your actual use.",
      ],
    },
  },
};

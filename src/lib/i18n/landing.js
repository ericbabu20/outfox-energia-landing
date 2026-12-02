/**
 * Copy for the sections below the hero on the home page, Spanish (default) and English.
 * The hero itself keeps its copy in messages.js.
 *
 * Placeholders in {braces} are filled in by the components.
 *
 * PLACEHOLDER TEXT, to be confirmed before launch:
 *  - the three customer quotes (`frustrations.quotes`) are illustrative, not real customer quotes;
 *  - support hours, how to complain and the FAQ answers need Legal / Operations sign-off;
 *  - email and phone live in src/config/contact.js.
 */

const es = {
  nav: {
    label: "Navegación principal",
    tariffs: "Tarifas",
    how: "Cómo funciona",
    help: "Ayuda",
    openMenu: "Abrir el menú",
    closeMenu: "Cerrar el menú",
    toTop: "Outfox Energía, ir al inicio",
  },

  heroCta: "Ver tarifas",
  heroSignupCta: "Empezar mi alta",

  hero: {
    toggleLabel: "Momento del día",
    morning: { label: "Mañana", sub: "Precio claro" },
    night: { label: "Noche", sub: "Sin sorpresas" },
    morningAlt: "Una casa de campo de color carbón con paneles solares, con la luz suave de la mañana",
    nightAlt: "La misma casa al anochecer, con las ventanas encendidas en tono ámbar",
  },

  frustrations: {
    title: "Lo que nos contáis",
    lead: "Esto es lo que más se repite cuando hablamos de cambiar de compañía.",
    listLabel: "Frases de clientes",
    quotes: [
      "Me subieron el precio cuando acabó la oferta.",
      "No entiendo mi factura.",
      "Me llamaron haciéndose pasar por mi compañía.",
    ],
    reply: "Por eso hacemos las cosas de otra forma.",
    replyFrom: "Outfox responde",
  },

  promises: {
    title: "Nuestras promesas",
    lead: "Tres ideas simples, sin letra pequeña.",
    items: [
      {
        title: "Menos factura",
        points: ["Un precio, sin letra pequeña", "Te ayudamos a pagar solo la potencia que necesitas"],
      },
      {
        title: "Más control",
        points: ["Facturas que se entienden", "Te avisamos en cada paso del cambio"],
      },
      {
        title: "Cero líos",
        points: ["Nunca te llamaremos para venderte", "Personas reales, en español o en inglés"],
      },
    ],
  },

  tariffs: {
    title: "Tarifas",
    lead: "Esto es lo que pagarías cada mes, con todos los impuestos incluidos.",
    illustrative: "Precios ilustrativos. No son una oferta.",
    illustrativeTag: "Precio ilustrativo",
    usageLegend: "¿Cuánta luz sueles gastar?",
    usage: {
      bajo: { label: "Bajo", hint: "Poco tiempo en casa" },
      medio: { label: "Medio", hint: "Uso normal" },
      alto: { label: "Alto", hint: "Calefacción o aire eléctricos" },
    },
    usageKwh: "{kwh} kWh al mes",
    taxToggle: "Precios por unidad con impuestos",
    taxOnNote: "Con IVA ({vat} %) e impuesto eléctrico ({tax} %).",
    taxOffNote: "Sin IVA ni impuesto eléctrico.",
    unitPricesTitle: "Precios por unidad",
    estimateLabel: "Estimación al mes",
    estimateValue: "≈ {amount}/mes",
    estimateTax: "IVA e impuesto eléctrico incluidos",
    assumptions: "Calculado con {power} kW de potencia, consumo {usage} ({kwh} kWh al mes), {days} días y alquiler del contador ({meter} al mes).",
    rateEnergy: "Energía",
    ratePower1: "Potencia P1",
    ratePower2: "Potencia P2",
    unitKwh: "€/kWh",
    unitKwDay: "€/kW día",
    badges: ["Sin permanencia", "Sin cortes en el cambio", "Sin servicios añadidos"],
    fixed: "Precio fijo {months} meses",
    reviewable: "Precio revisable con aviso",
    choose: "Elegir tarifa",
    soon: "Próximamente",
    footnote: "Sin descuentos de bienvenida, sin cuentas atrás y sin créditos promocionales. El precio que ves es el que pagas.",
  },

  bill: {
    title: "Tu factura, explicada",
    lead: "Toca los números de esta factura de ejemplo y te contamos qué es cada cosa.",
    sampleTag: "Factura de ejemplo · ilustrativa",
    brand: "Outfox Energía",
    period: "Periodo de {days} días · {kw} kW · {kwh} kWh",
    hint: "Toca un número para ver qué significa.",
    explainLabel: "Explicación",
    rows: {
      power: { name: "Potencia", detail: "{kw} kW × {days} días" },
      energy: { name: "Energía", detail: "{kwh} kWh consumidos" },
      taxes: { name: "Impuestos", detail: "Impuesto eléctrico e IVA" },
      meter: { name: "Alquiler del contador", detail: "Importe fijo del mes" },
      total: { name: "Total a pagar", detail: "Con todo incluido" },
    },
    hotspot: "{n}. {name}: ver qué significa",
    explain: {
      power: "Es lo que pagas por tener disponible tu potencia contratada, la uses o no. Se cobra cada día.",
      energy: "Es la electricidad que gastas de verdad, medida en kWh. Si gastas menos, pagas menos.",
      taxes: "Son el impuesto sobre la electricidad y el IVA. Ya están dentro del precio que te enseñamos.",
      meter: "Es lo que cuesta el contador que mide tu consumo. Es un importe pequeño y fijo cada mes.",
      total: "Es lo que pagas: todo lo anterior sumado. No hay otros cargos escondidos.",
    },
  },

  how: {
    title: "Cómo funciona",
    lead: "Tres pasos. De lo demás nos encargamos nosotros.",
    stepLabel: "Paso {n}",
    steps: [
      { title: "Elige tu tarifa", text: "Mira el precio con todo incluido y escoge la que mejor te encaje." },
      { title: "Danos tus datos (5 minutos)", text: "Con tu factura a mano o rellenándolo tú. Sin llamadas." },
      { title: "Nosotros hacemos el cambio", text: "Pedimos el cambio a tu distribuidora y te avisamos en cada paso." },
    ],
    assurancesLabel: "Lo que debes saber",
    assurances: ["No te quedas sin luz", "Sin coste"],
  },

  people: {
    title: "Personas reales",
    lead: "Si tienes una duda o algo no va bien, habla con una persona. En español o en inglés.",
    hoursTitle: "Horario de atención",
    hours: "De lunes a viernes, de 9:00 a 19:00 (hora peninsular).",
    languagesTitle: "Idiomas",
    languages: "Español e inglés.",
    emailTitle: "Correo",
    phoneTitle: "Teléfono",
    complaintsTitle: "Cómo reclamar",
    complaints: [
      "Escríbenos o llámanos y cuéntanos qué ha pasado.",
      "Te respondemos por escrito.",
      "Si no estás de acuerdo con la respuesta, puedes acudir a los servicios de consumo de tu comunidad autónoma.",
    ],
    scamTitle: "Ojo con las llamadas falsas",
    scam: "Si te llaman diciendo que son Outfox, no lo somos: nunca llamamos para vender.",
  },

  faq: {
    title: "Preguntas frecuentes",
    lead: "Lo que más nos preguntan.",
    items: [
      {
        q: "¿Qué es el CUPS y dónde lo encuentro?",
        a: "Es el código de tu punto de suministro, el «DNI» de tu conexión a la luz. Empieza por ES y tiene 20 o 22 caracteres. Lo encuentras en tu factura actual, junto a los datos del contrato.",
      },
      {
        q: "¿Cuánta potencia necesito?",
        a: "La potencia es lo máximo que puedes usar a la vez sin que salte el automático. Si es muy baja, saltará; si es muy alta, pagas cada día por algo que no usas. Una vivienda media suele ir bien con 4,6 kW; con cocina de inducción o calefacción eléctrica, a menudo hacen falta entre 5,75 y 6,9 kW. Te ayudamos a revisarla antes de contratar.",
      },
      {
        q: "¿Tengo permanencia?",
        a: "No. Puedes irte cuando quieras, sin penalización. Algunas tarifas tienen el precio fijo durante 12 meses, pero eso no te ata a nosotros.",
      },
      {
        q: "¿Qué pasa con mi bono social?",
        a: "El bono social solo se puede tener con las comercializadoras de referencia. Si te cambias a Outfox Energía, lo perderías. Si lo tienes, te lo recordamos antes de seguir y decides tú.",
      },
      {
        q: "Me han llamado diciendo que son de Outfox. ¿Es verdad?",
        a: "No. Nunca llamamos para vender. Si te llaman diciendo que son Outfox, cuelga y no des ningún dato. Y avísanos para que podamos hacer algo al respecto.",
      },
      {
        q: "¿Cuánto tarda el cambio?",
        a: "Depende de tu distribuidora y suele llevar unos días laborables. Nosotros pedimos el cambio por ti y te avisamos en cada paso. No te quedas sin luz en ningún momento.",
      },
    ],
  },

  footer: {
    label: "Más información",
    cookies: "Cookies",
    terms: "Condiciones",
    labelling: "Etiquetado de la electricidad",
    cnmc: "Comparador de la CNMC",
    soon: "Próximamente",
  },
};

const en = {
  nav: {
    label: "Main navigation",
    tariffs: "Tariffs",
    how: "How it works",
    help: "Help",
    openMenu: "Open the menu",
    closeMenu: "Close the menu",
    toTop: "Outfox Energía, back to the top",
  },

  heroCta: "See tariffs",
  heroSignupCta: "Start my sign-up",

  hero: {
    toggleLabel: "Time of day",
    morning: { label: "Morning", sub: "Clear price" },
    night: { label: "Night", sub: "No surprises" },
    morningAlt: "A charcoal farmhouse with solar panels in soft morning light",
    nightAlt: "The same house at dusk, with warm amber windows",
  },

  frustrations: {
    title: "What you tell us",
    lead: "This is what comes up most when we talk about switching supplier.",
    listLabel: "Things customers say",
    quotes: [
      "They put my price up when the offer ended.",
      "I don't understand my bill.",
      "Someone called me pretending to be my supplier.",
    ],
    reply: "That's why we do things differently.",
    replyFrom: "Outfox replies",
  },

  promises: {
    title: "Our promises",
    lead: "Three simple ideas, no small print.",
    items: [
      {
        title: "Lower bills",
        points: ["One price, no small print", "We help you pay only for the power you need"],
      },
      {
        title: "More control",
        points: ["Bills you can understand", "We tell you at every step of the switch"],
      },
      {
        title: "No hassle",
        points: ["We will never call you to sell to you", "Real people, in Spanish or English"],
      },
    ],
  },

  tariffs: {
    title: "Tariffs",
    lead: "This is what you would pay each month, with all taxes included.",
    illustrative: "Illustrative prices. This is not an offer.",
    illustrativeTag: "Illustrative price",
    usageLegend: "How much electricity do you use?",
    usage: {
      bajo: { label: "Low", hint: "Not much time at home" },
      medio: { label: "Medium", hint: "Normal use" },
      alto: { label: "High", hint: "Electric heating or air con" },
    },
    usageKwh: "{kwh} kWh a month",
    taxToggle: "Unit prices with taxes",
    taxOnNote: "With VAT ({vat}%) and electricity tax ({tax}%).",
    taxOffNote: "Without VAT or electricity tax.",
    unitPricesTitle: "Unit prices",
    estimateLabel: "Estimate per month",
    estimateValue: "≈ {amount}/month",
    estimateTax: "VAT and electricity tax included",
    assumptions: "Worked out with {power} kW of power, {usage} use ({kwh} kWh a month), {days} days and meter rental ({meter} a month).",
    rateEnergy: "Energy",
    ratePower1: "Power P1",
    ratePower2: "Power P2",
    unitKwh: "€/kWh",
    unitKwDay: "€/kW day",
    badges: ["No lock-in", "No supply cuts when switching", "No add-on services"],
    fixed: "Fixed price {months} months",
    reviewable: "Price can change, with notice",
    choose: "Choose tariff",
    soon: "Coming soon",
    footnote: "No welcome discounts, no countdowns and no promotional credits. The price you see is the price you pay.",
  },

  bill: {
    title: "Your bill, explained",
    lead: "Tap the numbers on this sample bill and we'll tell you what each one is.",
    sampleTag: "Sample bill · illustrative",
    brand: "Outfox Energía",
    period: "{days}-day period · {kw} kW · {kwh} kWh",
    hint: "Tap a number to see what it means.",
    explainLabel: "Explanation",
    rows: {
      power: { name: "Power", detail: "{kw} kW × {days} days" },
      energy: { name: "Energy", detail: "{kwh} kWh used" },
      taxes: { name: "Taxes", detail: "Electricity tax and VAT" },
      meter: { name: "Meter rental", detail: "Fixed amount for the month" },
      total: { name: "Total to pay", detail: "Everything included" },
    },
    hotspot: "{n}. {name}: see what it means",
    explain: {
      power: "This is what you pay for having your contracted power available, whether you use it or not. It is charged every day.",
      energy: "This is the electricity you really use, measured in kWh. Use less and you pay less.",
      taxes: "These are the electricity tax and VAT. They are already inside the price we show you.",
      meter: "This is the cost of the meter that measures your use. It is a small, fixed amount each month.",
      total: "This is what you pay: everything above added up. There are no hidden charges.",
    },
  },

  how: {
    title: "How it works",
    lead: "Three steps. We take care of the rest.",
    stepLabel: "Step {n}",
    steps: [
      { title: "Choose your tariff", text: "See the all-in price and pick the one that suits you best." },
      { title: "Give us your details (5 minutes)", text: "With your bill to hand, or filling it in yourself. No phone calls." },
      { title: "We do the switch", text: "We ask your distributor for the change and tell you at every step." },
    ],
    assurancesLabel: "Good to know",
    assurances: ["You won't lose your power", "No cost to switch"],
  },

  people: {
    title: "Real people",
    lead: "If you have a question or something isn't right, talk to a person. In Spanish or English.",
    hoursTitle: "Opening hours",
    hours: "Monday to Friday, 9:00 to 19:00 (mainland Spain time).",
    languagesTitle: "Languages",
    languages: "Spanish and English.",
    emailTitle: "Email",
    phoneTitle: "Phone",
    complaintsTitle: "How to complain",
    complaints: [
      "Write or call us and tell us what happened.",
      "We reply in writing.",
      "If you don't agree with the reply, you can go to the consumer services of your region.",
    ],
    scamTitle: "Watch out for fake calls",
    scam: "If someone calls saying they are Outfox, they are not: we never call to sell.",
  },

  faq: {
    title: "Frequently asked questions",
    lead: "What people ask us most.",
    items: [
      {
        q: "What is the CUPS and where do I find it?",
        a: "It is the code of your supply point, like the ID number of your connection. It starts with ES and has 20 or 22 characters. You can find it on your current bill, next to the contract details.",
      },
      {
        q: "How much power do I need?",
        a: "Power is the most you can use at once before the trip switch goes. If it is too low it will trip; if it is too high you pay every day for something you don't use. An average home usually does well with 4.6 kW; with an induction hob or electric heating you often need 5.75 to 6.9 kW. We help you check it before you sign up.",
      },
      {
        q: "Is there a lock-in period?",
        a: "No. You can leave whenever you like, with no penalty. Some tariffs fix the price for 12 months, but that doesn't tie you to us.",
      },
      {
        q: "What happens to my bono social?",
        a: "The bono social can only be held with the reference suppliers. If you switch to Outfox Energía, you would lose it. If you have it, we remind you before you go on and you decide.",
      },
      {
        q: "Someone called saying they are from Outfox. Is that true?",
        a: "No. We never call to sell. If someone calls saying they are Outfox, hang up and don't give any details. And let us know so we can do something about it.",
      },
      {
        q: "How long does the switch take?",
        a: "It depends on your distributor and usually takes a few working days. We ask for the switch for you and tell you at every step. You never lose your power.",
      },
    ],
  },

  footer: {
    label: "More information",
    cookies: "Cookies",
    terms: "Terms",
    labelling: "Electricity labelling",
    cnmc: "CNMC comparison tool",
    soon: "Coming soon",
  },
};

export const landingMessages = { es, en };

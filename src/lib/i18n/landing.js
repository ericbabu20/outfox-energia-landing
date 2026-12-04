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
    bill: "Tu factura",
    help: "Ayuda",
    openMenu: "Abrir el menú",
    closeMenu: "Cerrar el menú",
    toTop: "Outfox Energía, ir al inicio",
  },

  heroCta: "Ver tarifas",
  heroSignupCta: "Empezar mi alta",

  util: {
    label: "Accesos rápidos",
    homes: "Hogares",
    business: "Negocios",
    soon: "Próximamente",
    help: "Ayuda",
  },

  account: {
    label: "Área cliente",
    soon: "El área de cliente estará disponible pronto.",
  },

  quote: {
    formLabel: "Calcula tu precio",
    label: "Código postal",
    placeholder: "Código postal",
    button: "Calcular mi precio",
    cupsLink: "¿Tienes tu factura a mano? Usa tu CUPS",
    signupLink: "Empezar mi alta",
    trust: "Más de {customers} clientes en Reino Unido · {rating}/5 en Trustpilot",
    errorRequired: "Escribe tu código postal.",
    errorFormat: "Escribe un código postal de 5 cifras, por ejemplo 28001.",
  },

  badges: {
    label: "Lo que te prometemos",
    items: [
      { id: "noLockIn", text: "Sin permanencia" },
      { id: "noCuts", text: "Sin cortes en el cambio" },
      { id: "freeSwitch", text: "Cambio gratis, lo gestionamos nosotros" },
      { id: "noSalesCalls", text: "Nunca te llamamos para vender" },
    ],
  },

  hero: {
    toggleLabel: "Momento del día",
    subhead: "Luz más barata y más simple. Sin letra pequeña.",
    morning: { label: "Mañana", sub: "Precio claro" },
    night: { label: "Noche", sub: "Sin sorpresas" },
    morningAlt: "Una casa de campo de color carbón con paneles solares, con la luz suave de la mañana",
    nightAlt: "La misma casa al anochecer, con las ventanas encendidas en tono ámbar",
  },

  // The second hero (prototype, ?hero=halden): bowl-glow hero in the Halden style. See features/hero/HaldenHero.jsx.
  haldenHero: {
    title: "Electricidad *clara*, sin letra pequeña para tu hogar en España",
    subhead: "Ves el precio con todos los impuestos incluidos antes de darte de alta.",
    trust: "Sin permanencia · Nunca te llamamos para vender",
    imageAlt: "Una familia tomando un café sentada en el suelo de un salón luminoso",
  },

  statement: {
    label: "Qué es Outfox Energía",
    text: "*Outfox Energía* es una comercializadora de luz\nque enseña el precio con impuestos incluidos,\nexplica cada línea de tu factura, te avisa antes\nde cualquier cambio y nunca te llama para venderte.",
  },

  frustrations: {
    title: "Lo que nos *contáis*",
    lead: "Lo que más se repite cuando hablamos de cambiar de compañía.",
    listLabel: "Frases de clientes",
    quotes: [
      "Me subieron el precio cuando acabó la oferta.",
      "No entiendo mi factura.",
      "Me llamaron haciéndose pasar por mi compañía.",
    ],
    reply: "Por eso hacemos las cosas *de otra forma*.",
    replyFrom: "Outfox responde",
  },

  promises: {
    title: "Lo que otras compañías *esconden*,\nnosotros lo ponemos *primero*.",
    imageAlt: "Una familia tomando un café sentada en el suelo de un salón luminoso",
    items: [
      {
        title: "Menos factura",
        points: ["Un precio, sin letra pequeña", "Te ayudamos a pagar solo la potencia que necesitas"],
      },
      {
        title: "Más control",
        points: [
          "Facturas con lecturas reales. Si es estimada, te lo decimos claramente.",
          "Si tu precio cambia, te avisamos con 30 días y te explicamos por qué.",
          "Te avisamos en cada paso del cambio",
        ],
      },
      {
        title: "Cero líos",
        points: ["Nunca te llamaremos para venderte", "Personas reales, en español o en inglés"],
      },
    ],
  },

  tariffs: {
    title: "Elige tu *tarifa*",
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
    tabsLabel: "Tipo de suministro",
    tabs: { power: "Luz", gas: "Gas", solar: "Solar" },
    tabSoon: "Próximamente",
    comingSoon: {
      gas: { title: "El gas llegará más adelante", text: "Hoy solo ofrecemos luz. Cuando tengamos gas lo verás aquí, con el mismo precio claro." },
      solar: { title: "La solar llegará más adelante", text: "Hoy solo ofrecemos luz. Cuando tengamos solar lo verás aquí, explicado sin letra pequeña." },
    },
    comingSoonBack: "Ver las tarifas de luz",
    recommended: "Recomendada para ti",
    recommendedWhy: {
      bajo: "Encaja con un consumo bajo.",
      medio: "Encaja con un uso normal.",
      alto: "Encaja con un consumo alto.",
    },
    tags: { fixed: "Precio fijo", reviewable: "Precio revisable", lowUse: "Poco consumo" },
    forWhoLabel: "Para quién es",
    contract: "Contratar",
    seeDetails: "Ver detalles",
    hideDetails: "Ocultar detalles",
    detailsTitle: "Qué incluye",
    cnmcLink: "Compara con el comparador oficial de la CNMC",
    quoteFor: "Precios ilustrativos para {province} ({postcode}).",
    quoteIslands: "En Canarias, Ceuta y Melilla los impuestos son distintos. Te los calculamos al contratar.",
    footnote: "Sin descuentos de bienvenida, sin cuentas atrás y sin créditos promocionales. El precio que ves es el que pagas.",
  },

  bill: {
    title: "Tu factura, *explicada*",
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
    title: "Cómo *funciona*",
    lead: "Tres pasos. De lo demás nos encargamos nosotros.",
    stepLabel: "Paso {n}",
    steps: [
      { title: "Elige tu tarifa", text: "Mira el precio con todo incluido y escoge la que mejor te encaje." },
      { title: "Danos tus datos (5 minutos)", text: "Con tu factura a mano o rellenándolo tú. Sin llamadas." },
      { title: "Nosotros hacemos el cambio", text: "Pedimos el cambio a tu distribuidora y te avisamos en cada paso." },
    ],
    assurancesLabel: "Lo que debes saber",
    assurances: ["No te quedas sin luz", "Sin coste"],
    confirmation: "Recibirás un resumen de tu contrato por email al momento. Nada se activa sin tu confirmación.",
  },

  people: {
    title: "Personas *reales*",
    lead: "Si tienes una duda o algo no va bien, habla con una persona. En español o en inglés.",
    hoursTitle: "Horario de atención",
    hours: "De lunes a viernes, de 9:00 a 20:00 (hora peninsular).",
    supportPromise: "Si el chat no lo resuelve, una persona real te responde en menos de 24 h.",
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
    title: "Preguntas *frecuentes*",
    lead: "Lo que más nos preguntan.",
    items: [
      {
        id: "cups",
        q: "¿Qué es el CUPS y dónde lo encuentro?",
        a: "Es el código de tu punto de suministro, el «DNI» de tu conexión a la luz. Empieza por ES y tiene 20 o 22 caracteres. Lo encuentras en tu factura actual, junto a los datos del contrato.",
      },
      {
        id: "power",
        q: "¿Cuánta potencia necesito?",
        a: "La potencia es lo máximo que puedes usar a la vez sin que salte el automático. Si es muy baja, saltará; si es muy alta, pagas cada día por algo que no usas. Una vivienda media suele ir bien con 4,6 kW; con cocina de inducción o calefacción eléctrica, a menudo hacen falta entre 5,75 y 6,9 kW. Te ayudamos a revisarla antes de contratar.",
      },
      {
        id: "lockin",
        q: "¿Tengo permanencia?",
        a: "No. Puedes irte cuando quieras, sin penalización. Algunas tarifas tienen el precio fijo durante 12 meses, pero eso no te ata a nosotros.",
      },
      {
        id: "bono",
        q: "¿Qué pasa con mi bono social?",
        a: "El bono social solo se puede tener con las comercializadoras de referencia. Si te cambias a Outfox Energía, lo perderías. Si lo tienes, te lo recordamos antes de seguir y decides tú.",
      },
      {
        id: "scam",
        q: "Me han llamado diciendo que son de Outfox. ¿Es verdad?",
        a: "No. Nunca llamamos para vender. Si te llaman diciendo que son Outfox, cuelga y no des ningún dato. Y avísanos para que podamos hacer algo al respecto.",
      },
      {
        id: "time",
        q: "¿Cuánto tarda el cambio?",
        a: "Depende de tu distribuidora y suele llevar unos días laborables. Nosotros pedimos el cambio por ti y te avisamos en cada paso. No te quedas sin luz en ningún momento.",
      },
    ],
  },

  reviews: {
    title: "Lo que dicen nuestros clientes en *Reino Unido*",
    lead: "Outfox Energy ya da servicio en Reino Unido. Esto es lo que cuentan.",
    listLabel: "Opiniones de clientes",
    prev: "Opinión anterior",
    next: "Opinión siguiente",
    illustrative: "Opinión de ejemplo",
    starsLabel: "{n} de 5 estrellas",
    position: "Opinión {n} de {total}",
    awardLabel: "Premio",
    award: "Uswitch Energy Awards 2026 – Overall Customer Satisfaction y Best Value for Money (Small Supplier)",
  },

  selfService: {
    title: "¿Qué *necesitas* hacer?",
    lead: "Elige lo que buscas y vamos a ello.",
    soon: "Próximamente",
    items: [
      { id: "signup", title: "Dar de alta la luz", text: "Para una casa nueva o un contrato nuevo." },
      { id: "switch", title: "Cambiarme a Outfox", text: "Nosotros lo gestionamos todo." },
      { id: "reading", title: "Enviar lectura", text: "Dinos lo que marca tu contador." },
      { id: "invoices", title: "Ver y descargar facturas", text: "Todas tus facturas en un solo sitio." },
      { id: "holder", title: "Cambiar titular", text: "Para poner el contrato a nombre de otra persona." },
      { id: "complaint", title: "Hacer una reclamación", text: "Cuéntanos qué ha pasado." },
    ],
  },

  app: {
    title: "Tu consumo, tus facturas y tus lecturas, *en tu bolsillo*.",
    lead: "La app de Outfox Energía.",
    soonBadge: "Próximamente en España",
    storesLabel: "Descarga de la app",
    appStore: "App Store",
    googlePlay: "Google Play",
    storeSoon: "{store}: próximamente",
    getOn: "Consíguela en",
    waitlistTitle: "Avísame cuando esté lista",
    waitlistLabel: "Tu correo electrónico",
    waitlistPlaceholder: "tu@correo.es",
    waitlistButton: "Avisadme",
    waitlistHelp: "Solo usaremos tu correo para avisarte de la app.",
    errorEmail: "Escribe un correo válido, por ejemplo nombre@correo.es.",
    thanks: "Anotado. Prototipo: de momento no guardamos tu correo.",
    mockAlt: "Pantalla de ejemplo de la app: consumo del mes y factura estimada",
    mock: { month: "Este mes", usage: "Consumo", bill: "Factura estimada", reading: "Enviar lectura" },
  },

  chat: {
    launcher: "¿Te ayudamos?",
    title: "¿Te ayudamos?",
    close: "Cerrar",
    lead: "Elige cómo quieres hablar con nosotros.",
    faqTitle: "Preguntas frecuentes",
    faqText: "Respuestas rápidas a lo que más nos preguntan.",
    chatTitle: "Chat",
    chatText: "El chat estará disponible pronto.",
    callTitle: "Llámanos",
    callHours: "L–V 9:00–20:00",
    promise: "Si el chat no lo resuelve, una persona real te responde en menos de 24 h.",
    bookTitle: "Reserva una llamada",
    bookText: "Tú eliges el día y la hora. Solo te llamamos entonces.",
    dayLabel: "Día",
    slotLabel: "Franja horaria",
    slots: { morning: "Mañana, de 9:00 a 13:00", afternoon: "Tarde, de 15:00 a 20:00" },
    bookButton: "Reservar",
    booked: "Anotado. Prototipo: de momento no se guarda la reserva.",
    change: "Cambiar",
  },

  finalCta: {
    title: "¿Listo para *pagar menos*?",
    text: "Calcula tu precio en 1 minuto.",
    button: "Calcular mi precio",
  },

  footer: {
    label: "Más información",
    columnsLabel: "Enlaces del pie de página",
    cookies: "Cookies",
    terms: "Condiciones generales",
    labelling: "Etiquetado de la electricidad",
    cnmc: "Comparador de la CNMC",
    soon: "Próximamente",
    rights: "© 2026 Outfox Energía",
    pricesNote: "Los precios de esta página son ilustrativos y no son una oferta.",
    columns: { tariffs: "Tarifas", help: "Ayuda", company: "Empresa", legal: "Legal" },
    links: {
      power: "Luz",
      gas: "Gas",
      solar: "Solar",
      seeTariffs: "Ver tarifas",
      faq: "Preguntas frecuentes",
      bill: "Tu factura, explicada",
      contact: "Contacto",
      complaints: "Cómo reclamar",
      how: "Cómo funciona",
      uk: "Outfox Energy, Reino Unido",
      notice: "Aviso legal",
      privacy: "Privacidad",
      cookies: "Cookies",
      terms: "Condiciones generales",
      complaintForms: "Hojas de reclamaciones",
      bono: "Información sobre el bono social",
      cnmc: "CNMC",
    },
    companyTitle: "Datos de la empresa",
    company: { name: "Razón social", nif: "CIF", address: "Domicilio", registry: "Registro Mercantil", retailer: "N.º de registro de comercializadora" },
  },
};

const en = {
  nav: {
    label: "Main navigation",
    tariffs: "Tariffs",
    how: "How it works",
    bill: "Your bill",
    help: "Help",
    openMenu: "Open the menu",
    closeMenu: "Close the menu",
    toTop: "Outfox Energía, back to the top",
  },

  heroCta: "See tariffs",
  heroSignupCta: "Start my sign-up",

  util: {
    label: "Quick links",
    homes: "Homes",
    business: "Business",
    soon: "Coming soon",
    help: "Help",
  },

  account: {
    label: "My account",
    soon: "The customer area will be available soon.",
  },

  quote: {
    formLabel: "Work out your price",
    label: "Postcode",
    placeholder: "Postcode",
    button: "Work out my price",
    cupsLink: "Have your bill to hand? Use your CUPS",
    signupLink: "Start my sign-up",
    trust: "More than {customers} customers in the UK · {rating}/5 on Trustpilot",
    errorRequired: "Enter your postcode.",
    errorFormat: "Enter a 5-digit postcode, for example 28001.",
  },

  badges: {
    label: "What we promise",
    items: [
      { id: "noLockIn", text: "No lock-in" },
      { id: "noCuts", text: "No supply cuts when switching" },
      { id: "freeSwitch", text: "Free switch, we handle it for you" },
      { id: "noSalesCalls", text: "We never call to sell" },
    ],
  },

  hero: {
    toggleLabel: "Time of day",
    subhead: "Cheaper, simpler electricity. No small print.",
    morning: { label: "Morning", sub: "Clear price" },
    night: { label: "Night", sub: "No surprises" },
    morningAlt: "A charcoal farmhouse with solar panels in soft morning light",
    nightAlt: "The same house at dusk, with warm amber windows",
  },

  haldenHero: {
    title: "*Clear* electricity, no small print for your home in Spain",
    subhead: "See the price with every tax included before you sign up.",
    trust: "No lock-in · We never call to sell",
    imageAlt: "A family sharing a coffee on the floor of a bright living room",
  },

  statement: {
    label: "What Outfox Energy is",
    text: "*Outfox Energy* is an electricity supplier\nthat shows the price with every tax included,\nexplains each line of your bill, warns you before\nany change and never calls you to sell.",
  },

  frustrations: {
    title: "What you *tell us*",
    lead: "What comes up most when we talk about switching supplier.",
    listLabel: "Things customers say",
    quotes: [
      "They put my price up when the offer ended.",
      "I don't understand my bill.",
      "Someone called me pretending to be my supplier.",
    ],
    reply: "That's why we do things *differently*.",
    replyFrom: "Outfox replies",
  },

  promises: {
    title: "What other companies *hide*,\nwe put *first*.",
    imageAlt: "A family sharing a coffee on the floor of a bright living room",
    items: [
      {
        title: "Lower bills",
        points: ["One price, no small print", "We help you pay only for the power you need"],
      },
      {
        title: "More control",
        points: [
          "Bills with real meter readings. If one is estimated, we say so clearly.",
          "If your price changes, we tell you 30 days ahead and explain why.",
          "We tell you at every step of the switch",
        ],
      },
      {
        title: "No hassle",
        points: ["We will never call you to sell to you", "Real people, in Spanish or English"],
      },
    ],
  },

  tariffs: {
    title: "Pick your *tariff*",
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
    tabsLabel: "Type of supply",
    tabs: { power: "Electricity", gas: "Gas", solar: "Solar" },
    tabSoon: "Coming soon",
    comingSoon: {
      gas: { title: "Gas is coming later", text: "Today we only offer electricity. When we have gas you will see it here, with the same clear price." },
      solar: { title: "Solar is coming later", text: "Today we only offer electricity. When we have solar you will see it here, explained with no small print." },
    },
    comingSoonBack: "See the electricity tariffs",
    recommended: "Recommended for you",
    recommendedWhy: {
      bajo: "A good fit for low use.",
      medio: "A good fit for normal use.",
      alto: "A good fit for high use.",
    },
    tags: { fixed: "Fixed price", reviewable: "Price can change", lowUse: "Low use" },
    forWhoLabel: "Who it is for",
    contract: "Sign up",
    seeDetails: "See details",
    hideDetails: "Hide details",
    detailsTitle: "What is included",
    cnmcLink: "Compare with the official CNMC comparison tool",
    quoteFor: "Illustrative prices for {province} ({postcode}).",
    quoteIslands: "In the Canary Islands, Ceuta and Melilla the taxes are different. We work them out when you sign up.",
    footnote: "No welcome discounts, no countdowns and no promotional credits. The price you see is the price you pay.",
  },

  bill: {
    title: "Your bill, *explained*",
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
    title: "How it *works*",
    lead: "Three steps. We take care of the rest.",
    stepLabel: "Step {n}",
    steps: [
      { title: "Choose your tariff", text: "See the all-in price and pick the one that suits you best." },
      { title: "Give us your details (5 minutes)", text: "With your bill to hand, or filling it in yourself. No phone calls." },
      { title: "We do the switch", text: "We ask your distributor for the change and tell you at every step." },
    ],
    assurancesLabel: "Good to know",
    assurances: ["You won't lose your power", "No cost to switch"],
    confirmation: "You will get a summary of your contract by email straight away. Nothing is switched on without your confirmation.",
  },

  people: {
    title: "*Real* people",
    lead: "If you have a question or something isn't right, talk to a person. In Spanish or English.",
    hoursTitle: "Opening hours",
    hours: "Monday to Friday, 9:00 to 20:00 (mainland Spain time).",
    supportPromise: "If the chat can't sort it out, a real person replies within 24 hours.",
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
    title: "Frequently asked *questions*",
    lead: "What people ask us most.",
    items: [
      {
        id: "cups",
        q: "What is the CUPS and where do I find it?",
        a: "It is the code of your supply point, like the ID number of your connection. It starts with ES and has 20 or 22 characters. You can find it on your current bill, next to the contract details.",
      },
      {
        id: "power",
        q: "How much power do I need?",
        a: "Power is the most you can use at once before the trip switch goes. If it is too low it will trip; if it is too high you pay every day for something you don't use. An average home usually does well with 4.6 kW; with an induction hob or electric heating you often need 5.75 to 6.9 kW. We help you check it before you sign up.",
      },
      {
        id: "lockin",
        q: "Is there a lock-in period?",
        a: "No. You can leave whenever you like, with no penalty. Some tariffs fix the price for 12 months, but that doesn't tie you to us.",
      },
      {
        id: "bono",
        q: "What happens to my bono social?",
        a: "The bono social can only be held with the reference suppliers. If you switch to Outfox Energía, you would lose it. If you have it, we remind you before you go on and you decide.",
      },
      {
        id: "scam",
        q: "Someone called saying they are from Outfox. Is that true?",
        a: "No. We never call to sell. If someone calls saying they are Outfox, hang up and don't give any details. And let us know so we can do something about it.",
      },
      {
        id: "time",
        q: "How long does the switch take?",
        a: "It depends on your distributor and usually takes a few working days. We ask for the switch for you and tell you at every step. You never lose your power.",
      },
    ],
  },

  reviews: {
    title: "What our customers in the *UK* say",
    lead: "Outfox Energy already supplies homes in the UK. This is what they tell us.",
    listLabel: "Customer reviews",
    prev: "Previous review",
    next: "Next review",
    illustrative: "Sample review",
    starsLabel: "{n} out of 5 stars",
    position: "Review {n} of {total}",
    awardLabel: "Award",
    award: "Uswitch Energy Awards 2026 – Overall Customer Satisfaction and Best Value for Money (Small Supplier)",
  },

  selfService: {
    title: "What do you *need* to do?",
    lead: "Pick what you are looking for and we'll get on with it.",
    soon: "Coming soon",
    items: [
      { id: "signup", title: "Set up your electricity", text: "For a new home or a new contract." },
      { id: "switch", title: "Switch to Outfox", text: "We take care of everything." },
      { id: "reading", title: "Send a meter reading", text: "Tell us what your meter shows." },
      { id: "invoices", title: "See and download bills", text: "All your bills in one place." },
      { id: "holder", title: "Change the account holder", text: "To put the contract in someone else's name." },
      { id: "complaint", title: "Make a complaint", text: "Tell us what happened." },
    ],
  },

  app: {
    title: "Your usage, your bills and your readings, *in your pocket*.",
    lead: "The Outfox Energía app.",
    soonBadge: "Coming soon to Spain",
    storesLabel: "Get the app",
    appStore: "App Store",
    googlePlay: "Google Play",
    storeSoon: "{store}: coming soon",
    getOn: "Get it on",
    waitlistTitle: "Tell me when it's ready",
    waitlistLabel: "Your email address",
    waitlistPlaceholder: "you@example.com",
    waitlistButton: "Notify me",
    waitlistHelp: "We will only use your email to tell you about the app.",
    errorEmail: "Enter a valid email, for example name@example.com.",
    thanks: "Noted. Prototype: for now we don't save your email.",
    mockAlt: "Sample app screen: this month's usage and estimated bill",
    mock: { month: "This month", usage: "Usage", bill: "Estimated bill", reading: "Send a reading" },
  },

  chat: {
    launcher: "Need a hand?",
    title: "Need a hand?",
    close: "Close",
    lead: "Choose how you'd like to talk to us.",
    faqTitle: "Frequently asked questions",
    faqText: "Quick answers to what people ask us most.",
    chatTitle: "Chat",
    chatText: "Chat will be available soon.",
    callTitle: "Call us",
    callHours: "Mon–Fri 9:00–20:00",
    promise: "If the chat can't sort it out, a real person replies within 24 hours.",
    bookTitle: "Book a call",
    bookText: "You choose the day and the time. We only call you then.",
    dayLabel: "Day",
    slotLabel: "Time slot",
    slots: { morning: "Morning, 9:00 to 13:00", afternoon: "Afternoon, 15:00 to 20:00" },
    bookButton: "Book",
    booked: "Noted. Prototype: for now the booking is not saved.",
    change: "Change",
  },

  finalCta: {
    title: "Ready to *pay less*?",
    text: "Work out your price in 1 minute.",
    button: "Work out my price",
  },

  footer: {
    label: "More information",
    columnsLabel: "Footer links",
    cookies: "Cookies",
    terms: "General terms",
    labelling: "Electricity labelling",
    cnmc: "CNMC comparison tool",
    soon: "Coming soon",
    rights: "© 2026 Outfox Energía",
    pricesNote: "The prices on this page are illustrative and are not an offer.",
    columns: { tariffs: "Tariffs", help: "Help", company: "Company", legal: "Legal" },
    links: {
      power: "Electricity",
      gas: "Gas",
      solar: "Solar",
      seeTariffs: "See tariffs",
      faq: "Frequently asked questions",
      bill: "Your bill, explained",
      contact: "Contact",
      complaints: "How to complain",
      how: "How it works",
      uk: "Outfox Energy, UK",
      notice: "Legal notice",
      privacy: "Privacy",
      cookies: "Cookies",
      terms: "General terms",
      complaintForms: "Complaint forms",
      bono: "Bono social information",
      cnmc: "CNMC",
    },
    companyTitle: "Company details",
    company: { name: "Company name", nif: "Tax ID (CIF)", address: "Registered address", registry: "Mercantile Registry", retailer: "Retailer registration no." },
  },
};

export const landingMessages = { es, en };

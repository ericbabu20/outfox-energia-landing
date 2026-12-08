/**
 * All the words of the brand home page, Spanish (default) and English.
 * To change a sentence, change it here; the layout lives in BrandHome.jsx and the look in site.css.
 *
 * Link keys (`href: "tariffs"`, ...) are turned into real addresses by `linkFor` in BrandHome.jsx.
 */

/** Example hourly wholesale prices (EUR/MWh) for the chart, 0h to 23h. EXAMPLE DATA, not real prices. */
export const hourlyPrices = [95, 88, 84, 82, 83, 90, 105, 118, 96, 62, 38, 22, 15, 12, 18, 35, 70, 110, 138, 145, 132, 118, 108, 100];

export const brandCopy = {
  es: {
    htmlLang: "es",
    metaTitle: "Outfox Energía · Luz y gas para tu casa, a precio claro",
    metaDescription:
      "Contrata luz y gas con Outfox Energía: tarifa indexada al mercado sin permanencia o precio fijo 12 meses. Cambio gratis y sin cortes.",
    skip: "Saltar al contenido",
    prebar: { text: "Próximamente en España. Calcula tu precio y te avisamos en cuanto abramos.", link: "Calcular" },
    logoLabel: "Outfox Energía, inicio",
    nav: {
      label: "Principal",
      menuLabel: "Menú",
      items: [
        { text: "Tarifas", href: "tariffs" },
        { text: "Cómo funciona", href: "how" },
        { text: "Preguntas", href: "faq" },
        { text: "Contacto", href: "contact" },
      ],
      account: "Área de cliente",
      cta: "Calcula tu precio",
      langLabel: "Idioma",
    },
    hero: {
      pill: "Próximamente en España",
      h1: "Energía a precio justo.",
      h1Accent: "Sin líos.",
      lede: "Luz y gas para tu casa con dos tarifas claras: indexada al precio real del mercado, sin permanencia, o un precio fijo durante 12 meses. Te cambiamos gratis y sin cortes.",
      trust: ["0 € por cambiarte", "Sin cortes de suministro", "Nosotros avisamos a tu compañía", "14 días para desistir"],
      bubble: ["¡Hola! 👋", "Cambiarte es gratis", "Sin cortes, palabra de zorro", "Tu precio en 2 minutos →"],
    },
    quote: {
      title: "Calcula tu precio en 2 minutos",
      postcode: "Código postal de tu casa",
      legend: "¿Qué quieres contratar?",
      options: { luz: "Luz", gas: "Gas", ambos: "Luz y gas" },
      cta: "Calcula tu precio →",
      hint: "Sin compromiso. Tardas 2 minutos y no te pedimos datos bancarios para ver tu precio.",
    },
    stats: [
      { value: "0 €", label: "por cambiarte de compañía" },
      { value: "2", label: "tarifas claras, para luz y para gas" },
      { value: "0,012", label: "€/kWh de gestión en la indexada, y nada más" },
      { value: "13:00", label: "cada día ves los precios de mañana" },
    ],
    tariffs: {
      eyebrow: "Nuestras tarifas",
      title: ["Dos tarifas. ", "Tú eliges."],
      lede: "Las mismas dos opciones para la luz y para el gas. Puedes combinarlas: por ejemplo, la luz indexada y el gas fijo.",
      indexed: {
        tag: "Nuestra favorita si puedes mover tu consumo",
        eyebrow: "Precio de mercado",
        name: "Fox Indexada",
        text: "Pagas la luz al precio real del mercado mayorista, hora a hora, más una gestión fija y transparente. Si usas la energía en las horas baratas, ahorras.",
        price: "≈ 58 €",
        unit: "/mes luz",
        ticks: [
          "Sin permanencia: te vas cuando quieras",
          "Gestión de solo 0,012 €/kWh sobre el precio de mercado",
          "Ves los precios de mañana cada día desde las 13:00",
        ],
        status: "Sin permanencia",
        cta: "Calcula tu precio",
      },
      fixed: {
        eyebrow: "Precio estable",
        name: "Fox Fija",
        text: "Un único precio por kWh, a todas horas, durante 12 meses. Sabes lo que pagas cada mes, pase lo que pase en el mercado.",
        price: "61 €",
        unit: "/mes luz",
        ticks: [
          "0,129 €/kWh fijo, día y noche",
          "Ideal si usas la energía a cualquier hora",
          "Al final de los 12 meses, tú decides: renovar o pasarte a la indexada",
        ],
        status: "Precio fijo 12 meses",
        cta: "Calcula tu precio",
      },
      footnote: "Hogar tipo: 2900 kWh de luz al año con 4,6 kW, y 8200 kWh de gas. IVA incluido.",
      footnoteLink: "Ver todos los precios y condiciones",
      notice: { title: "Precios provisionales", text: "Son precios de ejemplo mientras preparamos el lanzamiento. Antes de que firmes nada te enviaremos el precio definitivo." },
    },
    feature: {
      caption: "Ejemplo: precio mayorista de mañana, hora a hora (€/MWh)",
      chartLabel: "Gráfico de ejemplo: el precio es más bajo a mediodía y más alto por la tarde-noche",
      hint: "En verde, las 3 horas más baratas. Datos de ejemplo.",
      eyebrow: "Tarifa indexada",
      title: ["Sabes el precio de mañana ", "hoy."],
      lede: "Cada día, hacia las 13:00, el mercado mayorista publica el precio de cada hora del día siguiente. Te lo enseñamos en tu área de cliente para que pongas la lavadora, el lavavajillas o el coche eléctrico cuando la luz está más barata.",
      ticks: [
        "Las horas de sol suelen ser las más baratas gracias a la solar",
        "Pagas lo que cuesta la energía, sin margen escondido",
        "El precio puede subir o bajar: si prefieres tranquilidad, elige la fija",
      ],
      cta: "Quiero la indexada",
    },
    how: {
      eyebrow: "Cómo funciona",
      title: ["Cambiarte es ", "fácil."],
      lede: "Tú eliges la tarifa. Del papeleo nos encargamos nosotros, mientras tú descansas.",
      steps: [
        { title: "Calcula tu precio", text: "Con tu código postal y tu consumo te enseñamos lo que pagarías con cada tarifa, impuestos incluidos." },
        { title: "Contrata online", text: "Tu CUPS, tus datos y tu cuenta bancaria. Firmas con un código por SMS, sin papeles." },
        { title: "Nosotros hacemos el resto", text: "Hablamos con tu distribuidora y tu compañía actual. Sin cortes, sin obras y sin cambiar de contador." },
      ],
    },
    why: {
      eyebrow: "Por qué Outfox",
      title: ["Hecho para que ", "entiendas", " lo que pagas."],
      cards: [
        { icon: "price", title: "Precio transparente", text: "Te enseñamos cada parte de tu precio: energía, potencia, peajes e impuestos. Sin ofertas que caducan ni subidas por sorpresa." },
        { icon: "bolt", title: "Luz y gas juntos", text: "Una sola cuenta y una sola domiciliación. Y cada suministro con la tarifa que mejor te encaje." },
        { icon: "chat", title: "Atención de verdad", text: "Chat, email y redes. Nuestro asistente te responde al momento y, si hace falta, una persona del equipo." },
        { icon: "sun", title: "Placas solares", text: "¿Tienes autoconsumo? Te compensamos la energía que viertes a la red en cada factura (0,060 €/kWh)." },
        { icon: "account", title: "Tu área de cliente", text: "Facturas, consumo por horas, precios de mañana y tus datos, todo en un sitio." },
        { icon: "globe", title: "Experiencia en Reino Unido", text: "Outfox ya suministra energía a hogares en Reino Unido. Ahora traemos a España la misma forma de hacer las cosas." },
      ],
    },
    faq: {
      eyebrow: "Preguntas frecuentes",
      title: ["Lo que más nos ", "preguntan."],
      items: [
        {
          q: "¿Cómo me cambio a Outfox?",
          a: [
            "Calcula tu precio, elige tarifa y contrata online con tu CUPS, tu DNI o NIE y tu cuenta bancaria. Firmas con un código que te enviamos por SMS.",
            "Nosotros pedimos el cambio a tu distribuidora y tu contrato anterior se cierra solo el día que empiezas con Outfox. No tienes que llamar a tu compañía actual.",
          ],
        },
        {
          q: "¿Cómo funciona la tarifa indexada?",
          a: [
            "En la luz, pagas cada hora el precio del mercado mayorista (OMIE) más los peajes y cargos regulados y una gestión fija de Outfox por kWh. En el gas, el precio sigue el mercado ibérico del gas (MIBGAS) cada día.",
            "El precio puede subir o bajar. Si consumes en las horas más baratas, ahorras. No tiene permanencia.",
          ],
        },
        {
          q: "¿Me quedaré sin luz o sin gas durante el cambio?",
          a: ["No. El cambio es solo administrativo. La energía llega por la misma red, con el mismo contador y la misma distribuidora. No hay obras ni visitas."],
        },
        {
          q: "¿Hay permanencia?",
          a: [
            "La tarifa indexada no tiene permanencia. La tarifa fija dura 12 meses; las condiciones de baja anticipada están en las condiciones generales. En cualquier caso, tienes 14 días desde la firma para desistir sin coste.",
          ],
        },
        {
          q: "¿Cada cuánto me llega la factura?",
          a: ["La luz se factura cada mes con las lecturas reales de tu contador inteligente. Te la enviamos por email y la tienes siempre en tu área de cliente."],
        },
      ],
      more: "Ver todas las preguntas →",
    },
    cta: {
      title: "¿Cuánto pagarías con Outfox?",
      text: "Calcula tu precio ahora y te avisamos en cuanto abramos. Sin compromiso.",
      button: "Calcula tu precio →",
    },
    footer: {
      blurb: "Luz y gas para hogares en España. Precio indexado al mercado o precio fijo, sin líos.",
      soon: "Próximamente",
      soonShort: "pronto",
      columns: [
        {
          title: "Outfox",
          links: [
            { text: "Tarifas", href: "tariffs" },
            { text: "Contratar", href: "signup" },
            { text: "Preguntas frecuentes", href: "faq" },
            { text: "Contacto", href: "contact" },
            { text: "Área de cliente", href: "account" },
          ],
        },
        {
          title: "Ayuda",
          links: [
            { text: "Reclamaciones", href: "complaints" },
            { text: "Bono social", href: "bono" },
            { text: "Origen de la electricidad", href: "origin" },
            { text: "Averías y urgencias", href: "faults" },
            { text: "Comparador de ofertas CNMC", href: "cnmc", external: true },
          ],
        },
        {
          title: "Legal",
          links: [
            { text: "Aviso legal", href: "notice" },
            { text: "Privacidad", href: "privacy" },
            { text: "Cookies", href: "cookies" },
            { text: "Condiciones generales", href: "terms" },
            { text: "Desistimiento", href: "withdrawal" },
            { text: "Calidad de la atención", href: "quality" },
          ],
        },
      ],
      legal: "© 2026 EV-Parking S.L. · Outfox Energía es una marca de EV-Parking S.L.",
      miteco: "Comercializadora inscrita en el registro del MITECO:",
      mitecoPending: "nº pendiente",
    },
    chat: {
      label: "Chatea con nosotros",
      aria: "Abrir el chat",
      panelLabel: "Habla con nosotros",
      close: "Cerrar",
      hello: "¡Hola! 👋",
      weAre: "Somos Outfox Energía",
      note: "El chat abrirá en cuanto lancemos. Mientras, te atendemos aquí:",
      email: "Email",
      more: "Más formas de contactar",
      moreText: "Redes sociales, dirección y reclamaciones",
    },
  },

  en: {
    htmlLang: "en",
    metaTitle: "Outfox Energía · Electricity and gas for your home, clearly priced",
    metaDescription:
      "Electricity and gas from Outfox Energía: a market-indexed tariff with no contract length, or a price fixed for 12 months. Free switching, no interruptions.",
    skip: "Skip to content",
    prebar: { text: "Coming soon to Spain. Get your price and we’ll let you know as soon as we open.", link: "Get a quote" },
    logoLabel: "Outfox Energía, home",
    nav: {
      label: "Main",
      menuLabel: "Menu",
      items: [
        { text: "Tariffs", href: "tariffs" },
        { text: "How it works", href: "how" },
        { text: "FAQs", href: "faq" },
        { text: "Contact", href: "contact" },
      ],
      account: "My account",
      cta: "Get your price",
      langLabel: "Language",
    },
    hero: {
      pill: "Coming soon to Spain",
      h1: "Fairly priced energy.",
      h1Accent: "No hassle.",
      lede: "Electricity and gas for your home with two clear tariffs: indexed to the real market price with no contract length, or one fixed price for 12 months. We switch you for free, with no interruptions.",
      trust: ["€0 to switch", "No supply interruptions", "We tell your old supplier", "14 days to change your mind"],
      bubble: ["Hi there! 👋", "Switching is free", "No cut-offs, fox’s honour", "Your price in 2 minutes →"],
    },
    quote: {
      title: "Get your price in 2 minutes",
      postcode: "Your home postcode",
      legend: "What do you need?",
      options: { luz: "Electricity", gas: "Gas", ambos: "Both" },
      cta: "Get your price →",
      hint: "No commitment. It takes 2 minutes and we don’t ask for bank details to show your price.",
    },
    stats: [
      { value: "0 €", label: "to switch supplier" },
      { value: "2", label: "clear tariffs, for electricity and gas" },
      { value: "0.012", label: "€/kWh fee on indexed, and nothing else" },
      { value: "13:00", label: "every day you see tomorrow’s prices" },
    ],
    tariffs: {
      eyebrow: "Our tariffs",
      title: ["Two tariffs. ", "You choose."],
      lede: "The same two options for electricity and gas. Mix them if you like: indexed electricity and fixed gas, for example.",
      indexed: {
        tag: "Our pick if you can shift your usage",
        eyebrow: "Market price",
        name: "Fox Indexed",
        text: "You pay the real wholesale price, hour by hour, plus one fixed, transparent fee. Use energy in the cheap hours and you save.",
        price: "≈ €58",
        unit: "/month electricity",
        ticks: [
          "No contract length: leave whenever you like",
          "Just €0.012/kWh on top of the market price",
          "See tomorrow’s prices every day from 13:00",
        ],
        status: "No contract length",
        cta: "Get your price",
      },
      fixed: {
        eyebrow: "Steady price",
        name: "Fox Fixed",
        text: "One price per kWh, at every hour, for 12 months. You know what you’ll pay each month, whatever the market does.",
        price: "€61",
        unit: "/month electricity",
        ticks: [
          "€0.129/kWh, day and night",
          "Ideal if you use energy at any time of day",
          "After 12 months you choose: renew or move to indexed",
        ],
        status: "Price fixed for 12 months",
        cta: "Get your price",
      },
      footnote: "Typical home: 2,900 kWh of electricity a year with 4.6 kW, and 8,200 kWh of gas. VAT included.",
      footnoteLink: "See all prices and terms",
      notice: { title: "Provisional prices", text: "These are example prices while we prepare for launch. We’ll send you the final price before you sign anything." },
    },
    feature: {
      caption: "Example: tomorrow’s wholesale price, hour by hour (€/MWh)",
      chartLabel: "Example chart: the price is lowest around midday and highest in the evening",
      hint: "Green marks the 3 cheapest hours. Example data.",
      eyebrow: "Indexed tariff",
      title: ["Know tomorrow’s price ", "today."],
      lede: "Every day around 13:00 the wholesale market publishes the price for each hour of the next day. We show it in your account, so you can run the washing machine, dishwasher or electric car when power is cheapest.",
      ticks: [
        "Sunny hours are often cheapest thanks to solar",
        "You pay what energy costs, with no hidden margin",
        "Prices can go up or down: if you want certainty, pick fixed",
      ],
      cta: "I want indexed",
    },
    how: {
      eyebrow: "How it works",
      title: ["Switching is ", "easy."],
      lede: "You pick the tariff. We handle the paperwork while you put your feet up.",
      steps: [
        { title: "Get your price", text: "With your postcode and usage we show what you’d pay on each tariff, taxes included." },
        { title: "Sign up online", text: "Your CUPS, your details and your bank account. You sign with an SMS code, no paperwork." },
        { title: "We do the rest", text: "We deal with your network operator and old supplier. No interruptions, no works, no new meter." },
      ],
    },
    why: {
      eyebrow: "Why Outfox",
      title: ["Built so you ", "understand", " what you pay."],
      cards: [
        { icon: "price", title: "Transparent pricing", text: "We show every part of your price: energy, power, network charges and taxes. No expiring offers or surprise rises." },
        { icon: "bolt", title: "Electricity and gas together", text: "One account and one direct debit, with each fuel on the tariff that suits it best." },
        { icon: "chat", title: "Real help", text: "Chat, email and social. Our assistant answers straight away, and a person from the team when you need one." },
        { icon: "sun", title: "Solar panels", text: "Got solar? We credit the energy you export on every bill (€0.060/kWh)." },
        { icon: "account", title: "Your online account", text: "Bills, hourly usage, tomorrow’s prices and your details, all in one place." },
        { icon: "globe", title: "Proven in the UK", text: "Outfox already supplies energy to homes in the UK. Now we’re bringing the same approach to Spain." },
      ],
    },
    faq: {
      eyebrow: "FAQs",
      title: ["What people ", "ask us."],
      items: [
        {
          q: "How do I switch to Outfox?",
          a: [
            "Get your price, choose a tariff and sign up online with your CUPS, your DNI or NIE and your bank account. You sign with a code we text you.",
            "We ask your network operator for the switch, and your old contract closes automatically on the day you start with Outfox. You don’t need to call your current supplier.",
          ],
        },
        {
          q: "How does the indexed tariff work?",
          a: [
            "For electricity, each hour you pay the wholesale market price (OMIE) plus regulated network charges and a fixed Outfox fee per kWh. For gas, the price follows the Iberian gas market (MIBGAS) each day.",
            "The price can go up or down. Use energy in the cheapest hours and you save. There’s no contract length.",
          ],
        },
        {
          q: "Will my power or gas be cut off during the switch?",
          a: ["No. The switch is only administrative. Energy comes through the same network, the same meter and the same network operator. No works and no visits."],
        },
        {
          q: "Is there a minimum term?",
          a: [
            "The indexed tariff has no contract length. The fixed tariff lasts 12 months; the terms for leaving early are in the terms and conditions. Either way, you have 14 days from signing to cancel at no cost.",
          ],
        },
        {
          q: "How often will I get a bill?",
          a: ["Electricity is billed monthly using real readings from your smart meter. We email it to you and it’s always in your online account."],
        },
      ],
      more: "See all questions →",
    },
    cta: {
      title: "What would you pay with Outfox?",
      text: "Get your price now and we’ll tell you as soon as we open. No commitment.",
      button: "Get your price →",
    },
    footer: {
      blurb: "Electricity and gas for homes in Spain. A market-indexed or a fixed price, without the hassle.",
      soon: "Coming soon",
      soonShort: "soon",
      columns: [
        {
          title: "Outfox",
          links: [
            { text: "Tariffs", href: "tariffs" },
            { text: "Sign up", href: "signup" },
            { text: "FAQs", href: "faq" },
            { text: "Contact", href: "contact" },
            { text: "My account", href: "account" },
          ],
        },
        {
          title: "Help",
          links: [
            { text: "Complaints", href: "complaints" },
            { text: "Bono social", href: "bono" },
            { text: "Where our electricity comes from", href: "origin" },
            { text: "Faults and emergencies", href: "faults" },
            { text: "CNMC price comparison", href: "cnmc", external: true },
          ],
        },
        {
          title: "Legal",
          links: [
            { text: "Legal notice", href: "notice" },
            { text: "Privacy", href: "privacy" },
            { text: "Cookies", href: "cookies" },
            { text: "Terms and conditions", href: "terms" },
            { text: "Cancellation", href: "withdrawal" },
            { text: "Service quality", href: "quality" },
          ],
        },
      ],
      legal: "© 2026 EV-Parking S.L. · Outfox Energía is a brand of EV-Parking S.L.",
      miteco: "Supplier registered with MITECO:",
      mitecoPending: "no. pending",
    },
    chat: {
      label: "Chat with us",
      aria: "Open chat",
      panelLabel: "Talk to us",
      close: "Close",
      hello: "Hi there! 👋",
      weAre: "We’re Outfox Energía",
      note: "Chat opens as soon as we launch. Until then, we’re here:",
      email: "Email",
      more: "More ways to contact us",
      moreText: "Social media, address and complaints",
    },
  },
};

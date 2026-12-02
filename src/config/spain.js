/** Spanish provinces, keyed by the first two digits of their postcodes. */
export const provinces = [
  ["01", "Álava"], ["02", "Albacete"], ["03", "Alicante"], ["04", "Almería"], ["05", "Ávila"],
  ["06", "Badajoz"], ["07", "Illes Balears"], ["08", "Barcelona"], ["09", "Burgos"], ["10", "Cáceres"],
  ["11", "Cádiz"], ["12", "Castellón"], ["13", "Ciudad Real"], ["14", "Córdoba"], ["15", "A Coruña"],
  ["16", "Cuenca"], ["17", "Girona"], ["18", "Granada"], ["19", "Guadalajara"], ["20", "Gipuzkoa"],
  ["21", "Huelva"], ["22", "Huesca"], ["23", "Jaén"], ["24", "León"], ["25", "Lleida"],
  ["26", "La Rioja"], ["27", "Lugo"], ["28", "Madrid"], ["29", "Málaga"], ["30", "Murcia"],
  ["31", "Navarra"], ["32", "Ourense"], ["33", "Asturias"], ["34", "Palencia"], ["35", "Las Palmas"],
  ["36", "Pontevedra"], ["37", "Salamanca"], ["38", "Santa Cruz de Tenerife"], ["39", "Cantabria"], ["40", "Segovia"],
  ["41", "Sevilla"], ["42", "Soria"], ["43", "Tarragona"], ["44", "Teruel"], ["45", "Toledo"],
  ["46", "Valencia"], ["47", "Valladolid"], ["48", "Bizkaia"], ["49", "Zamora"], ["50", "Zaragoza"],
  ["51", "Ceuta"], ["52", "Melilla"],
].map(([code, name]) => ({ code, name }));

/** Road types as written on a Spanish bill. `en` is only a hint for English readers. */
export const roadTypes = [
  { id: "calle", es: "Calle", en: "Calle (street)" },
  { id: "avenida", es: "Avenida", en: "Avenida (avenue)" },
  { id: "plaza", es: "Plaza", en: "Plaza (square)" },
  { id: "paseo", es: "Paseo", en: "Paseo (promenade)" },
  { id: "camino", es: "Camino", en: "Camino (path)" },
  { id: "carretera", es: "Carretera", en: "Carretera (road)" },
  { id: "travesia", es: "Travesía", en: "Travesía (lane)" },
  { id: "ronda", es: "Ronda", en: "Ronda (ring road)" },
  { id: "urbanizacion", es: "Urbanización", en: "Urbanización (estate)" },
  { id: "otro", es: "Otro", en: "Otro (other)" },
];

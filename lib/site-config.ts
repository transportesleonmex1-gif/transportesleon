interface CityItem {
  slug: string;
  name: string;
  region: string;
  zona?: boolean;
  metaTitle?: string;
  intro: string;
  highlight: string;
  metaDescription: string;
}

interface RouteItem {
  slug: string;
  name: string;
  km: number;
  duration: string;
  metaTitle?: string;
  stateSlug?: string;
  zonas?: string;
  cargas?: string;
  intro: string;
  metaDescription: string;
}

export const siteConfig = {
  name: "Transportes León",
  shortName: "Transportes León",
  tagline: "Tu Solución En Movimiento",
  url: "https://www.transportesleonmx.com",
  domain: "transportesleonmx.com",
  ogImage: "/images/og-cover.jpg",
  ga4MeasurementId: "G-G0BF5NYZ41",
  indexNowKey: "7ad618834f2785d8f5e4989f2029924b",
  phone: "5561857646",
  phoneDisplay: "55 6185 7646",
  whatsapp: "525561857646",
  description:
    "Fletes foráneos desde CDMX y Edo. Méx. Flotilla de 1 a 30 toneladas. Servicio 24 horas, fletes urgentes. Cotiza ya.",
  social: {
    instagram: "https://www.instagram.com/transportesleonmx",
    facebook: "https://www.facebook.com/transportesleonmx",
    googleBusiness: "https://maps.app.goo.gl/QJrKA14hHSMMNcRR6",
  },
  address: {
    addressLocality: "Naucalpan de Juárez",
    addressRegion: "México",
    addressCountry: "MX",
  },
  cities: [
    {
      slug: "naucalpan",
      name: "Naucalpan de Juárez",
      region: "Estado de México",
      intro:
        "Naucalpan es nuestra base de operaciones. Damos servicio a colonias, parques industriales y zonas comerciales de todo el municipio, incluyendo Ciudad Satélite, Naucalpan Centro y las zonas industriales cercanas a la México-Toluca, con salida inmediata para fletes locales y foráneos.",
      highlight: "Base de operaciones y salida principal de la flotilla.",
      metaDescription: "Fletes locales y foráneos en Naucalpan de Juárez, Estado de México. Cotiza al 55 6185 7646, servicio 24 horas, 1 a 30 toneladas.",
    },
    {
      slug: "tlalnepantla",
      name: "Tlalnepantla de Baz",
      region: "Estado de México",
      intro:
        "En Tlalnepantla atendemos tanto la zona industrial de Vallejo-Tlalnepantla como los corredores comerciales cercanos al Periférico y la Autopista México-Querétaro. Es una de nuestras zonas con mayor frecuencia de fletes locales hacia CDMX y foráneos hacia el Bajío.",
      highlight: "Alta frecuencia de fletes hacia el corredor industrial del Bajío.",
      metaDescription: "Fletes locales y foráneos en Tlalnepantla de Baz, Estado de México. Cotiza al 55 6185 7646, servicio 24 horas, 1 a 30 toneladas.",
    },
    {
      slug: "atizapan",
      name: "Atizapán de Zaragoza",
      region: "Estado de México",
      intro:
        "En Atizapán de Zaragoza cubrimos tanto la zona urbana como los desarrollos industriales y comerciales cercanos a Lago de Guadalupe y la carretera a Toluca, con unidades disponibles para carga ligera y pesada.",
      highlight: "Cobertura desde Lago de Guadalupe hasta zona centro.",
      metaDescription: "Fletes locales y foráneos en Atizapán de Zaragoza, Estado de México. Cotiza al 55 6185 7646, servicio 24 horas, 1 a 30 toneladas.",
    },
    {
      slug: "tepotzotlan",
      name: "Tepotzotlán",
      region: "Estado de México",
      metaTitle: "Fletes en Tepotzotlán 24h | Cotiza Hoy",
      intro:
        "Tepotzotlán es punto estratégico de salida hacia el Bajío y el norte del país gracias a su cercanía con la autopista México-Querétaro. Damos servicio a parques industriales, bodegas logísticas y zona centro del municipio.",
      highlight: "Punto estratégico de salida hacia el Bajío y el norte.",
      metaDescription: "Fletes locales y foráneos en Tepotzotlán, Estado de México. Cotiza al 55 6185 7646, servicio 24 horas, 1 a 30 toneladas.",
    },
    {
      slug: "cuautitlan-izcalli",
      name: "Cuautitlán Izcalli",
      region: "Estado de México",
      intro:
        "En Cuautitlán Izcalli atendemos la importante zona industrial del municipio, con experiencia en carga para plantas manufactureras, centros de distribución y comercios ubicados sobre la vía José López Portillo y sus alrededores.",
      highlight: "Experiencia en carga industrial y centros de distribución.",
      metaDescription: "Fletes locales y foráneos en Cuautitlán Izcalli, Estado de México. Cotiza al 55 6185 7646, servicio 24 horas, 1 a 30 toneladas.",
    },
    {
      slug: "ciudad-de-mexico",
      name: "Ciudad de México",
      region: "CDMX",
      intro:
        "Cubrimos toda la Ciudad de México, desde alcaldías del norte como Azcapotzalco y Gustavo A. Madero hasta el poniente y sur de la ciudad. Es nuestro punto de conexión principal para fletes locales y el origen más común de nuestras rutas foráneas.",
      highlight: "Cobertura en todas las alcaldías y origen principal de rutas foráneas.",
      metaDescription: "Fletes locales y foráneos en Ciudad de México, CDMX. Cotiza al 55 6185 7646, servicio 24 horas, 1 a 30 toneladas.",
    },
    {
      slug: "coacalco",
      name: "Coacalco de Berriozábal",
      region: "Estado de México",
      intro:
        "En Coacalco de Berriozábal atendemos comercios, bodegas y zonas residenciales con acceso a la Vía López Portillo y la autopista México-Pachuca. Es un punto práctico de salida hacia el norte y el oriente del país, con unidades de carga ligera y pesada.",
      highlight: "Salida rápida hacia la México-Pachuca y la Vía López Portillo.",
      metaDescription: "Fletes locales y foráneos en Coacalco de Berriozábal, Estado de México. Cotiza al 55 6185 7646, servicio 24 horas, 1 a 30 toneladas.",
    },
    {
      slug: "ecatepec",
      name: "Ecatepec de Morelos",
      region: "Estado de México",
      intro:
        "En Ecatepec de Morelos cubrimos la zona industrial y comercial del municipio, incluyendo corredores como Xalostoc y la Vía Morelos, con acceso a la autopista México-Pachuca. Movemos mercancía de fábricas, bodegas y comercios hacia CDMX y destinos foráneos.",
      highlight: "Cobertura en zona industrial y corredores comerciales del municipio.",
      metaDescription: "Fletes locales y foráneos en Ecatepec de Morelos, Estado de México. Cotiza al 55 6185 7646, servicio 24 horas, 1 a 30 toneladas.",
    },
    {
      slug: "nezahualcoyotl",
      name: "Nezahualcóyotl",
      region: "Estado de México",
      intro:
        "En Nezahualcóyotl atendemos negocios, bodegas y comercios del oriente de la zona metropolitana, con salida hacia Puebla y el oriente del país. Damos servicio de carga ligera y pesada con unidad exclusiva para tu mercancía.",
      highlight: "Servicio en el oriente metropolitano con salida hacia Puebla.",
      metaDescription: "Fletes locales y foráneos en Nezahualcóyotl, Estado de México. Cotiza al 55 6185 7646, servicio 24 horas, 1 a 30 toneladas.",
    },
    {
      slug: "chimalhuacan",
      name: "Chimalhuacán",
      region: "Estado de México",
      intro:
        "En Chimalhuacán damos servicio a comercios, talleres y bodegas del oriente del Estado de México, con salida hacia Puebla y el oriente del país. Llevamos tu carga directo, sin transbordos, en la unidad que necesites.",
      highlight: "Fletes desde el oriente del Estado de México, con unidad exclusiva.",
      metaDescription: "Fletes locales y foráneos en Chimalhuacán, Estado de México. Cotiza al 55 6185 7646, servicio 24 horas, 1 a 30 toneladas.",
    },
    {
      slug: "nicolas-romero",
      name: "Nicolás Romero",
      region: "Estado de México",
      intro:
        "En Nicolás Romero atendemos negocios, bodegas y comercios del poniente de la zona metropolitana, cerca de Atizapán de Zaragoza y Cuautitlán Izcalli. Es una zona con buen acceso hacia el Bajío y el norte desde nuestra base en Naucalpan.",
      highlight: "Servicio en el poniente metropolitano, cerca de nuestra base en Naucalpan.",
      metaDescription: "Fletes locales y foráneos en Nicolás Romero, Estado de México. Cotiza al 55 6185 7646, servicio 24 horas, 1 a 30 toneladas.",
    },
    {
      slug: "tultitlan",
      name: "Tultitlán",
      region: "Estado de México",
      intro:
        "En Tultitlán cubrimos una zona de industria, bodegas y centros de distribución junto a Cuautitlán Izcalli y Coacalco, con acceso a la Vía López Portillo y a la autopista México-Querétaro. Movemos carga industrial y comercial con unidad exclusiva.",
      highlight: "Industria y bodegas con acceso a la México-Querétaro.",
      metaDescription: "Fletes locales y foráneos en Tultitlán, Estado de México. Cotiza al 55 6185 7646, servicio 24 horas, 1 a 30 toneladas.",
    },
    {
      slug: "tecamac",
      name: "Tecámac",
      region: "Estado de México",
      intro:
        "En Tecámac atendemos bodegas, parques logísticos y comercios del norte del Estado de México, sobre la autopista México-Pachuca y cerca del AIFA. Es una zona de crecimiento donde la carga completa hacia CDMX y destinos foráneos es cada vez más frecuente.",
      highlight: "Zona logística en crecimiento sobre la México-Pachuca.",
      metaDescription: "Fletes locales y foráneos en Tecámac, Estado de México. Cotiza al 55 6185 7646, servicio 24 horas, 1 a 30 toneladas.",
    },
    {
      slug: "huixquilucan",
      name: "Huixquilucan",
      region: "Estado de México",
      intro:
        "En Huixquilucan atendemos comercios, obras y negocios de la zona de Interlomas y alrededores, vecina de Naucalpan. Movemos materiales, mobiliario comercial y mercancía con unidad exclusiva, hacia CDMX y destinos foráneos.",
      highlight: "Comercio y construcción, junto a nuestra base en Naucalpan.",
      metaDescription: "Fletes locales y foráneos en Huixquilucan, Estado de México. Cotiza al 55 6185 7646, servicio 24 horas, 1 a 30 toneladas.",
    },
    {
      slug: "ciudad-satelite",
      name: "Ciudad Satélite",
      region: "Estado de México",
      zona: true,
      intro:
        "Ciudad Satélite está junto a nuestra base en Naucalpan, con acceso por el Periférico y la avenida Manuel Ávila Camacho. Movemos mercancía de comercios y oficinas, equipo, mobiliario de negocio y material de obra con unidad exclusiva, y llegamos en poco tiempo porque salimos desde la zona.",
      highlight: "Salida desde Naucalpan, a minutos de Satélite.",
      metaDescription: "Fletes en Ciudad Satélite. Carga completa con unidad exclusiva, sin paquetería ni mudanzas. Cotiza al 55 6185 7646, servicio 24 horas, 1 a 30 toneladas.",
    },
    {
      slug: "lomas-verdes",
      name: "Lomas Verdes",
      region: "Estado de México",
      zona: true,
      intro:
        "En Lomas Verdes atendemos comercios, oficinas y obras, con acceso por el Periférico y por la avenida Lomas Verdes. Al estar cerca de nuestra base en Naucalpan, el flete local sale rápido. Coordinamos horarios de entrada y maniobra para zonas con calles angostas o pendientes.",
      highlight: "Flete local rápido desde nuestra base en Naucalpan.",
      metaDescription: "Fletes en Lomas Verdes. Carga completa con unidad exclusiva, sin paquetería ni mudanzas. Cotiza al 55 6185 7646, servicio 24 horas, 1 a 30 toneladas.",
    },
    {
      slug: "polanco",
      name: "Polanco",
      region: "CDMX",
      zona: true,
      intro:
        "En Polanco movemos carga completa para negocios: mobiliario de oficina, equipo, mercancía de tiendas y restaurantes, y material de obra o remodelación. No hacemos mudanzas ni paquetería. Cada viaje usa una unidad exclusiva, y se coordina el horario de carga y descarga con anticipación.",
      highlight: "Carga completa para oficinas, comercios y restaurantes.",
      metaDescription: "Fletes en Polanco. Carga completa con unidad exclusiva, sin paquetería ni mudanzas. Cotiza al 55 6185 7646, servicio 24 horas, 1 a 30 toneladas.",
    },
    {
      slug: "lomas-de-chapultepec",
      name: "Lomas de Chapultepec",
      region: "CDMX",
      zona: true,
      intro:
        "En Lomas de Chapultepec atendemos oficinas, comercios y proyectos de remodelación, con acceso por el Periférico y Paseo de la Reforma. Por ser una zona de calles residenciales, recomendamos definir con tiempo el horario y el punto de maniobra para elegir la unidad adecuada.",
      highlight: "Unidad exclusiva con horario y maniobra coordinados.",
      metaDescription: "Fletes en Lomas de Chapultepec. Carga completa con unidad exclusiva, sin paquetería ni mudanzas. Cotiza al 55 6185 7646, servicio 24 horas, 1 a 30 toneladas.",
    },
    {
      slug: "alce-blanco-naucalpan",
      name: "Zona industrial de Naucalpan (Alce Blanco)",
      region: "Estado de México",
      zona: true,
      intro:
        "La zona industrial de Naucalpan, incluyendo el fraccionamiento Alce Blanco, queda cerca de nuestra base. Atendemos fábricas, bodegas y talleres con carga paletizada, maquinaria ligera y mercancía de distribución, hacia CDMX y destinos foráneos, con salida en el mismo día cuando hay disponibilidad.",
      highlight: "Zona industrial a pocos minutos de nuestra base.",
      metaDescription: "Fletes en Zona industrial de Naucalpan (Alce Blanco). Carga completa con unidad exclusiva, sin paquetería ni mudanzas. Cotiza al 55 6185 7646, servicio 24 horas, 1 a 30 toneladas.",
    },
    {
      slug: "vallejo-industrial",
      name: "Zona industrial Vallejo",
      region: "CDMX",
      zona: true,
      intro:
        "La zona industrial de Vallejo, entre Azcapotzalco, Gustavo A. Madero y Tlalnepantla, concentra bodegas, fábricas y centros de distribución. Movemos carga paletizada y mercancía de planta a bodega, y hacia destinos foráneos, con unidades de 1 a 30 toneladas según el volumen.",
      highlight: "Bodegas y fábricas, con salida hacia el Bajío y el norte.",
      metaDescription: "Fletes en Zona industrial Vallejo. Carga completa con unidad exclusiva, sin paquetería ni mudanzas. Cotiza al 55 6185 7646, servicio 24 horas, 1 a 30 toneladas.",
    },
    {
      slug: "santa-fe",
      name: "Santa Fe",
      region: "CDMX",
      zona: true,
      intro:
        "En Santa Fe atendemos oficinas, centros comerciales y obras con carga completa y unidad exclusiva. Es una zona de torres y accesos controlados, por lo que conviene coordinar con anticipación el horario de entrada, el andén o punto de descarga y los requisitos de acceso del edificio.",
      highlight: "Carga para oficinas y comercios, con acceso coordinado.",
      metaDescription: "Fletes en Santa Fe. Carga completa con unidad exclusiva, sin paquetería ni mudanzas. Cotiza al 55 6185 7646, servicio 24 horas, 1 a 30 toneladas.",
    },
    {
      slug: "interlomas",
      name: "Interlomas",
      region: "Estado de México",
      zona: true,
      intro:
        "En Interlomas, en Huixquilucan, movemos mercancía de comercios, mobiliario de oficina y material de obra con unidad exclusiva. Es una zona con pendientes y calles que cambian de nivel, así que definimos con anticipación la unidad adecuada y el punto de maniobra.",
      highlight: "Unidad adecuada para zonas con pendientes.",
      metaDescription: "Fletes en Interlomas. Carga completa con unidad exclusiva, sin paquetería ni mudanzas. Cotiza al 55 6185 7646, servicio 24 horas, 1 a 30 toneladas.",
    },
    {
      slug: "nuevo-polanco",
      name: "Nuevo Polanco (Granada)",
      region: "CDMX",
      zona: true,
      intro:
        "En Nuevo Polanco y la zona de Granada atendemos oficinas, comercios y proyectos de obra. Movemos mobiliario de negocio, equipo y mercancía con carga completa y unidad exclusiva, y coordinamos horarios de carga y descarga con la administración del inmueble.",
      highlight: "Carga y descarga coordinadas con el inmueble.",
      metaDescription: "Fletes en Nuevo Polanco (Granada). Carga completa con unidad exclusiva, sin paquetería ni mudanzas. Cotiza al 55 6185 7646, servicio 24 horas, 1 a 30 toneladas.",
    },
    {
      slug: "echegaray-naucalpan",
      name: "Echegaray (Naucalpan)",
      region: "Estado de México",
      zona: true,
      intro:
        "Echegaray, en Naucalpan, concentra bodegas, comercios y oficinas junto al Periférico, cerca de nuestra base. Movemos carga paletizada, mercancía de distribución y equipo con unidad exclusiva, con salida rápida hacia CDMX y destinos foráneos.",
      highlight: "Bodegas y comercios a minutos de nuestra base.",
      metaDescription: "Fletes en Echegaray (Naucalpan). Carga completa con unidad exclusiva, sin paquetería ni mudanzas. Cotiza al 55 6185 7646, servicio 24 horas, 1 a 30 toneladas.",
    },
    {
      slug: "azcapotzalco",
      name: "Azcapotzalco",
      region: "CDMX",
      zona: true,
      intro:
        "En Azcapotzalco atendemos bodegas, talleres y comercios con carga completa y unidad exclusiva. Movemos carga paletizada, material y mercancía de distribución dentro de CDMX y hacia el Estado de México y destinos foráneos, con salida el mismo día cuando hay disponibilidad.",
      highlight: "Carga de bodega y taller con salida el mismo día.",
      metaDescription: "Fletes en Azcapotzalco. Carga completa con unidad exclusiva, sin paquetería ni mudanzas. Cotiza al 55 6185 7646, servicio 24 horas, 1 a 30 toneladas.",
    },
    {
      slug: "tecamachalco",
      name: "Tecamachalco",
      region: "Estado de México",
      zona: true,
      intro:
        "En Tecamachalco, entre Naucalpan y Huixquilucan, atendemos comercios, oficinas y proyectos de remodelación con acceso por el Periférico. Por ser una zona de calles residenciales, coordinamos horario y punto de maniobra para elegir la unidad correcta.",
      highlight: "Cerca de Naucalpan, con maniobra coordinada.",
      metaDescription: "Fletes en Tecamachalco. Carga completa con unidad exclusiva, sin paquetería ni mudanzas. Cotiza al 55 6185 7646, servicio 24 horas, 1 a 30 toneladas.",
    },
  ] as CityItem[],
  routes: [
    {
      slug: "queretaro",
      name: "Querétaro",
      km: 220,
      duration: "2 h 30 min aprox.",
      intro:
        "Transportamos carga foránea de CDMX y zona metro a Querétaro y su área metropolitana, incluyendo parques industriales y zona centro.",
      metaDescription: "Flete foráneo de CDMX a Querétaro (220 km). Unidades de 1 a 30 toneladas, servicio 24 horas. Cotiza al 55 6185 7646.",
    },
    {
      slug: "puebla",
      name: "Puebla",
      km: 130,
      duration: "1 h 45 min aprox.",
      intro:
        "Servicio de flete foráneo desde CDMX hacia Puebla capital y municipios cercanos, ideal para carga industrial y comercial.",
      metaDescription: "Flete foráneo de CDMX a Puebla (130 km). Unidades de 1 a 30 toneladas, servicio 24 horas. Cotiza al 55 6185 7646.",
    },
    {
      slug: "toluca",
      name: "Toluca",
      km: 65,
      duration: "1 hora aprox.",
      metaTitle: "Flete CDMX-Edomex a Toluca | Mismo Día",
      intro:
        "Ruta corta y frecuente desde CDMX, Naucalpan y cualquier punto del Estado de México hacia Toluca, perfecta para entregas same-day de materiales y mercancía.",
      metaDescription: "Flete foráneo de CDMX a Toluca (65 km). Unidades de 1 a 30 toneladas, servicio 24 horas. Cotiza al 55 6185 7646.",
    },
    {
      slug: "pachuca",
      name: "Pachuca",
      km: 90,
      duration: "1 h 15 min aprox.",
      intro:
        "Flete foráneo desde CDMX y Tepotzotlán hacia Pachuca, cubriendo zona industrial y centro de la ciudad.",
      metaDescription: "Flete foráneo de CDMX a Pachuca (90 km). Unidades de 1 a 30 toneladas, servicio 24 horas. Cotiza al 55 6185 7646.",
    },
    {
      slug: "cuernavaca",
      name: "Cuernavaca",
      km: 85,
      duration: "1 h 10 min aprox.",
      metaTitle: "Flete CDMX-Edomex a Cuernavaca, Morelos",
      intro:
        "Transporte de carga desde CDMX, Naucalpan y el Estado de México hacia Cuernavaca y zona metropolitana de Morelos.",
      metaDescription: "Flete foráneo de CDMX a Cuernavaca (85 km). Unidades de 1 a 30 toneladas, servicio 24 horas. Cotiza al 55 6185 7646.",
    },
    {
      slug: "oaxaca-centro",
      name: "Oaxaca Centro",
      km: 460,
      duration: "6 h 30 min aprox.",
      intro:
        "Flete foráneo de larga distancia desde CDMX hasta Oaxaca Centro, con unidades preparadas para viajes largos y carga asegurada.",
      metaDescription: "Flete foráneo de CDMX a Oaxaca Centro (460 km). Unidades de 1 a 30 toneladas, servicio 24 horas. Cotiza al 55 6185 7646.",
    },
    {
      slug: "acapulco",
      name: "Acapulco",
      km: 400,
      duration: "5 h 30 min aprox.",
      metaTitle: "Flete a Acapulco desde CDMX | 24h",
      intro:
        "Servicio de flete foráneo desde CDMX, Naucalpan y zona metro hacia Acapulco, con cobertura puntual en Acapulco Centro, Costera Miguel Alemán, Zona Dorada, Diamante y Puerto Marqués. Ideal para traslado de mercancía, equipo comercial, materiales de construcción y carga industrial que necesita llegar a Acapulco con operador de confianza y horario flexible las 24 horas.",
      metaDescription: "Flete foráneo de Naucalpan y CDMX a Acapulco (400 km). Unidades de 1 a 30 toneladas, servicio 24 horas. Cotiza al 55 6185 7646.",
    },
    {
      slug: "guadalajara",
      name: "Guadalajara",
      km: 540,
      duration: "6 h 30 min aprox.",
      metaTitle: "Flete CDMX a Guadalajara",
      intro:
        "Flete foráneo de larga distancia desde CDMX y Naucalpan hacia Guadalajara y su zona metropolitana, ideal para carga industrial, comercial y tecnológica que necesita conexión con el occidente del país.",
      metaDescription: "Flete foráneo de CDMX a Guadalajara (540 km). Unidades de 1 a 30 toneladas, servicio 24 horas. Cotiza al 55 6185 7646.",
    },
    {
      slug: "villahermosa",
      name: "Villahermosa",
      km: 860,
      duration: "10 h aprox.",
      metaTitle: "Flete CDMX a Villahermosa",
      intro:
        "Servicio de flete foráneo de larga distancia desde CDMX y Naucalpan hacia Villahermosa, Tabasco, ideal para carga comercial e industrial que necesita llegar al sureste del país.",
      metaDescription: "Flete foráneo de CDMX a Villahermosa (860 km). Unidades de 1 a 30 toneladas, servicio 24 horas. Cotiza al 55 6185 7646.",
    },
    {
      slug: "cancun",
      name: "Cancún",
      km: 1650,
      duration: "19 h aprox.",
      metaTitle: "Flete CDMX a Cancún",
      intro:
        "Flete foráneo de muy larga distancia desde CDMX y Naucalpan hacia Cancún, ideal para carga comercial, hotelera y de distribución que necesita llegar a la zona turística del Caribe mexicano.",
      metaDescription: "Flete foráneo de CDMX a Cancún (1,650 km). Unidades de 1 a 30 toneladas, servicio 24 horas. Cotiza al 55 6185 7646.",
    },
    {
      slug: "monterrey",
      name: "Monterrey",
      km: 900,
      duration: "10 h 30 min aprox.",
      metaTitle: "Flete CDMX a Monterrey",
      intro:
        "Servicio de flete foráneo de larga distancia desde CDMX y Naucalpan hacia Monterrey y su área metropolitana, con unidades preparadas para viajes largos, carga asegurada y facturación para empresas del corredor industrial regiomontano.",
      metaDescription: "Flete foráneo de CDMX a Monterrey (900 km). Unidades de 1 a 30 toneladas, servicio 24 horas. Cotiza al 55 6185 7646.",
    },
    {
      slug: "san-luis-potosi",
      name: "San Luis Potosí",
      km: 420,
      duration: "5 h aprox.",
      metaTitle: "Flete CDMX a San Luis Potosí",
      stateSlug: "san-luis-potosi",
      zonas: "Zona industrial de San Luis Potosí, Villa de Reyes, Soledad de Graciano Sánchez y centro de la ciudad.",
      cargas: "Autopartes, mercancía de manufactura, material de empaque, equipo industrial y carga comercial para el corredor logístico del Bajío y el norte.",
      intro:
        "Flete foráneo desde CDMX y Naucalpan hacia San Luis Potosí capital y su corredor industrial, punto de enlace entre el centro y el norte del país. Unidad exclusiva para tu carga, de puerta a puerta.",
      metaDescription: "Flete foráneo de CDMX a San Luis Potosí (420 km). Unidades de 1 a 30 toneladas, servicio 24 horas. Cotiza por WhatsApp o al 55 6185 7646.",
    },
    {
      slug: "chihuahua",
      name: "Chihuahua",
      km: 1450,
      duration: "16 h aprox.",
      metaTitle: "Flete CDMX a Chihuahua",
      stateSlug: "chihuahua",
      zonas: "Ciudad de Chihuahua, su zona industrial y maquiladora, y municipios cercanos.",
      cargas: "Insumos para maquiladoras, equipo industrial, mercancía comercial, materiales y carga general de larga distancia al norte del país.",
      intro:
        "Servicio de flete foráneo de muy larga distancia desde CDMX y Naucalpan hacia Chihuahua capital y su zona industrial, con unidad exclusiva que viaja sola, sin transbordos, hasta tu destino.",
      metaDescription: "Flete foráneo de CDMX a Chihuahua (1,450 km). Unidades de 1 a 30 toneladas, servicio 24 horas. Cotiza por WhatsApp o al 55 6185 7646.",
    },
    {
      slug: "veracruz",
      name: "Veracruz",
      km: 400,
      duration: "5 h aprox.",
      metaTitle: "Flete CDMX a Veracruz",
      stateSlug: "veracruz",
      zonas: "Puerto de Veracruz, Boca del Río, Xalapa, Córdoba, Orizaba y zonas industriales cercanas al puerto.",
      cargas: "Mercancía de comercio exterior, carga de distribución, refacciones, materiales y carga comercial e industrial hacia el Golfo de México.",
      intro:
        "Flete foráneo desde CDMX y Naucalpan hacia Veracruz puerto, Xalapa y la zona del Golfo, para empresas de comercio exterior, distribución y carga industrial que necesitan una unidad dedicada a su mercancía.",
      metaDescription: "Flete foráneo de CDMX a Veracruz (400 km). Unidades de 1 a 30 toneladas, servicio 24 horas. Cotiza por WhatsApp o al 55 6185 7646.",
    },
    {
      slug: "aguascalientes",
      name: "Aguascalientes",
      km: 480,
      duration: "6 h aprox.",
      metaTitle: "Flete CDMX a Aguascalientes",
      stateSlug: "aguascalientes",
      zonas: "Ciudad de Aguascalientes, parques industriales del corredor automotriz, zona de manufactura y centro.",
      cargas: "Autopartes, componentes de manufactura, mercancía comercial, equipo y materiales para la industria automotriz del Bajío.",
      intro:
        "Flete foráneo desde CDMX y Naucalpan hacia Aguascalientes y su zona industrial, con unidades preparadas para carga automotriz y de manufactura de mediano y largo trayecto.",
      metaDescription: "Flete foráneo de CDMX a Aguascalientes (480 km). Unidades de 1 a 30 toneladas, servicio 24 horas. Cotiza por WhatsApp o al 55 6185 7646.",
    },
    {
      slug: "merida",
      name: "Mérida",
      km: 1550,
      duration: "19 h aprox.",
      metaTitle: "Flete CDMX a Mérida, Yucatán",
      stateSlug: "yucatan",
      zonas: "Ciudad de Mérida, Umán, Kanasín, Progreso y su zona industrial.",
      cargas: "Mercancía comercial, materiales de construcción, equipo, insumos para hoteles y negocios, y carga general hacia la península de Yucatán.",
      intro:
        "Servicio de flete foráneo de larga distancia desde CDMX y Naucalpan hacia Mérida y la península de Yucatán, para comercio, distribución y carga industrial que necesita llegar al sureste con una unidad exclusiva.",
      metaDescription: "Flete foráneo de CDMX a Mérida, Yucatán (1,550 km). Unidades de 1 a 30 toneladas, servicio 24 horas. Cotiza por WhatsApp o al 55 6185 7646.",
    },
  ] as RouteItem[],
  states: [
    {
      slug: "jalisco",
      name: "Jalisco",
      capital: "Guadalajara",
      km: 540,
      intro:
        "Transportamos carga desde CDMX y zona metro hasta Guadalajara y su zona metropolitana, incluyendo parques industriales de El Salto y Zapopan. Ideal para mercancía industrial, ferretera y equipo comercial que necesita llegar al occidente del país.",
      industries: ["Manufactura", "Tecnología", "Comercio"],
      metaDescription: "Transporte de carga a Querétaro desde CDMX: Automotriz, Aeroespacial y Logística. Servicio 24h, 1 a 30 toneladas.",
    },
    {
      slug: "nuevo-leon",
      name: "Nuevo León",
      capital: "Monterrey",
      km: 900,
      intro:
        "Servicio de flete foráneo de larga distancia hacia Monterrey y su área metropolitana, con unidades preparadas para viajes largos, carga asegurada y facturación para empresas del corredor industrial regiomontano.",
      industries: ["Industria pesada", "Acero", "Manufactura"],
      metaDescription: "Transporte de carga a Nuevo León desde CDMX: Industria pesada, Acero y Manufactura. Servicio 24h, 1 a 30 toneladas.",
    },
    {
      slug: "queretaro",
      name: "Querétaro",
      capital: "Santiago de Querétaro",
      km: 220,
      intro:
        "Querétaro es uno de nuestros destinos foráneos más frecuentes por su cercanía con CDMX y su fuerte actividad industrial. Cubrimos parques industriales, zona Bernardo Quintana y municipios cercanos como El Marqués.",
      industries: ["Automotriz", "Aeroespacial", "Logística"],
      metaDescription: "Querétaro es uno de nuestros destinos foráneos más frecuentes por su cercanía con CDMX y su fuerte actividad industrial. Transporte de carga foráneo a.",
    },
    {
      slug: "guanajuato",
      name: "Guanajuato",
      capital: "Guanajuato",
      km: 360,
      intro:
        "Damos servicio a todo el corredor industrial del Bajío guanajuatense: León, Celaya, Irapuato y Silao, con experiencia en carga automotriz, de calzado y manufactura ligera.",
      industries: ["Automotriz", "Calzado", "Manufactura"],
      metaDescription: "Transporte de carga foráneo a Guanajuato desde CDMX. Atendemos los sectores de Automotriz, Calzado y Manufactura. Servicio 24 horas, 1 a 30 toneladas.",
    },
    {
      slug: "puebla",
      name: "Puebla",
      capital: "Puebla",
      km: 130,
      intro:
        "Flete foráneo frecuente desde CDMX hacia Puebla capital y su zona industrial, con rutas también hacia Cholula y municipios cercanos. Buena opción para carga comercial e industrial de corto trayecto.",
      industries: ["Automotriz", "Textil", "Comercio"],
      metaDescription: "Flete foráneo frecuente desde CDMX hacia Puebla capital y su zona industrial, con rutas también hacia Cholula y municipios cercanos. Transporte de carga.",
    },
    {
      slug: "michoacan",
      name: "Michoacán",
      capital: "Morelia",
      km: 310,
      intro:
        "Cubrimos Morelia y municipios agrícolas del estado, con experiencia especial en carga de productos del campo, insumos agrícolas y maquinaria para la región del Bajío michoacano.",
      industries: ["Agricultura", "Agroindustria", "Comercio"],
      metaDescription: "Transporte de carga a Michoacán desde CDMX: Agricultura, Agroindustria y Comercio. Servicio 24h, 1 a 30 toneladas.",
    },
    {
      slug: "veracruz",
      name: "Veracruz",
      capital: "Xalapa",
      km: 400,
      intro:
        "Servicio de carga hacia Veracruz puerto y Xalapa, ideal para mercancía relacionada con comercio exterior, distribución y carga industrial que se mueve entre el centro del país y el Golfo de México.",
      industries: ["Comercio exterior", "Petroquímica", "Agroindustria"],
      metaDescription: "Transporte de carga a Veracruz desde CDMX: Comercio exterior, Petroquímica y Agroindustria. Servicio 24h, 1 a 30 toneladas.",
    },
    {
      slug: "san-luis-potosi",
      name: "San Luis Potosí",
      capital: "San Luis Potosí",
      km: 420,
      intro:
        "Transportamos carga hacia el corredor industrial de San Luis Potosí, punto clave de conexión logística entre el centro y el norte de México, con experiencia en manufactura y distribución.",
      industries: ["Manufactura", "Logística", "Automotriz"],
      metaDescription: "Transporte de carga a San Luis Potosí desde CDMX: Manufactura, Logística y Automotriz. Servicio 24h, 1 a 30 toneladas.",
    },
    {
      slug: "aguascalientes",
      name: "Aguascalientes",
      capital: "Aguascalientes",
      km: 480,
      intro:
        "Servicio foráneo hacia Aguascalientes capital y su zona industrial, con unidades preparadas para carga automotriz y manufacturera de mediano y largo trayecto desde CDMX.",
      industries: ["Automotriz", "Manufactura"],
      metaDescription: "Transporte de carga foráneo a Aguascalientes desde CDMX. Atendemos los sectores de Automotriz y Manufactura. Servicio 24 horas, 1 a 30 toneladas.",
    },
    {
      slug: "estado-de-mexico",
      name: "Estado de México",
      capital: "Toluca",
      km: 65,
      intro:
        "El Estado de México es nuestra zona de mayor cobertura: desde Naucalpan y Tlalnepantla hasta Toluca y municipios industriales de todo el territorio mexiquense, con servicio local y foráneo el mismo día.",
      industries: ["Industria diversa", "Comercio", "Logística"],
      metaDescription: "Transporte de carga a Estado de México desde CDMX: Industria diversa, Comercio y Logística. Servicio 24h, 1 a 30 toneladas.",
    },
    {
      slug: "morelos",
      name: "Morelos",
      capital: "Cuernavaca",
      km: 85,
      intro:
        "Cubrimos Cuernavaca y la zona metropolitana de Morelos, con rutas frecuentes desde CDMX ideales para carga comercial y distribución de mercancía.",
      industries: ["Comercio", "Turismo", "Agroindustria"],
      metaDescription: "Transporte de carga foráneo a Morelos desde CDMX. Atendemos los sectores de Comercio, Turismo y Agroindustria. Servicio 24 horas, 1 a 30 toneladas.",
    },
    {
      slug: "hidalgo",
      name: "Hidalgo",
      capital: "Pachuca",
      km: 90,
      intro:
        "Damos servicio a Pachuca y la zona industrial de Tepeji-Tula, con experiencia en carga de materiales de construcción, maquinaria y mercancía comercial desde CDMX y Tepotzotlán.",
      industries: ["Industria del cemento", "Manufactura", "Comercio"],
      metaDescription: "Transporte de carga a Hidalgo desde CDMX: Industria del cemento, Manufactura y Comercio. Servicio 24h, 1 a 30 toneladas.",
    },
    {
      slug: "oaxaca",
      name: "Oaxaca",
      capital: "Oaxaca de Juárez",
      km: 460,
      intro:
        "Flete foráneo de larga distancia hacia Oaxaca Centro, con unidades preparadas para viajes largos y carga asegurada, ideal para comercio y distribución hacia el sureste del país.",
      industries: ["Comercio", "Artesanías", "Agroindustria"],
      metaDescription: "Transporte de carga foráneo a Oaxaca desde CDMX. Atendemos los sectores de Comercio, Artesanías y Agroindustria. Servicio 24 horas, 1 a 30 toneladas.",
    },
    {
      slug: "guerrero",
      name: "Guerrero",
      capital: "Chilpancingo",
      km: 400,
      intro:
        "Cubrimos Acapulco, Chilpancingo y zona costera de Guerrero, con experiencia en traslado de mercancía comercial, equipo hotelero y materiales de construcción hacia la región.",
      industries: ["Turismo", "Comercio", "Construcción"],
      metaDescription: "Transporte de carga foráneo a Guerrero desde CDMX. Atendemos los sectores de Turismo, Comercio y Construcción. Servicio 24 horas, 1 a 30 toneladas.",
    },
    {
      slug: "tamaulipas",
      name: "Tamaulipas",
      capital: "Ciudad Victoria",
      km: 750,
      intro:
        "Servicio de larga distancia hacia Tamaulipas, con experiencia en carga industrial y de comercio exterior para empresas que operan hacia la frontera norte del país.",
      industries: ["Comercio exterior", "Industria maquiladora"],
      metaDescription: "Transporte de carga a Tamaulipas desde CDMX: Comercio exterior y Industria maquiladora. Servicio 24h, 1 a 30 toneladas.",
    },
    {
      slug: "coahuila",
      name: "Coahuila",
      capital: "Saltillo",
      km: 840,
      intro:
        "Flete foráneo de larga distancia hacia Saltillo y su corredor industrial automotriz, con unidades preparadas para viajes largos y carga asegurada durante todo el trayecto.",
      industries: ["Automotriz", "Industria pesada"],
      metaDescription: "Transporte de carga foráneo a Coahuila desde CDMX. Atendemos los sectores de Automotriz y Industria pesada. Servicio 24 horas, 1 a 30 toneladas.",
    },
    {
      slug: "chihuahua",
      name: "Chihuahua",
      capital: "Chihuahua",
      km: 1450,
      intro:
        "Cubrimos rutas de largo trayecto hacia Chihuahua capital, ideales para carga industrial y comercial que necesita conexión entre el centro del país y el norte.",
      industries: ["Industria maquiladora", "Manufactura"],
      metaDescription: "Transporte de carga foráneo a Chihuahua desde CDMX. Atendemos los sectores de Industria maquiladora y Manufactura. Servicio 24 horas, 1 a 30 toneladas.",
    },
    {
      slug: "sonora",
      name: "Sonora",
      capital: "Hermosillo",
      km: 1900,
      intro:
        "Servicio de flete foráneo de muy larga distancia hacia Hermosillo, pensado para empresas con necesidad de distribución nacional hasta el noroeste del país.",
      industries: ["Agroindustria", "Manufactura"],
      metaDescription: "Transporte de carga foráneo a Sonora desde CDMX. Atendemos los sectores de Agroindustria y Manufactura. Servicio 24 horas, 1 a 30 toneladas.",
    },
    {
      slug: "yucatan",
      name: "Yucatán",
      capital: "Mérida",
      km: 1550,
      intro:
        "Transportamos carga de larga distancia hacia Mérida, ideal para comercio, distribución y mercancía industrial que necesita llegar a la península de Yucatán.",
      industries: ["Comercio", "Turismo", "Industria henequenera"],
      metaDescription: "Transporte de carga a Yucatán desde CDMX: Comercio, Turismo y Industria henequenera. Servicio 24h, 1 a 30 toneladas.",
    },
    {
      slug: "quintana-roo",
      name: "Quintana Roo",
      capital: "Chetumal",
      km: 1650,
      intro:
        "Cubrimos rutas de largo trayecto hacia Quintana Roo, con experiencia en carga comercial y de equipo hotelero para la zona turística del Caribe mexicano.",
      industries: ["Turismo", "Comercio"],
      metaDescription: "Transporte de carga foráneo a Quintana Roo desde CDMX. Atendemos los sectores de Turismo y Comercio. Servicio 24 horas, 1 a 30 toneladas.",
    },
  ],
  servicios: [
    {
      slug: "flete-urgente",
      title: "Flete Urgente CDMX — Servicio Express 24 Horas",
      metaTitle: "Flete Urgente CDMX 24 Horas",
      badge: "Disponible ahora",
      metaDescription: "Flete urgente en CDMX y zona metropolitana, servicio 24 horas. Salida el mismo día. Unidades de 1 a 30 toneladas. Cotiza al 55 6185 7646.",
      intro:
        "Cuando la carga no puede esperar, ofrecemos servicio de flete urgente las 24 horas del día, los 7 días de la semana. Salimos el mismo día que cotizas, con unidades disponibles para carga local y foránea desde CDMX y zona metropolitana.",
      sections: [
        {
          heading: "¿Qué tan rápido pueden salir?",
          body: "Al cotizar por llamada o WhatsApp, confirmamos disponibilidad de unidad de inmediato. La salida depende de la unidad disponible en ese momento y tu ubicación, pero priorizamos los fletes urgentes sobre la programación regular.",
        },
        {
          heading: "¿Qué tipo de carga urgente atendemos?",
          body: "Carga comercial, industrial, refacciones, mercancía perecedera con manejo adecuado, y cualquier envío que requiera salida inmediata local o foránea.",
        },
        {
          heading: "Cobertura para fletes urgentes",
          body: "Local en CDMX, Naucalpan, Tlalnepantla, Atizapán, Tepotzotlán y Cuautitlán Izcalli, y foráneo urgente a cualquier estado de la República.",
        },
      ],
    },
    {
      slug: "cuanto-cuesta-un-flete",
      title: "¿Cuánto Cuesta un Flete? Factores que Afectan el Precio",
      metaTitle: "¿Cuánto Cuesta un Flete? Qué Define el Precio",
      badge: "Guía informativa",
      metaDescription: "¿Cuánto cuesta un flete? Qué define el precio: distancia, toneladas, tipo de unidad y urgencia. Cotiza gratis por WhatsApp o llamada.",
      intro:
        "El costo de un flete varía según varios factores, y no hay una tarifa única que aplique a todos los casos. Aquí te explicamos qué determina el precio final, para que sepas qué información tener a la mano al momento de cotizar.",
      sections: [
        {
          heading: "Distancia y ruta",
          body: "El kilometraje entre origen y destino es el factor más directo. Rutas con más tráfico, casetas o terracería también pueden influir en el tiempo y costo del servicio.",
        },
        {
          heading: "Tonelaje y volumen de carga",
          body: "No es lo mismo mover 500 kilos que 10 toneladas. El tipo de unidad necesaria (NP300, camión, torton o trailer) depende directamente de cuánto y qué tan voluminosa es tu carga.",
        },
        {
          heading: "Tipo de unidad requerida",
          body: "Una camioneta con redilas, una caja seca cerrada, o un trailer de 53 pies tienen costos operativos distintos, lo cual se refleja en la tarifa.",
        },
        {
          heading: "Urgencia del servicio",
          body: "Un flete programado con anticipación normalmente cuesta menos que uno urgente que requiere salida inmediata.",
        },
        {
          heading: "¿Por qué cuesta más que un envío de paquetería?",
          body: "Nuestro servicio es de carga única y exclusiva: tu mercancía viaja sola en la unidad, sin compartir espacio ni hacer escalas para entregar la carga de otros clientes. Esto cuesta más que un envío consolidado o de paquetería (donde el costo se reparte entre varios clientes en el mismo camión), pero a cambio obtienes un servicio directo, más rápido y con control total sobre tu envío de principio a fin.",
        },
        {
          heading: "¿Cómo obtengo un precio exacto?",
          body: "Contáctanos por llamada o WhatsApp con origen, destino, tipo de carga y volumen aproximado, y te damos una cotización exacta sin compromiso.",
        },
      ],
    },
    {
      slug: "tipos-de-camiones-de-carga",
      title: "Tipos de Camiones de Carga: Cuál Elegir Según tu Mercancía",
      metaTitle: "Tipos de Camiones de Carga",
      badge: "Guía informativa",
      metaDescription: "Guía de tipos de camiones de carga: NP300, camioneta F350, camión caja seca, torton y trailer 53 pies. Compara capacidades y usos.",
      intro:
        "Elegir la unidad correcta depende del volumen, peso y tipo de mercancía que necesitas transportar. Aquí te explicamos las diferencias entre cada tipo de unidad de nuestra flotilla, para que sepas cuál es la ideal para tu carga.",
      sections: [
        {
          heading: "NP300 Redilas — hasta 1.3 toneladas",
          body: "Ideal para carga ligera, artículos individuales, mercancía comercial de bajo volumen y entregas rápidas locales.",
        },
        {
          heading: "NP300 Caja Seca — hasta 1 tonelada",
          body: "Igual capacidad que la de redilas, pero con caja cerrada para mercancía que requiere protección contra clima y polvo.",
        },
        {
          heading: "Ford F350 Caja Seca — hasta 3.5 toneladas",
          body: "Un paso arriba en capacidad, ideal para carga mediana que ya no cabe en una camioneta pero no requiere un camión completo.",
        },
        {
          heading: "Camión Caja Seca — hasta 10 toneladas",
          body: "Para mercancía comercial e industrial de mayor volumen que necesita protección total durante el trayecto.",
        },
        {
          heading: "Torton Caja Seca — hasta 10 toneladas",
          body: "Nuestra unidad de mayor tamaño en caja rígida, ideal para carga voluminosa que requiere más espacio interior.",
        },
        {
          heading: "Trailer 53 Pies — hasta 30 toneladas",
          body: "Para carga completa (FTL) de gran volumen y trayectos largos, ideal para distribución industrial y comercial a gran escala.",
        },
      ],
    },
    {
      slug: "transporte-de-carga-empresas",
      title: "Transporte de Carga para Empresas",
      metaTitle: "Transporte de Carga para Empresas",
      badge: "Servicio B2B",
      metaDescription: "Transporte de carga para empresas en CDMX y todo México. Facturación, flotilla de 1 a 30 toneladas, cobertura nacional. Cotiza tu contrato.",
      intro:
        "Ofrecemos transporte de carga para empresas que necesitan un proveedor logístico confiable, ya sea para envíos ocasionales o como parte de su operación recurrente de distribución. Facturamos para personas morales y físicas con actividad empresarial.",
      sections: [
        {
          heading: "Facturación para tu empresa",
          body: "Emitimos factura para que puedas deducir el gasto de transporte dentro de tu operación, sin trámites complicados.",
        },
        {
          heading: "Flotilla según tu volumen de operación",
          body: "Desde camionetas para entregas pequeñas hasta trailer de 53 pies para carga completa, ajustamos la unidad a las necesidades reales de tu empresa.",
        },
        {
          heading: "Cobertura nacional",
          body: "Ya sea que distribuyas dentro de la zona metropolitana o necesites enviar mercancía a otros estados, cubrimos rutas locales y foráneas en toda la República.",
        },
        {
          heading: "Atención directa",
          body: "Cotiza y coordina tus envíos por llamada o WhatsApp, sin intermediarios ni plataformas complicadas.",
        },
      ],
    },
  ],
  desdeQueretaro: [
    {
      slug: "leon",
      name: "León",
      km: 115,
      duration: "1 h 30 min aprox.",
      metaTitle: "Flete Querétaro a León",
      intro:
        "León es uno de los destinos más frecuentes desde Querétaro por su cercanía y fuerte actividad en calzado, curtiduría y manufactura automotriz.",
      metaDescription: "Flete foráneo de Querétaro a León (115 km). Unidades de 1 a 30 toneladas, servicio 24 horas. Cotiza al 55 6185 7646.",
    },
    {
      slug: "san-luis-potosi",
      name: "San Luis Potosí",
      km: 200,
      duration: "2 h 30 min aprox.",
      metaTitle: "Flete Querétaro a San Luis Potosí",
      intro:
        "San Luis Potosí es un hub logístico clave del centro-norte del país, con fuerte actividad industrial y de manufactura conectada directo desde Querétaro.",
      metaDescription: "Flete foráneo de Querétaro a San Luis Potosí (200 km). Unidades de 1 a 30 toneladas, servicio 24 horas. Cotiza al 55 6185 7646.",
    },
    {
      slug: "celaya",
      name: "Celaya",
      km: 90,
      duration: "1 hora aprox.",
      metaTitle: "Flete Querétaro a Celaya",
      intro:
        "Celaya está a un paso de Querétaro, dentro del mismo corredor industrial del Bajío, ideal para carga comercial e industrial de trayecto corto.",
      metaDescription: "Flete foráneo de Querétaro a Celaya (90 km). Unidades de 1 a 30 toneladas, servicio 24 horas. Cotiza al 55 6185 7646.",
    },
    {
      slug: "guadalajara",
      name: "Guadalajara",
      km: 330,
      duration: "3 h 45 min aprox.",
      metaTitle: "Flete Querétaro a Guadalajara",
      intro:
        "Guadalajara y su zona metropolitana son destino de alto valor comercial y tecnológico, con salida directa desde Querétaro sin necesidad de pasar por CDMX.",
      metaDescription: "Flete foráneo de Querétaro a Guadalajara (330 km). Unidades de 1 a 30 toneladas, servicio 24 horas. Cotiza al 55 6185 7646.",
    },
    {
      slug: "aguascalientes",
      name: "Aguascalientes",
      km: 230,
      duration: "2 h 30 min aprox.",
      metaTitle: "Flete Querétaro a Aguascalientes",
      intro:
        "Aguascalientes forma parte del corredor automotriz del centro del país, con conexión directa y rápida desde Querétaro.",
      metaDescription: "Flete foráneo de Querétaro a Aguascalientes (230 km). Unidades de 1 a 30 toneladas, servicio 24 horas. Cotiza al 55 6185 7646.",
    },
    {
      slug: "puebla",
      name: "Puebla",
      km: 310,
      duration: "3 h 30 min aprox.",
      metaTitle: "Flete Querétaro a Puebla",
      intro:
        "Flete foráneo desde Querétaro hacia Puebla capital y su zona industrial, ideal para carga comercial que conecta el Bajío con el centro-sur del país.",
      metaDescription: "Flete foráneo de Querétaro a Puebla (310 km). Unidades de 1 a 30 toneladas, servicio 24 horas. Cotiza al 55 6185 7646.",
    },
    {
      slug: "cuernavaca",
      name: "Cuernavaca",
      km: 250,
      duration: "2 h 45 min aprox.",
      metaTitle: "Flete Querétaro a Cuernavaca",
      intro:
        "Transportamos carga desde Querétaro hacia Cuernavaca y la zona metropolitana de Morelos, evitando el cruce innecesario por la Ciudad de México.",
      metaDescription: "Flete foráneo de Querétaro a Cuernavaca (250 km). Unidades de 1 a 30 toneladas, servicio 24 horas. Cotiza al 55 6185 7646.",
    },
    {
      slug: "veracruz",
      name: "Veracruz",
      km: 470,
      duration: "5 h 30 min aprox.",
      metaTitle: "Flete Querétaro a Veracruz",
      intro:
        "Servicio de carga desde Querétaro hacia el puerto de Veracruz, ideal para mercancía relacionada con comercio exterior y distribución hacia el Golfo de México.",
      metaDescription: "Flete foráneo de Querétaro a Veracruz (470 km). Unidades de 1 a 30 toneladas, servicio 24 horas. Cotiza al 55 6185 7646.",
    },
    {
      slug: "oaxaca",
      name: "Oaxaca",
      km: 600,
      duration: "7 horas aprox.",
      metaTitle: "Flete Querétaro a Oaxaca",
      intro:
        "Flete foráneo de larga distancia desde Querétaro hacia Oaxaca, con unidades preparadas para viajes largos y carga asegurada durante todo el trayecto.",
      metaDescription: "Flete foráneo de Querétaro a Oaxaca (600 km). Unidades de 1 a 30 toneladas, servicio 24 horas. Cotiza al 55 6185 7646.",
    },
    {
      slug: "acapulco",
      name: "Acapulco",
      km: 580,
      duration: "6 h 30 min aprox.",
      metaTitle: "Flete Querétaro a Acapulco",
      intro:
        "Transportamos carga desde Querétaro hacia Acapulco y la zona costera de Guerrero, ideal para mercancía comercial, hotelera y de distribución.",
      metaDescription: "Flete foráneo de Querétaro a Acapulco (580 km). Unidades de 1 a 30 toneladas, servicio 24 horas. Cotiza al 55 6185 7646.",
    },
    {
      slug: "monterrey",
      name: "Monterrey",
      km: 540,
      duration: "5 h 30 min aprox.",
      metaTitle: "Flete Querétaro a Monterrey",
      intro:
        "Flete foráneo desde Querétaro hacia Monterrey y su corredor industrial, con unidades preparadas para viajes largos y carga asegurada.",
      metaDescription: "Flete foráneo de Querétaro a Monterrey (540 km). Unidades de 1 a 30 toneladas, servicio 24 horas. Cotiza al 55 6185 7646.",
    },
    {
      slug: "saltillo",
      name: "Saltillo",
      km: 480,
      duration: "5 horas aprox.",
      metaTitle: "Flete Querétaro a Saltillo",
      intro:
        "Servicio de carga desde Querétaro hacia Saltillo y su corredor industrial automotriz, ideal para mercancía comercial e industrial de largo trayecto.",
      metaDescription: "Flete foráneo de Querétaro a Saltillo (480 km). Unidades de 1 a 30 toneladas, servicio 24 horas. Cotiza al 55 6185 7646.",
    },
    {
      slug: "torreon",
      name: "Torreón",
      km: 560,
      duration: "6 horas aprox.",
      metaTitle: "Flete Querétaro a Torreón",
      intro:
        "Transportamos carga desde Querétaro hacia Torreón y La Laguna, con unidades preparadas para viajes largos hacia el norte del país.",
      metaDescription: "Flete foráneo de Querétaro a Torreón (560 km). Unidades de 1 a 30 toneladas, servicio 24 horas. Cotiza al 55 6185 7646.",
    },
    {
      slug: "tampico",
      name: "Tampico",
      km: 480,
      duration: "5 h 30 min aprox.",
      metaTitle: "Flete Querétaro a Tampico",
      intro:
        "Flete foráneo desde Querétaro hacia Tampico, ideal para mercancía relacionada con comercio exterior y distribución hacia el noreste del Golfo de México.",
      metaDescription: "Flete foráneo de Querétaro a Tampico (480 km). Unidades de 1 a 30 toneladas, servicio 24 horas. Cotiza al 55 6185 7646.",
    },
    {
      slug: "chihuahua",
      name: "Chihuahua",
      km: 980,
      duration: "10 h 30 min aprox.",
      metaTitle: "Flete Querétaro a Chihuahua",
      intro:
        "Servicio de flete foráneo de muy larga distancia desde Querétaro hacia Chihuahua, pensado para empresas con necesidad de distribución hacia el norte del país.",
      metaDescription: "Flete foráneo de Querétaro a Chihuahua (980 km). Unidades de 1 a 30 toneladas, servicio 24 horas. Cotiza al 55 6185 7646.",
    },
  ],
  zonasTuristicas: [
    {
      slug: "valle-de-bravo",
      name: "Valle de Bravo",
      km: 150,
      duration: "2 horas aprox.",
      requiereFerry: false,
      metaTitle: "Flete a Valle de Bravo | Servicio Express",
      intro:
        "Valle de Bravo recibe mucho movimiento de casas de descanso y negocios turísticos los fines de semana, pero las paqueterías estándar suelen tardar días en llegar por ser una zona de menor volumen. Ofrecemos entrega directa y express sin esos tiempos de espera.",
      metaDescription: "Flete dedicado a Valle de Bravo desde CDMX y zona metropolitana (150 km). Servicio express directo. Cotiza al 55 6185 7646.",
    },
    {
      slug: "san-miguel-de-allende",
      name: "San Miguel de Allende",
      km: 280,
      duration: "3 h 15 min aprox.",
      requiereFerry: false,
      metaTitle: "Flete a San Miguel de Allende | Servicio Express",
      intro:
        "San Miguel de Allende tiene fuerte actividad turística y una gran comunidad extranjera, pero su ubicación fuera de las rutas principales de paquetería hace que los envíos estándar tarden más de lo esperado. Llegamos directo, sin escalas.",
      metaDescription: "Flete dedicado a San Miguel de Allende desde CDMX y zona metropolitana (280 km). Servicio express directo. Cotiza al 55 6185 7646.",
    },
    {
      slug: "zihuatanejo",
      name: "Zihuatanejo / Ixtapa",
      km: 600,
      duration: "7 horas aprox.",
      requiereFerry: false,
      metaTitle: "Flete a Zihuatanejo / Ixtapa | Servicio Express",
      intro:
        "Zihuatanejo e Ixtapa son destinos turísticos de la costa del Pacífico donde la cobertura de paquetería y consolidado es limitada. Ideal para mobiliario, equipo hotelero y mercancía comercial que necesita llegar sin depender de rutas de paquetería que no cubren bien la zona.",
      metaDescription: "Flete dedicado a Zihuatanejo / Ixtapa desde CDMX y zona metropolitana (600 km). Servicio express directo. Cotiza al 55 6185 7646.",
    },
    {
      slug: "puerto-escondido",
      name: "Puerto Escondido",
      km: 650,
      duration: "7 h 30 min aprox.",
      requiereFerry: false,
      metaTitle: "Flete a Puerto Escondido | Servicio Express",
      intro:
        "Puerto Escondido ha crecido muy rápido en los últimos años, más rápido de lo que la infraestructura de paquetería y consolidado ha podido cubrir. Ofrecemos servicio directo para negocios y hoteles que no pueden esperar los tiempos irregulares de paquetería en la zona.",
      metaDescription: "Flete dedicado a Puerto Escondido desde CDMX y zona metropolitana (650 km). Servicio express directo. Cotiza al 55 6185 7646.",
    },
    {
      slug: "puerto-vallarta",
      name: "Puerto Vallarta",
      km: 900,
      duration: "10 horas aprox.",
      requiereFerry: false,
      metaTitle: "Flete a Puerto Vallarta | Servicio Express",
      intro:
        "Puerto Vallarta es un destino turístico de gran movimiento comercial y hotelero. Aunque la ciudad sí tiene cobertura de paquetería, para carga voluminosa, mobiliario o equipo que no cabe en paquetería estándar, ofrecemos servicio de flete dedicado directo.",
      metaDescription: "Flete dedicado a Puerto Vallarta desde CDMX y zona metropolitana (900 km). Servicio express directo. Cotiza al 55 6185 7646.",
    },
    {
      slug: "sayulita",
      name: "Sayulita",
      km: 950,
      duration: "10 h 30 min aprox.",
      requiereFerry: false,
      metaTitle: "Flete a Sayulita | Servicio Express",
      intro:
        "Sayulita es un pueblo turístico pequeño donde la mayoría de las paqueterías grandes no entra directo o tarda considerablemente más que a Puerto Vallarta. Llevamos tu carga directo hasta el destino final, sin depender de centros de distribución regionales.",
      metaDescription: "Flete dedicado a Sayulita desde CDMX y zona metropolitana (950 km). Servicio express directo. Cotiza al 55 6185 7646.",
    },
    {
      slug: "los-cabos",
      name: "Los Cabos",
      km: 1700,
      duration: "18 horas aprox.",
      requiereFerry: false,
      metaTitle: "Flete a Los Cabos | Servicio Express",
      intro:
        "Los Cabos es un destino de alto valor comercial y hotelero, pero por su ubicación en la punta de la península, muchos envíos de paquetería estándar tardan considerablemente más o requieren varios trasbordos. Ofrecemos servicio directo de larga distancia.",
      metaDescription: "Flete dedicado a Los Cabos desde CDMX y zona metropolitana (1700 km). Servicio express directo. Cotiza al 55 6185 7646.",
    },
    {
      slug: "playa-del-carmen",
      name: "Playa del Carmen",
      km: 1700,
      duration: "18 horas aprox.",
      requiereFerry: false,
      metaTitle: "Flete a Playa del Carmen | Servicio Express",
      intro:
        "Playa del Carmen tiene fuerte demanda comercial y hotelera, y aunque cuenta con cobertura de paquetería, para carga de mayor volumen o mobiliario que no cabe en envíos estándar, ofrecemos flete dedicado directo desde CDMX y zona metropolitana.",
      metaDescription: "Flete dedicado a Playa del Carmen desde CDMX y zona metropolitana (1700 km). Servicio express directo. Cotiza al 55 6185 7646.",
    },
    {
      slug: "tulum",
      name: "Tulum",
      km: 1750,
      duration: "19 horas aprox.",
      requiereFerry: false,
      metaTitle: "Flete a Tulum | Servicio Express",
      intro:
        "Tulum ha tenido un crecimiento turístico y hotelero acelerado, y la infraestructura de paquetería y consolidado no siempre alcanza a cubrir la demanda de mobiliario, equipo y materiales que negocios y hoteles boutique necesitan recibir a tiempo.",
      metaDescription: "Flete dedicado a Tulum desde CDMX y zona metropolitana (1750 km). Servicio express directo. Cotiza al 55 6185 7646.",
    },
    {
      slug: "bacalar",
      name: "Bacalar",
      km: 1850,
      duration: "20 horas aprox.",
      requiereFerry: false,
      metaTitle: "Flete a Bacalar | Servicio Express",
      intro:
        "Bacalar es un destino turístico en crecimiento donde la cobertura de paquetería y consolidado es todavía muy limitada por tratarse de un municipio pequeño. Ofrecemos servicio de flete directo para negocios turísticos y hoteles de la zona.",
      metaDescription: "Flete dedicado a Bacalar desde CDMX y zona metropolitana (1850 km). Servicio express directo. Cotiza al 55 6185 7646.",
    },
    {
      slug: "isla-mujeres",
      name: "Isla Mujeres",
      km: 1650,
      duration: "18 horas aprox. + cruce en ferry desde Cancún",
      requiereFerry: true,
      metaTitle: "Flete a Isla Mujeres | Servicio Express",
      intro:
        "Isla Mujeres requiere cruzar en ferry desde Cancún, lo cual hace que muy pocas paqueterías ofrezcan servicio directo a la isla. Coordinamos el traslado completo, incluyendo el cruce en ferry, para que tu carga llegue directo sin que tengas que gestionar tú el cruce por separado.",
      metaDescription: "Flete dedicado a Isla Mujeres desde CDMX y zona metropolitana (1650 km). Incluye cruce en ferry. Servicio express directo. Cotiza al 55 6185 7646.",
    },
    {
      slug: "cozumel",
      name: "Cozumel",
      km: 1700,
      duration: "18 horas aprox. + cruce en ferry desde Playa del Carmen",
      requiereFerry: true,
      metaTitle: "Flete a Cozumel | Servicio Express",
      intro:
        "Cozumel requiere cruzar en ferry desde Playa del Carmen. Por esta logística adicional, la mayoría de las paqueterías estándar no cubre la isla de forma directa. Coordinamos el traslado completo, incluyendo el cruce en ferry.",
      metaDescription: "Flete dedicado a Cozumel desde CDMX y zona metropolitana (1700 km). Incluye cruce en ferry. Servicio express directo. Cotiza al 55 6185 7646.",
    },
    {
      slug: "holbox",
      name: "Holbox",
      km: 1750,
      duration: "19 horas aprox. + cruce en ferry desde Chiquilá",
      requiereFerry: true,
      metaTitle: "Flete a Holbox | Servicio Express",
      intro:
        "Holbox requiere cruzar en ferry desde Chiquilá, y al ser un destino pequeño y de difícil acceso vehicular, la cobertura de paquetería y consolidado prácticamente no existe. Coordinamos el traslado completo, incluyendo el cruce en ferry, directo hasta la isla.",
      metaDescription: "Flete dedicado a Holbox desde CDMX y zona metropolitana (1750 km). Incluye cruce en ferry. Servicio express directo. Cotiza al 55 6185 7646.",
    },
  ],
  retornos: [
    {
      slug: "puebla",
      name: "Puebla",
      km: 130,
      duration: "1 h 45 min aprox.",
      intro:
        "Si tienes carga en Puebla y necesitas enviarla a CDMX, Naucalpan, Tlalnepantla o cualquier punto de la zona metropolitana, contamos con unidades que hacen este trayecto de regreso con frecuencia y tarifa preferencial. Ideal para empresas de Puebla que distribuyen hacia el centro del país.",
      metaDescription: "Flete de Puebla a CDMX y zona metropolitana con tarifa preferencial. Unidades de 1 a 30 toneladas. Cotiza al 55 6185 7646.",
    },
    {
      slug: "queretaro",
      name: "Querétaro",
      km: 220,
      duration: "2 h 30 min aprox.",
      intro:
        "Transportamos carga de Querétaro hacia CDMX y la zona metropolitana (Naucalpan, Tlalnepantla, Atizapán) con tarifa preferencial por tratarse de un viaje de regreso. Buena opción para empresas del corredor industrial de Querétaro que necesitan distribuir hacia el centro del país.",
      metaDescription: "Flete de Querétaro a CDMX y zona metropolitana con tarifa preferencial. Unidades de 1 a 30 toneladas. Cotiza al 55 6185 7646.",
    },
    {
      slug: "oaxaca",
      name: "Oaxaca",
      km: 460,
      duration: "6 h 30 min aprox.",
      intro:
        "Si necesitas enviar carga desde Oaxaca hacia CDMX o la zona metropolitana, ofrecemos este trayecto de regreso con tarifa preferencial, unidades preparadas para viajes largos y carga asegurada durante todo el recorrido.",
      metaDescription: "Flete de Oaxaca a CDMX y zona metropolitana con tarifa preferencial. Unidades de 1 a 30 toneladas, carga asegurada. Cotiza al 55 6185 7646.",
    },
    {
      slug: "veracruz",
      name: "Veracruz",
      km: 400,
      duration: "5 horas aprox.",
      intro:
        "Cubrimos el trayecto de Veracruz hacia CDMX y la zona metropolitana con tarifa preferencial por ser viaje de regreso, ideal para empresas relacionadas con comercio exterior y distribución que necesitan mover mercancía desde el puerto hacia el centro del país.",
      metaDescription: "Flete de Veracruz a CDMX y zona metropolitana con tarifa preferencial. Unidades de 1 a 30 toneladas. Cotiza al 55 6185 7646.",
    },
    {
      slug: "acapulco",
      name: "Acapulco",
      km: 400,
      duration: "5 h 30 min aprox.",
      intro:
        "Transportamos carga de Acapulco hacia CDMX y la zona metropolitana con tarifa preferencial, disponible para empresas de comercio, turismo y distribución que necesitan enviar mercancía de regreso al centro del país.",
      metaDescription: "Flete de Acapulco a CDMX y zona metropolitana con tarifa preferencial. Unidades de 1 a 30 toneladas. Cotiza al 55 6185 7646.",
    },
  ],
  units: [
    {
      slug: "np300-redilas",
      name: "NP300 Redilas",
      type: "Pickup",
      capacity: "Hasta 1 tonelada",
      description:
        "Camioneta NP300 con plataforma de redilas, ideal para carga de materiales, ferretería y mercancía general. Disponible con o sin lona de protección.",
      image: "/images/np300-redilas.jpg",
    },
    {
      slug: "np300-caja-seca",
      name: "NP300 Caja Seca",
      type: "Pickup",
      capacity: "Hasta 1 tonelada",
      description:
        "Camioneta NP300 con caja seca cerrada, perfecta para mercancía que requiere protección total contra clima y polvo durante el traslado.",
      image: "/images/np300-caja-seca.jpg",
    },
    {
      slug: "torton-caja-seca",
      name: "Torton Caja Seca",
      type: "Torton",
      capacity: "Hasta 10 toneladas",
      description:
        "Camión torton con caja seca cerrada, nuestra unidad de mayor tamaño en caja rígida, ideal para carga voluminosa y de mayor volumen que requiere protección total contra clima y polvo.",
      image: "/images/torton-caja-seca.jpg",
    },
    {
      slug: "f350-caja-seca",
      name: "Ford F350 Caja Seca",
      type: "Camioneta",
      capacity: "Hasta 3.5 toneladas",
      description:
        "Camioneta Ford F350 con caja seca cerrada, ideal para carga mediana que requiere protección total contra clima y polvo durante el traslado.",
      image: "/images/f350-caja-seca.jpg",
    },
    {
      slug: "camion-caja-seca",
      name: "Camión Caja Seca",
      type: "Camión",
      capacity: "Hasta 10 toneladas",
      description:
        "Camión con caja seca cerrada para distribución empresarial y paquetería foránea, protegiendo la mercancía durante todo el trayecto.",
      image: "/images/camion-caja-seca.jpg",
    },
    {
      slug: "trailer-53-pies",
      name: "Caja Seca 53 Pies",
      type: "Trailer",
      capacity: "Hasta 30 toneladas",
      description:
        "Trailer de caja seca de 53 pies para rutas largas y carga masiva, la opción de mayor capacidad de nuestra flotilla.",
      image: "/images/trailer-53-pies.jpg",
    },
  ],
  cargoTypes: [
    {
      title: "Ferretera y construcción",
      description:
        "Materiales, herramienta, varilla, cemento y más. Experiencia comprobada en tiendas de materiales y ferreterías industriales.",
      icon: "hammer",
    },
    {
      title: "Agrícola y de campo",
      description:
        "Plantas, insumos agrícolas, maquinaria y carga a granel. Plataforma abierta o con lona según necesidad.",
      icon: "leaf",
    },
    {
      title: "Distribución empresarial",
      description:
        "Cargas completas para distribución y entregas foráneas de empresas. Rutas fijas o por servicio según tu operación.",
      icon: "package",
    },
    {
      title: "Maquinaria e industrial",
      description:
        "Equipo pesado, generadores, motores y maquinaria. Amarres y aseguramiento de carga incluidos.",
      icon: "settings",
    },
    {
      title: "Con lona de protección",
      description:
        "Carga protegida contra lluvia y polvo, disponible en unidades de plataforma abierta.",
      icon: "shield",
    },
    {
      title: "Facturación disponible",
      description:
        "Emitimos factura para empresas y personas morales. Solo necesitamos tus datos fiscales.",
      icon: "file-text",
    },
  ],
} as const;

export type SiteConfig = typeof siteConfig;

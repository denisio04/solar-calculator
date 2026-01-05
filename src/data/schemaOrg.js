export const solarCalculatorSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Calculadora Solar Pro",
  "description": "Herramienta profesional para calcular y dimensionar sistemas de energía solar fotovoltaica",
  "url": "https://calculadora-solar.com",
  "applicationCategory": "Utilities",
  "inLanguage": "es",
  "operatingSystem": "Web",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  },
  "author": {
    "@type": "Person",
    "name": "Denis Rodriguez"
  },
  "datePublished": "2025-01-05",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "5",
    "ratingCount": "100"
  }
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Calculadora Solar Pro",
  "description": "Calculadora profesional de energía solar",
  "url": "https://calculadora-solar.com",
  "logo": "https://calculadora-solar.com/logo.png",
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "Customer Support",
    "email": "support@calculadora-solar.com"
  }
}

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "¿Cómo funciona la calculadora solar?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ingresa tu configuración del sistema (HSP, voltaje, capacidad de batería). Luego selecciona tu método de cálculo (por factura o por equipos). Obtén resultados precisos sobre paneles, baterías e inversores necesarios."
      }
    },
    {
      "@type": "Question",
      "name": "¿Cuál es la diferencia entre calcular por factura o por equipos?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Por factura: Estimación rápida basada en tu consumo mensual. Por equipos: Método más preciso, listas tus dispositivos para dimensionar con exactitud tu inversor y baterías."
      }
    },
    {
      "@type": "Question",
      "name": "¿Qué es HSP en sistemas solares?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "HSP (Horas de Sol Pico) es el promedio diario de horas de máxima radiación solar en tu ubicación. Es crucial para calcular la cantidad de paneles necesarios."
      }
    }
  ]
}

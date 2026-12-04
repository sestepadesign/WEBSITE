export interface ServiceItem {
  title: string;
  text: string;
  linkText: string;
  linkUrl: string;
}

export interface ServicesBlock {
  title: string;
  text: string;
}

export interface ServicesContent {
  tag: string;
  /** The single <h1> of the page (keyword-led, Mashamba model, 2026-12-04). */
  h1: string;
  seoTitle?: string;
  /** Evocative line shown under the <h1>. */
  heroHeadline: string;
  /** Hero supporting line. */
  heroLead: string;
  /** Keyword-framed section heading (rendered as <h2>), kept for SEO. */
  title: string;
  subtitle: string;
  metaDescription: string;
  intro: string;
  items: ServiceItem[];
  /** Three philosophy blocks, each an <h2>. */
  philosophy: ServicesBlock[];
  processTitle: string;
  /** Four process steps. */
  process: ServicesBlock[];
  includedTitle: string;
  ctaLabel: string;
}

export const servicesContent: Record<'en' | 'es' | 'de', ServicesContent> = {
  en: {
    tag: 'Our Studio',
    h1: 'Garden Design Services in Mallorca',
    seoTitle: "Landscape Architecture & Garden Design Services in Mallorca | S'Estepa Design",
    heroHeadline: 'The garden becomes the favourite room of the house.',
    heroLead:
      'We stay with you for the whole of it — design, construction, irrigation and care — carried out by our own team. Nearly three decades shaping Mediterranean gardens with a Mallorcan hand.',
    title: 'Our Garden Design and Landscaping Services in Mallorca',
    subtitle:
      'Specialist landscape design and garden design studio in Mallorca. We create and maintain living Mediterranean ecosystems for private villas, fincas and holiday residences — from concept to completion.',
    metaDescription:
      'Turnkey landscape architecture, bespoke garden design, full construction and xeriscaping for private estates, fincas and luxury villas in Mallorca since 1999.',
    intro:
      'Our team oversees the entire process—from design and construction to technical irrigation and planting. We ensure a seamless experience, managing every detail in English, Spanish, and German.',
    items: [
      {
        title: 'Villas & Holiday Homes',
        text: 'Exclusive tailor-made botanical environments designed to enrich refined residences, holiday homes, and fincas across Mallorca.',
        linkText: 'View Projects',
        linkUrl: 'portfolio',
      },
      {
        title: 'Landscape Design',
        text: 'Conceptual drawings and technical layouts that bring spatial order and structure to your vision.',
        linkText: 'Meet Our Team',
        linkUrl: 'about',
      },
      {
        title: 'Full Garden Construction',
        text: 'Rigorous site development, structural earthworks, and planting executed by our dedicated team of local professionals.',
        linkText: 'Meet Our Team',
        linkUrl: 'about',
      },
      {
        title: 'Ecological Care',
        text: 'Xeriscape planting schemes, water resource planning, and intelligent drip irrigation systems designed for ultimate sustainability.',
        linkText: 'Request Consultation',
        linkUrl: 'contact',
      },
    ],
    philosophy: [
      {
        title: 'Our own team, from the first visit to the finished planting',
        text: "S'Estepa Design was founded in Mallorca in 1999. Pedro Campaner started designing gardens on the island at eighteen; three decades on, the studio is a team of local professionals. Every garden is managed from the first site visit to the finished planting, in English, Spanish and German.",
      },
      {
        title: 'Designed for Mallorca as it actually is',
        text: 'Limestone and marès soil, the tramuntana wind, long dry summers and real water limits. We work with endemic garriga species, dry-stone walls and the ancient wild olives left standing.',
      },
      {
        title: 'Resilient planting and ecological care',
        text: 'Mediterranean botanical curation and drought-resilient planting composition, with xeriscape schemes, water resource planning and drip irrigation designed for lasting sustainability.',
      },
    ],
    processTitle: 'How we work',
    process: [
      {
        title: 'First meeting and site analysis',
        text: "An initial meeting to align your vision with the site's potential. We evaluate the landscape's unique features, orientation, topography and soil, and your lifestyle requirements, to establish the foundation of the project.",
      },
      {
        title: 'Design',
        text: 'We translate that dialogue into a concept — spatial layout, material palette and key botanical features — refine it with you, and develop the technical plans for execution.',
      },
      {
        title: 'Construction with our own team',
        text: 'Our local team builds the garden on site — earthworks, traditional Mallorcan dry-stone walls, irrigation and planting — overseeing every technical specification.',
      },
      {
        title: 'Ecological care',
        text: 'We stay with the garden after planting: ecological care, water-efficient drip irrigation and the attention a Mediterranean garden needs as it matures.',
      },
    ],
    includedTitle: "What's included",
    ctaLabel: 'Discuss your garden',
  },
  es: {
    tag: 'Nuestro Estudio',
    h1: 'Servicios de Diseño de Jardines en Mallorca',
    seoTitle: "Arquitectura Paisajística y Diseño de Jardines en Mallorca — Servicios | S'Estepa Design",
    heroHeadline: 'El jardín se convierte en el lugar favorito de la casa.',
    heroLead:
      'Te acompañamos en todo el proceso —diseño, construcción, riego y cuidado— con equipo propio. Casi tres décadas dando forma a jardines mediterráneos con mano mallorquina.',
    title: 'Nuestros Servicios de Diseño de Jardines y Paisajismo en Mallorca',
    subtitle: '',
    metaDescription:
      'Estudio de arquitectura paisajística y diseño de jardines llave en mano en Mallorca para fincas históricas, villas y hoteles boutique. Obra integral, paret seca y xerojardinería desde 1999.',
    intro:
      'Nuestro equipo supervisa todo el proceso, desde el diseño y la construcción hasta el riego técnico y la plantación. Garantizamos una experiencia sin fisuras, gestionando cada detalle en inglés, español y alemán.',
    items: [
      {
        title: 'Villas y Fincas',
        text: 'Entornos botánicos exclusivos y a medida, diseñados para enriquecer distinguidas residencias, villas de vacaciones y fincas en Mallorca.',
        linkText: 'Ver Proyectos',
        linkUrl: 'portfolio',
      },
      {
        title: 'Diseño de Paisaje',
        text: 'Planos conceptuales y distribuciones técnicas que aportan orden y estructura espacial a su visión.',
        linkText: 'Conozca al Equipo',
        linkUrl: 'about',
      },
      {
        title: 'Construcción y Obra',
        text: 'Desarrollo riguroso de la obra, movimientos de tierra estructurales y plantación ejecutada por nuestro equipo local de profesionales.',
        linkText: 'Conozca al Equipo',
        linkUrl: 'about',
      },
      {
        title: 'Cuidado Ecológico',
        text: 'Diseños de xerojardinería, planificación de recursos hídricos y sistemas inteligentes de riego por goteo para la máxima sostenibilidad.',
        linkText: 'Solicitar Consulta',
        linkUrl: 'contact',
      },
    ],
    philosophy: [
      {
        title: 'Equipo propio, desde la primera visita hasta la última plantación',
        text: "S'Estepa Design nació en Mallorca en 1999. Pedro Campaner empezó a diseñar jardines en la isla a los dieciocho años; tres décadas después, el estudio es un equipo de profesionales locales. Cada jardín se gestiona desde la primera visita hasta la última plantación, en español, inglés y alemán.",
      },
      {
        title: 'Diseñado para la Mallorca real',
        text: 'Suelo calcáreo y marès, la tramontana, veranos largos y secos y límites de agua reales. Trabajamos con especies endémicas de la garriga, muros de piedra seca y los viejos acebuches que dejamos en pie.',
      },
      {
        title: 'Plantación resiliente y cuidado ecológico',
        text: 'Selección botánica mediterránea y composición de plantaciones resilientes, con xerojardinería, planificación de recursos hídricos y riego por goteo para la máxima sostenibilidad.',
      },
    ],
    processTitle: 'Cómo trabajamos',
    process: [
      {
        title: 'Primer encuentro y análisis del terreno',
        text: 'Una reunión inicial para alinear su visión con el potencial del terreno. Evaluamos las características del paisaje, la orientación, la topografía y el suelo, y sus requisitos de estilo de vida, para establecer las bases del proyecto.',
      },
      {
        title: 'Proyecto',
        text: 'Traducimos ese diálogo en un concepto —distribución espacial, paleta de materiales y elementos botánicos clave—, lo refinamos con usted y desarrollamos los planos técnicos para la obra.',
      },
      {
        title: 'Construcción con equipo propio',
        text: 'Nuestro equipo local construye el jardín in situ —movimientos de tierra, piedra seca mallorquina, riego y plantación— supervisando cada especificación técnica.',
      },
      {
        title: 'Cuidado ecológico',
        text: 'Seguimos con el jardín después de la plantación: cuidado ecológico, riego por goteo eficiente y la atención que necesita un jardín mediterráneo a medida que madura.',
      },
    ],
    includedTitle: 'Qué incluye',
    ctaLabel: 'Hablemos de su jardín',
  },
  de: {
    tag: 'Unser Studio',
    h1: 'Gartengestaltung auf Mallorca – Leistungen',
    seoTitle: "Landschaftsarchitektur & Exklusive Gartengestaltung auf Mallorca — Leistungen | S'Estepa Design",
    heroHeadline: 'Der Garten wird zum Lieblingsort des Hauses.',
    heroLead:
      'Wir begleiten Sie durch den gesamten Prozess — Entwurf, Bau, Bewässerung und Pflege — mit unserem eigenen Team. Fast drei Jahrzehnte mediterrane Gärten mit mallorquinischer Handschrift.',
    title: 'Unsere Leistungen für Gartengestaltung auf Mallorca',
    subtitle:
      'Wir bieten einen umfassenden Ansatz für die Landschaftsgestaltung auf Mallorca, mit Schwerpunkt auf der Schaffung und langfristigen Pflege lebendiger Ökosysteme für Villen und Feriendomizile.',
    metaDescription:
      'Schlüsselfertige Landschaftsarchitektur, Finca-Gartengestaltung und hochwertiger Gartenbau auf Mallorca für private Landgüter und Luxusvillen. Planung, Trockenmauern und Bau seit 1999.',
    intro:
      'Unser Team überwacht den gesamten Prozess – vom Entwurf und Bau bis hin zur technischen Bewässerung und Bepflanzung. Wir garantieren einen reibungslosen Ablauf und regeln jedes Detail auf Englisch, Spanisch und Deutsch.',
    items: [
      {
        title: 'Fincas, Landgüter & Exklusive Villen',
        text: 'Exklusive, maßgeschneiderte botanische Umgebungen, die anspruchsvolle Residenzen, Landgüter und Fincas auf ganz Mallorca bereichern.',
        linkText: 'Projekte Ansehen',
        linkUrl: 'portfolio',
      },
      {
        title: 'Landschaftsarchitektur',
        text: 'Präzise Konzeptzeichnungen und technische Layouts, die Ihrer Vision räumliche Ordnung und Struktur verleihen.',
        linkText: 'Team Kennenlernen',
        linkUrl: 'about',
      },
      {
        title: 'Schlüsselfertiger Gartenbau',
        text: 'Präzise Erschließung des Geländes, strukturierte Erdarbeiten, Trockensteinmauern und Bepflanzung, ausgeführt von unserem engagierten lokalen Team.',
        linkText: 'Team Kennenlernen',
        linkUrl: 'about',
      },
      {
        title: 'Ökologische Wassereffizienz',
        text: 'Xeriscape-Bepflanzungspläne, Wasserressourcenplanung und unterirdische Tröpfchenbewässerungssysteme für höchste Nachhaltigkeit.',
        linkText: 'Beratung Anfragen',
        linkUrl: 'contact',
      },
    ],
    philosophy: [
      {
        title: 'Eigenes Team, von der ersten Besichtigung bis zur fertigen Bepflanzung',
        text: "S'Estepa Design wurde 1999 auf Mallorca gegründet. Pedro Campaner begann mit achtzehn Jahren, Gärten auf der Insel zu gestalten; drei Jahrzehnte später ist das Studio ein Team lokaler Fachleute. Jeder Garten wird von der ersten Besichtigung bis zur fertigen Bepflanzung begleitet, auf Deutsch, Spanisch und Englisch.",
      },
      {
        title: 'Gestaltet für Mallorca, wie es wirklich ist',
        text: 'Kalk- und Marès-Boden, der Tramuntana-Wind, lange trockene Sommer und echte Wassergrenzen. Wir arbeiten mit endemischen Garriga-Arten, Trockenmauern und den alten wilden Olivenbäumen, die stehen bleiben.',
      },
      {
        title: 'Widerstandsfähige Bepflanzung und ökologische Pflege',
        text: 'Mediterrane Pflanzplanung mit trockenheitsresistenter Flora, Xeriscaping, Wasserressourcenplanung und Tröpfchenbewässerung für höchste Nachhaltigkeit.',
      },
    ],
    processTitle: 'So arbeiten wir',
    process: [
      {
        title: 'Erstes Treffen und Standortanalyse',
        text: 'Ein erstes Gespräch, um Ihre Vision mit dem Potenzial des Standorts abzustimmen. Wir bewerten die Merkmale der Landschaft, Ausrichtung, Topografie und Boden sowie Ihre Lebensstil-Anforderungen, um die Grundlage des Projekts zu schaffen.',
      },
      {
        title: 'Entwurf',
        text: 'Wir übersetzen diesen Dialog in ein Konzept — räumliche Aufteilung, Materialpalette und wichtigste botanische Merkmale —, verfeinern es mit Ihnen und erstellen die technischen Pläne für die Ausführung.',
      },
      {
        title: 'Bau mit eigenem Team',
        text: 'Unser lokales Team baut den Garten vor Ort — Erdarbeiten, traditionelle mallorquinische Trockenmauern, Bewässerung und Bepflanzung — und überwacht jede technische Spezifikation.',
      },
      {
        title: 'Ökologische Pflege',
        text: 'Wir begleiten den Garten auch nach der Pflanzung: ökologische Pflege, wassersparende Tröpfchenbewässerung und die Aufmerksamkeit, die ein mediterraner Garten braucht, während er heranwächst.',
      },
    ],
    includedTitle: 'Was enthalten ist',
    ctaLabel: 'Sprechen wir über Ihren Garten',
  },
};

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
      'We stay with you for the whole of it — design, construction, irrigation and care — carried out by our own team.',
    title: 'Our Garden Design and Landscaping Services in Mallorca',
    subtitle:
      'Specialist landscape design and garden design studio in Mallorca. We create and maintain living Mediterranean ecosystems for private villas, fincas and holiday residences — from concept to completion.',
    metaDescription:
      'Turnkey landscape architecture, bespoke garden design, full construction and xeriscaping for private estates, fincas and luxury villas in Mallorca.',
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
        title: 'Native knowledge of the Mallorcan landscape',
        text: "Born and trained in Mallorca, our founder Pedro Campaner is an agricultural technician and landscaper. Dry-stone walling, endemic flora and the behaviour of plants in the island's limestone soils are the specialisms that shape every project we design.",
      },
      {
        title: 'Designed and built under one responsibility',
        text: 'What we design, our own team builds. A single project manager is your point of contact from the first consultation to the final handover, so the design is never handed to a third party to interpret.',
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
      'Te acompañamos en todo el proceso —diseño, construcción, riego y cuidado— con equipo propio.',
    title: 'Nuestros Servicios de Diseño de Jardines y Paisajismo en Mallorca',
    subtitle: '',
    metaDescription:
      'Estudio de arquitectura paisajística y diseño de jardines llave en mano en Mallorca para fincas históricas, villas y hoteles boutique. Obra integral, paret seca y xerojardinería.',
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
        title: 'Conocimiento nativo del paisaje mallorquín',
        text: 'Nacido y formado en Mallorca, nuestro fundador Pedro Campaner es técnico agrícola y paisajista. La piedra seca, la flora endémica y el comportamiento de las plantas en los suelos calcáreos de la isla son las especialidades que dan forma a cada proyecto que diseñamos.',
      },
      {
        title: 'Diseñado y construido bajo una sola responsabilidad',
        text: 'Lo que diseñamos lo construye nuestro propio equipo. Una única jefa de proyecto es su interlocutora desde la primera consulta hasta la entrega final, de modo que el diseño nunca queda en manos de terceros que lo interpreten.',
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
      'Wir begleiten Sie durch den gesamten Prozess — Entwurf, Bau, Bewässerung und Pflege — mit unserem eigenen Team.',
    title: 'Unsere Leistungen für Gartengestaltung auf Mallorca',
    subtitle:
      'Wir bieten einen umfassenden Ansatz für die Landschaftsgestaltung auf Mallorca, mit Schwerpunkt auf der Schaffung und langfristigen Pflege lebendiger Ökosysteme für Villen und Feriendomizile.',
    metaDescription:
      'Schlüsselfertige Landschaftsarchitektur, Finca-Gartengestaltung und hochwertiger Gartenbau auf Mallorca für private Landgüter und Luxusvillen. Planung, Trockenmauern und Bau.',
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
        title: 'Heimisches Wissen über die mallorquinische Landschaft',
        text: 'Auf Mallorca geboren und ausgebildet, ist unser Gründer Pedro Campaner Agrartechniker und Landschaftsgärtner. Trockenmauerbau, endemische Flora und das Verhalten von Pflanzen in den Kalkböden der Insel sind die Fachgebiete, die jedes unserer Projekte prägen.',
      },
      {
        title: 'Entworfen und gebaut in einer Verantwortung',
        text: 'Was wir entwerfen, baut unser eigenes Team. Eine einzige Projektleiterin ist Ihre Ansprechpartnerin von der ersten Beratung bis zur Übergabe, sodass der Entwurf nie Dritten zur Interpretation überlassen wird.',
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

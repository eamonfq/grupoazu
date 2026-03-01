export interface SubService {
  id: string;
  name: string;
  description: string;
  benefits: string[];
  requirements?: string[];
  icon: string;
}

export interface Service {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  longDescription: string;
  icon: string;
  color: string;
  type: 'internal' | 'external';
  externalUrl?: string;
  subServices?: SubService[];
}

export const services: Service[] = [
  {
    id: 'seguros',
    name: 'Seguros',
    slug: 'seguros',
    shortDescription: 'Protección para ti, tu familia y tu negocio',
    longDescription:
      'Ofrecemos los mejores seguros del mercado con coberturas completas y precios competitivos. Protege lo que más importa.',
    icon: 'shield-check',
    color: '#1B3A5C',
    type: 'internal',
    subServices: [
      {
        id: 'seguro-carro',
        name: 'Seguro de Carro',
        description: 'Cobertura completa para tu vehículo con las mejores tarifas',
        icon: 'car',
        benefits: [
          'Cobertura contra accidentes',
          'Asistencia en carretera 24/7',
          'Protección contra robo y vandalismo',
          'Responsabilidad civil incluida',
          'Cobertura de vidrios y cristales',
        ],
        requirements: [
          'Licencia de conducir vigente',
          'Registro del vehículo',
          'Inspección vehicular',
          'Identificación oficial',
        ],
      },
      {
        id: 'seguro-casa',
        name: 'Seguro de Casa',
        description: 'Protege tu hogar y todo lo que hay en él',
        icon: 'home-variant',
        benefits: [
          'Cobertura contra desastres naturales',
          'Protección contra robo',
          'Daños por agua e incendio',
          'Responsabilidad civil del hogar',
          'Cobertura de contenido (muebles, electrónicos)',
        ],
        requirements: [
          'Escritura o contrato de la propiedad',
          'Inspección del inmueble',
          'Identificación oficial',
        ],
      },
      {
        id: 'seguro-negocio',
        name: 'Seguro de Negocio',
        description: 'Asegura la continuidad y protección de tu empresa',
        icon: 'store',
        benefits: [
          'Protección de activos comerciales',
          'Cobertura de responsabilidad profesional',
          'Interrupción de negocio',
          'Protección contra demandas',
          'Cobertura para empleados',
        ],
        requirements: [
          'Registro mercantil o LLC',
          'Descripción detallada del negocio',
          'Identificación del propietario',
        ],
      },
      {
        id: 'seguro-salud',
        name: 'Seguro de Salud',
        description: 'Tu salud y la de tu familia, siempre protegidas',
        icon: 'heart-pulse',
        benefits: [
          'Red amplia de hospitales y clínicas',
          'Cobertura de emergencias',
          'Medicamentos recetados incluidos',
          'Exámenes preventivos',
          'Cobertura dental y visión disponible',
        ],
        requirements: [
          'Formulario de historial de salud',
          'Identificación vigente',
          'SSN o ITIN',
        ],
      },
    ],
  },
  {
    id: 'envios',
    name: 'Envíos',
    slug: 'envios',
    shortDescription: 'Envía paquetes rápido y seguro a cualquier destino',
    longDescription:
      'Servicio de envíos nacionales e internacionales con rastreo en tiempo real.',
    icon: 'truck-fast',
    color: '#E67E22',
    type: 'external',
    externalUrl: 'https://azuenvio.com/',
  },
  {
    id: 'tienda',
    name: 'Tienda',
    slug: 'tienda',
    shortDescription: 'Compra todo lo que necesitas en nuestra tienda online',
    longDescription:
      'Tu tienda de confianza con los mejores productos y precios del mercado.',
    icon: 'shopping',
    color: '#27AE60',
    type: 'external',
    externalUrl: 'https://azutienda.com/',
  },
  {
    id: 'repuestos',
    name: 'Repuestos',
    slug: 'repuestos',
    shortDescription: 'Repuestos originales y genéricos al mejor precio',
    longDescription:
      'Encuentra los repuestos que necesitas para tu vehículo. Piezas originales y genéricas con garantía.',
    icon: 'cog',
    color: '#8E44AD',
    type: 'internal',
    subServices: [
      {
        id: 'repuestos-motor',
        name: 'Repuestos de Motor',
        description: 'Partes de motor, filtros, correas, bujías y componentes internos',
        icon: 'engine',
        benefits: [
          'Piezas originales y genéricas disponibles',
          'Garantía incluida en todas las piezas',
          'Envío disponible',
          'Asesoría técnica gratuita',
        ],
      },
      {
        id: 'repuestos-carroceria',
        name: 'Repuestos de Carrocería',
        description: 'Piezas exteriores: luces, espejos, parachoques, paneles',
        icon: 'car-door',
        benefits: [
          'Variedad de marcas y modelos',
          'Precios competitivos',
          'Instalación disponible',
          'Piezas nuevas y usadas',
        ],
      },
      {
        id: 'repuestos-combustible',
        name: 'Repuestos de Combustible / Gasolina',
        description: 'Bombas de gasolina, inyectores, tanques, mangueras y filtros',
        icon: 'gas-station',
        benefits: [
          'Piezas certificadas',
          'Compatibilidad garantizada',
          'Soporte técnico incluido',
          'Marcas reconocidas',
        ],
      },
      {
        id: 'accesorios-vehiculares',
        name: 'Accesorios Vehiculares',
        description: 'Accesorios, alarmas, audio, protectores y más para tu vehículo',
        icon: 'car-cog',
        benefits: [
          'Variedad de productos',
          'Instalación profesional disponible',
          'Garantía incluida',
          'Precios accesibles',
        ],
      },
    ],
  },
  {
    id: 'taxes',
    name: 'Taxes / Impuestos',
    slug: 'taxes',
    shortDescription: 'Preparación profesional de impuestos y trámites fiscales',
    longDescription:
      'Servicios completos de taxes para individuos y empresas. Maximizamos tu reembolso con profesionalismo y confianza.',
    icon: 'calculator-variant',
    color: '#2C3E50',
    type: 'internal',
    subServices: [
      {
        id: 'taxes-personales',
        name: 'Taxes Personales',
        description: 'Preparación y presentación de impuestos individuales (Income Tax)',
        icon: 'account-cash',
        benefits: [
          'Maximizamos tu reembolso',
          'Preparación profesional certificada',
          'Revisión detallada de deducciones',
          'Soporte post-presentación incluido',
        ],
        requirements: [
          'W-2 o 1099',
          'Identificación vigente (ID)',
          'SSN o ITIN',
          'Declaración del año anterior (si aplica)',
          'Documentos de deducciones',
        ],
      },
      {
        id: 'taxes-corporativos',
        name: 'Taxes Corporativos',
        description: 'Impuestos para empresas, LLCs, corporaciones y partnerships',
        icon: 'domain',
        benefits: [
          'Planificación fiscal estratégica',
          'Cumplimiento legal garantizado',
          'Deducciones empresariales maximizadas',
          'Asesoría fiscal continua',
        ],
        requirements: [
          'EIN (Employer Identification Number)',
          'Estados financieros',
          'Registro de la empresa (LLC, Corp, etc.)',
          'Gastos del negocio documentados',
        ],
      },
      {
        id: 'itin-number',
        name: 'ITIN Number',
        description: 'Tramitación de número ITIN para personas sin SSN',
        icon: 'card-account-details',
        benefits: [
          'Proceso guiado paso a paso',
          'Documentación completa preparada',
          'Seguimiento del trámite con el IRS',
          'Soporte en español e inglés',
        ],
        requirements: [
          'Pasaporte vigente (original o copia certificada)',
          'Formulario W-7 (nosotros lo preparamos)',
          'Documentación de soporte',
        ],
      },
      {
        id: 'notarizaciones',
        name: 'Notarizaciones',
        description: 'Servicios de notarización de documentos oficiales',
        icon: 'file-sign',
        benefits: [
          'Servicio rápido y profesional',
          'Notario público certificado',
          'Documentos legalmente válidos',
          'Disponibilidad flexible de horarios',
        ],
      },
    ],
  },
  {
    id: 'courier-plus-cargo',
    name: 'Courier Plus Cargo',
    slug: 'courier-plus-cargo',
    shortDescription: 'SaaS de gestión para couriers internacionales',
    longDescription:
      'Plataforma cloud para agencias de courier, casilleros y forwarding del corredor Miami - Latinoamérica. Gestión integral de bodega, clientes, envíos, facturación y tracking.',
    icon: 'package-variant-closed',
    color: '#0891B2',
    type: 'internal',
    subServices: [
      {
        id: 'cpc-warehouse',
        name: 'Warehouse / Bodega',
        description:
          'Módulo completo de gestión de bodega: ingreso rápido por escaneo, reporte de recepción diario, inventario con fotos/peso/dimensiones, consolidaciones por cliente, guías máster por destino y modalidad (aéreo/marítimo), y envíos directos punto a punto con tracking propio.',
        icon: 'warehouse',
        benefits: [
          'Ingreso rápido con scanner o cámara',
          'Inventario con fotos, peso y dimensiones',
          'Consolidaciones por cliente para envío',
          'Guías máster por destino y modalidad (aéreo/marítimo)',
          'Envíos directos punto a punto con tracking propio',
          'Reporte de recepción y control diario',
        ],
      },
      {
        id: 'cpc-clientes',
        name: 'Gestión de Clientes',
        description:
          'Administración integral de clientes: registro con casillero automático, dirección en Miami, cotizador de tarifas, facturación en USD o moneda local, tickets de soporte con chat interno y reportes de pago.',
        icon: 'account-group',
        benefits: [
          'Registro con casillero y dirección Miami automáticos',
          'Cotizador por peso, destino y modalidad',
          'Facturación en USD o moneda local con tasa de cambio',
          'Facturas con URL pública e impresión',
          'Sistema de tickets agencia-cliente',
          'Gestión de pagos con comentarios admin',
        ],
      },
      {
        id: 'cpc-casillero',
        name: 'Panel del Cliente (Casillero)',
        description:
          'Portal self-service para los clientes del courier: casillero con dirección en Miami, visualización de paquetes con fotos, pre-alertas de compras, solicitud de envíos, seguimiento de consolidaciones y gestión de facturas y tickets.',
        icon: 'account-box',
        benefits: [
          'Dirección en Miami lista para usar',
          'Ver paquetes en bodega con fotos y estado',
          'Pre-alertas con tracking del carrier (Amazon, etc.)',
          'Solicitar envío y subir facturas comerciales',
          'Seguimiento de consolidaciones y guías máster',
          'Ver/pagar facturas y abrir tickets de soporte',
        ],
      },
      {
        id: 'cpc-dashboard',
        name: 'Dashboard & Reportes',
        description:
          'Panel de control en tiempo real con estadísticas de clientes, envíos, ingresos y paquetes en bodega. Gráficas mensuales, tablas de últimas operaciones, widget de tickets abiertos y acciones rápidas.',
        icon: 'chart-box',
        benefits: [
          'Stats en tiempo real (clientes, envíos, ingresos)',
          'Gráfica de envíos por mes',
          'Tablas de facturas, clientes, guías y envíos recientes',
          'Widget de tickets abiertos',
          'Acciones rápidas desde el dashboard',
        ],
      },
      {
        id: 'cpc-config',
        name: 'Configuración & Multi-tenancy',
        description:
          'Cada agencia opera con datos, marca y configuración aislados. Estados de envío personalizables, ciudades y tarifas, tasa de cambio editable, roles y permisos granulares, y personalización de logo y marca.',
        icon: 'cog-outline',
        benefits: [
          'Multi-tenancy: cada agencia aislada con su marca',
          'Estados de envío personalizables',
          'Tarifas por peso/volumen con tiers y descuentos',
          'Tasa de cambio editable y multi-moneda',
          'Roles y permisos granulares por usuario',
          'Logo, marca y datos de contacto propios',
        ],
      },
      {
        id: 'cpc-landing',
        name: 'Landing Pages & Tracking',
        description:
          'Landing SaaS para venta de la plataforma y landing auto-generada por agencia con tracking público, login y registro para clientes. Notificaciones automáticas por email, almacenamiento cloud y activity log.',
        icon: 'web',
        benefits: [
          'Landing SaaS (courierpluscargo.com)',
          'Landing auto-generada por agencia',
          'Tracking público sin login',
          'Notificaciones automáticas por email',
          'Almacenamiento cloud (Cloudflare R2)',
          'Activity log de todas las acciones',
        ],
      },
    ],
  },
  {
    id: 'azutech',
    name: 'AzuTech',
    slug: 'azutech',
    shortDescription: 'Soluciones tecnológicas de nueva generación',
    longDescription:
      'Desarrollamos tecnología a medida para tu empresa: apps, sistemas, IA, ciberseguridad y más. Del concepto al producto.',
    icon: 'laptop',
    color: '#0EA5E9',
    type: 'internal',
    subServices: [
      {
        id: 'apps-moviles',
        name: 'Desarrollo de Apps Móviles',
        description: 'Apps nativas iOS y Android, diseñadas a medida para tu negocio',
        icon: 'cellphone-cog',
        benefits: [
          'Apps para iPhone y Android',
          'Diseño UX/UI profesional',
          'Mantenimiento y actualizaciones',
          'Publicación en App Store y Google Play',
        ],
      },
      {
        id: 'desarrollo-web',
        name: 'Desarrollo Web',
        description: 'Sitios web, landing pages, e-commerce y plataformas web',
        icon: 'web',
        benefits: [
          'Diseño responsive',
          'Optimización SEO',
          'Hosting y dominio incluidos',
          'Panel de administración',
        ],
      },
      {
        id: 'sistemas-contables',
        name: 'Sistemas Contables',
        description: 'Software de contabilidad personalizado para tu empresa',
        icon: 'calculator',
        benefits: [
          'Automatización de procesos',
          'Reportes en tiempo real',
          'Sistema multi-usuario',
          'Cumplimiento fiscal integrado',
        ],
      },
      {
        id: 'soporte-it',
        name: 'Soporte IT',
        description: 'Soporte técnico remoto y presencial para empresas',
        icon: 'face-agent',
        benefits: [
          'Soporte remoto y presencial',
          'Monitoreo 24/7',
          'Mantenimiento preventivo',
          'Respuesta rápida garantizada',
        ],
      },
      {
        id: 'email-corporativo',
        name: 'Email Corporativo',
        description: 'Emails profesionales con tu dominio propio (@tuempresa.com)',
        icon: 'email-fast',
        benefits: [
          'Dominio personalizado',
          'Almacenamiento amplio',
          'Seguridad avanzada anti-spam',
          'Google Workspace o Microsoft 365',
        ],
      },
      {
        id: 'courier-logistica',
        name: 'Courier & Logística Tech',
        description: 'Sistemas de rastreo y gestión de envíos en tiempo real',
        icon: 'map-marker-path',
        benefits: [
          'Tracking en tiempo real',
          'Panel de control centralizado',
          'Integración con múltiples carriers',
          'Notificaciones automáticas a clientes',
        ],
      },
      {
        id: 'inteligencia-artificial',
        name: 'Inteligencia Artificial',
        description: 'Chatbots, automatización y soluciones IA para tu negocio',
        icon: 'robot',
        benefits: [
          'Chatbots personalizados 24/7',
          'Automatización de tareas repetitivas',
          'Análisis predictivo de datos',
          'Atención al cliente con IA',
        ],
      },
      {
        id: 'ciberseguridad',
        name: 'Ciberseguridad',
        description: 'Protección digital completa para tu empresa',
        icon: 'shield-lock',
        benefits: [
          'Auditorías de seguridad',
          'Protección contra amenazas',
          'Backup automático en la nube',
          'Cumplimiento de normativas',
        ],
      },
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

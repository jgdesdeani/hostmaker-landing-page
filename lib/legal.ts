/**
 * Textos legales del sitio de HostMaker: Política de Privacidad y Términos y Condiciones.
 * Los usan app/privacidad/page.tsx y app/terminos/page.tsx (a través de components/LegalPage.tsx).
 *
 * Base: los documentos de la app (gestion-airbnb, src/contracts/legal.ts, versión 1.0), ampliados
 * para cubrir planes de pago, torres, uso aceptable, confidencialidad, fuerza mayor, etc.
 *
 * IMPORTANTE
 * - Son un borrador de trabajo. Un abogado colegiado en la República Dominicana debe revisarlos
 *   antes de publicarlos o de empezar a cobrar.
 * - Rellena LEGAL_ENTITY (razón social, RNC, dirección y correos) antes de publicar.
 * - La app pide aceptar su propia copia de estos documentos: cuando estos textos se aprueben,
 *   copia el mismo contenido a la app y sube allí la versión, para que lo aceptado y lo publicado
 *   sean idénticos.
 */

export const LEGAL_ENTITY = {
  brand: "HostMaker",
  legalName: "[Razón social de la empresa titular de HostMaker]",
  taxId: "[RNC]",
  address: "[Dirección completa], Santo Domingo, República Dominicana",
  email: "[correo de contacto legal]",
  privacyEmail: "[correo para privacidad y protección de datos]",
  billingEmail: "[correo de facturación]",
  country: "República Dominicana",
  courts: "los tribunales de Santo Domingo, Distrito Nacional",
} as const;

export interface LegalSection {
  id: string;
  title: string;
  paragraphs?: string[];
  items?: string[];
  /** Párrafos que van después de la lista. */
  after?: string[];
}

export interface LegalDoc {
  slug: "privacidad" | "terminos";
  title: string;
  version: string;
  effectiveDate: string;
  summary: string[];
  sections: LegalSection[];
}

const e = LEGAL_ENTITY;

export const TERMS: LegalDoc = {
  slug: "terminos",
  title: "Términos y Condiciones",
  version: "1.1",
  effectiveDate: "13 de diciembre de 2026",
  summary: [
    `${e.brand} es una herramienta de software para organizar alquileres vacacionales. No somos agencia, intermediario de reservas ni administrador de tus propiedades.`,
    "Tú eres responsable de los datos que introduces, de tus huéspedes y de cumplir las normas de tu actividad. Nosotros los tratamos solo para prestarte el servicio.",
    "La sincronización con Airbnb, Booking.com y Vrbo depende de terceros: verifica siempre la disponibilidad en cada plataforma.",
    "Nuestra responsabilidad está limitada a lo que nos pagaste en los últimos 12 meses (o USD 100 si el servicio fue gratuito).",
    "Puedes cancelar cuando quieras y exportar tus datos. Te avisaremos con antelación de cualquier cambio de precio o de estos términos.",
  ],
  sections: [
    {
      id: "titular",
      title: "1. Titular del servicio",
      paragraphs: [
        `El servicio ${e.brand}, el sitio web en el que se publica y la aplicación web asociada (en conjunto, el "Servicio") son prestados por ${e.legalName}, sociedad constituida conforme a las leyes de la ${e.country}, con Registro Nacional de Contribuyentes (RNC) ${e.taxId} y domicilio en ${e.address} (en adelante, "${e.brand}", "nosotros" o "la Empresa").`,
        `Correo de contacto: ${e.email}.`,
      ],
    },
    {
      id: "definiciones",
      title: "2. Definiciones",
      paragraphs: ["En estos Términos, las siguientes palabras tienen el significado que se indica:"],
      items: [
        '"Cliente": la persona física o jurídica que crea una cuenta de empresa en el Servicio y, en su caso, contrata un Plan.',
        '"Usuario": cualquier persona que accede al Servicio con credenciales propias, sea el titular del Cliente o un miembro de su equipo invitado por este (administrador, gestor, propietario o personal de recepción).',
        '"Cuenta": el espacio del Cliente en el Servicio, con sus Usuarios, propiedades, reservas y demás información.',
        '"Datos del Cliente": toda la información que el Cliente o sus Usuarios introducen, importan o generan en el Servicio, incluidos los datos personales de huéspedes, acompañantes, propietarios y colaboradores.',
        '"Plataformas de Terceros": Airbnb, Booking.com, Vrbo, Google y cualquier otro servicio externo con el que el Servicio se conecte o del que reciba información.',
        '"Torre": el edificio, condominio o conjunto residencial que usa el Servicio, a través de su administración y su recepción, para registrar las llegadas y salidas de huéspedes.',
        '"Plan": la modalidad de suscripción contratada (por ejemplo, Anfitrión, Pro o Gestora), con sus funciones, límites y precio.',
        '"Acceso Anticipado": el periodo, anunciado en el sitio, durante el que el Servicio se ofrece sin coste mientras se completa su desarrollo.',
      ],
    },
    {
      id: "aceptacion",
      title: "3. Aceptación y capacidad para contratar",
      paragraphs: [
        "Al crear una cuenta, marcar la casilla de aceptación, pulsar un botón de registro o contratación, o usar el Servicio de cualquier otro modo, aceptas estos Términos, la Política de Privacidad y el Acuerdo de Encargo de Tratamiento de Datos, que forman un único contrato. Si no estás de acuerdo con alguno de ellos, no debes usar el Servicio.",
        "La aceptación electrónica tiene la misma validez que una firma manuscrita, conforme a la Ley 126-02 sobre Comercio Electrónico, Documentos y Firmas Digitales. Conservamos como prueba la fecha y hora, la versión aceptada, una huella digital (SHA-256) del texto, la dirección IP y el navegador desde el que se aceptó.",
        'Declaras que eres mayor de edad, que tienes plena capacidad legal para contratar y, si actúas en nombre de una empresa, que tienes poder suficiente para obligarla. En ese caso, "tú" y "el Cliente" se refieren a esa empresa.',
        "El Servicio está dirigido a anfitriones, empresas de gestión, propietarios y administraciones de edificios en el ejercicio de una actividad profesional o comercial. Si la ley te considera consumidor, nada de lo dispuesto en estos Términos limita los derechos que la Ley 358-05 General de Protección de los Derechos del Consumidor o Usuario te reconoce de forma irrenunciable.",
      ],
    },
    {
      id: "servicio",
      title: "4. Qué es y qué no es el Servicio",
      paragraphs: [
        `${e.brand} es un software en línea para organizar alquileres vacacionales: propiedades, reservas de varios canales, bloqueo de fechas solapadas, registro de huéspedes y acompañantes con su check-in y check-out, exportación de reservas, equipos con roles y el vínculo de apartamentos con la recepción de una Torre.`,
        `${e.brand} es una herramienta de organización. No es agencia inmobiliaria ni de viajes, intermediario de reservas, administrador de propiedades, aseguradora, procesador de los pagos de tus huéspedes ni asesor legal, fiscal o contable. No somos parte de los contratos que celebras con tus huéspedes, propietarios, colaboradores o Plataformas de Terceros, ni respondemos de su cumplimiento.`,
        "Las funciones, pantallas y límites del Servicio pueden evolucionar. Podemos añadir, modificar o retirar funciones. Si un cambio elimina o reduce de forma importante una función esencial de un Plan de pago vigente, te avisaremos con al menos treinta (30) días de antelación y podrás cancelar con reembolso proporcional del periodo no consumido.",
      ],
    },
    {
      id: "acceso-anticipado",
      title: "5. Acceso Anticipado",
      paragraphs: [
        "Durante el Acceso Anticipado el Servicio se ofrece sin coste y en fase de desarrollo. Puede contener errores, funciones incompletas o cambios frecuentes, y puede interrumpirse con menos aviso que un servicio de pago.",
        "Antes de empezar a cobrar te avisaremos por correo y dentro de la aplicación con al menos treinta (30) días de antelación, indicándote el Plan que te corresponde y su precio. Nunca te cobraremos sin tu aceptación expresa de un Plan de pago. Si no aceptas ninguno, podrás exportar tus datos y dar de baja la Cuenta.",
      ],
    },
    {
      id: "cuenta",
      title: "6. Registro, cuenta y seguridad de las credenciales",
      items: [
        "Debes facilitar información veraz, completa y actualizada al registrarte y mantenerla así.",
        "Las credenciales son personales e intransferibles: cada Usuario debe tener las suyas. No compartas contraseñas ni enlaces de acceso.",
        "Si entras con Google, la seguridad de tu cuenta de Google es responsabilidad tuya y de Google.",
        "El Cliente es responsable de las personas a las que invita, de los roles y permisos que les asigna, de retirar el acceso a quien ya no deba tenerlo y de todas las acciones realizadas desde su Cuenta.",
        "Debes avisarnos de inmediato si sospechas de un acceso no autorizado o de cualquier incidente de seguridad.",
      ],
      after: [
        "No respondemos de los daños derivados del uso de tus credenciales por terceros cuando no se deba a un fallo de nuestras medidas de seguridad.",
      ],
    },
    {
      id: "torres",
      title: "7. Torres, recepción y propietarios",
      paragraphs: [
        "El vínculo entre un apartamento y una Torre lo solicita el Cliente, introduciendo el código de la Torre, y lo aprueba la administración de esa Torre. Al solicitar el vínculo, el Cliente autoriza expresamente a la recepción de la Torre a ver las reservas de ese apartamento y los datos de sus huéspedes necesarios para controlar el acceso, y a registrar sus llegadas y salidas.",
        "La recepción de una Torre no puede crear, cancelar ni cambiar las fechas de las reservas. El Cliente puede retirar el vínculo en cualquier momento; desde entonces la Torre deja de ver las reservas nuevas de ese apartamento.",
        "Cada Torre actúa como responsable independiente del uso que hace de los datos a los que accede, y se obliga a usarlos únicamente para el control de acceso y la seguridad del edificio, a limitar su consulta al personal que lo necesite y a no copiarlos, cederlos ni usarlos para ningún otro fin. La cuenta de la Torre es gratuita.",
        `${e.brand} no responde de los actos u omisiones de la administración o el personal de recepción de una Torre, ni de las normas internas del edificio, ni de los conflictos entre el Cliente, los propietarios, los huéspedes y la Torre.`,
        "Cuando el Cliente da acceso a un propietario, este solo ve sus propios apartamentos, reservas y huéspedes. El Cliente es responsable de dar ese acceso únicamente a quien tenga derecho a conocer esa información.",
      ],
    },
    {
      id: "terceros",
      title: "8. Plataformas de Terceros y sincronización de calendarios",
      paragraphs: [
        "La importación y exportación de calendarios por iCal depende de Plataformas de Terceros que no controlamos. La sincronización no es instantánea, puede requerir que pulses el botón de sincronizar y puede retrasarse, fallar o recibir datos incompletos o erróneos, por ejemplo si una plataforma cambia su formato, limita las consultas o deja de estar disponible.",
        "Antes de confirmar, aceptar o bloquear una reserva, debes verificar la disponibilidad real directamente en cada plataforma. El bloqueo de fechas solapadas del Servicio es una ayuda, no una garantía frente a reservas dobles.",
        `${e.brand} no está afiliada, patrocinada ni aprobada por Airbnb, Booking.com, Vrbo ni Google. Sus nombres y marcas pertenecen a sus titulares y se mencionan solo para indicar compatibilidad. Tu uso de esas plataformas se rige por sus propias condiciones, que debes cumplir.`,
      ],
    },
    {
      id: "uso-aceptable",
      title: "9. Uso aceptable",
      paragraphs: ["No puedes, ni permitir que otros puedan:"],
      items: [
        "Usar el Servicio para fines ilícitos, fraudulentos, discriminatorios o que vulneren derechos de terceros, incluidos la intimidad, la propia imagen y la protección de datos.",
        "Introducir datos que no necesites, datos de menores sin autorización de sus padres o tutores, o categorías especiales de datos (salud, origen racial, creencias, etc.) que el Servicio no está pensado para tratar.",
        "Acceder o intentar acceder a cuentas, datos o sistemas de otros clientes, ni eludir, desactivar o probar las medidas de seguridad, autenticación o límites del Servicio.",
        "Hacer ingeniería inversa, descompilar o intentar obtener el código fuente, salvo en la medida en que la ley lo permita expresamente.",
        "Extraer datos de forma automatizada (scraping), sobrecargar la infraestructura, hacer pruebas de carga o de penetración sin nuestra autorización escrita.",
        "Introducir virus, código malicioso o cualquier elemento que pueda dañar el Servicio o a sus usuarios.",
        "Revender, sublicenciar, alquilar o poner el Servicio a disposición de terceros ajenos a tu Cuenta, ni usarlo para crear un producto competidor.",
        "Suplantar a otra persona o empresa, o falsear tu relación con ella.",
      ],
      after: [
        "Si incumples esta cláusula, podemos suspender de inmediato el acceso afectado, retirar el contenido ilícito y, cuando proceda, informar a las autoridades.",
      ],
    },
    {
      id: "datos",
      title: "10. Datos del Cliente y protección de datos",
      paragraphs: [
        "Los Datos del Cliente son del Cliente. Nos concedes una licencia limitada, no exclusiva y gratuita para alojarlos, copiarlos, procesarlos y mostrarlos únicamente en la medida necesaria para prestar el Servicio, mantener su seguridad y cumplir la ley.",
        "Respecto a los datos personales de huéspedes, acompañantes, propietarios y colaboradores, el Cliente es el responsable del tratamiento y nosotros actuamos como encargado, conforme al Acuerdo de Encargo de Tratamiento de Datos y a la Ley 172-13 sobre Protección de Datos de Carácter Personal. El Cliente garantiza que:",
      ],
      items: [
        "Cuenta con una base legal válida para recoger y tratar esos datos y, cuando la ley lo exija, con el consentimiento informado de sus titulares, en particular para fotografías y copias de documentos de identidad.",
        "Ha informado a los titulares del tratamiento y de que usa un proveedor tecnológico.",
        "Atiende sus solicitudes de acceso, rectificación, cancelación y oposición, y cumple las obligaciones de registro de huéspedes ante las autoridades competentes.",
        "Cumple el resto de normas aplicables a su actividad: licencias de alquiler turístico, impuestos, reglamentos del condominio y condiciones de las plataformas en las que publica.",
      ],
      after: [
        "Podemos elaborar estadísticas agregadas y anonimizadas sobre el uso del Servicio, que no permiten identificar al Cliente ni a ninguna persona, para mejorarlo y mantenerlo seguro.",
      ],
    },
    {
      id: "precios",
      title: "11. Planes, precios y facturación",
      paragraphs: [
        "Terminado el Acceso Anticipado, el Servicio se ofrecerá mediante Planes de suscripción mensual o anual. Las funciones, los límites (por ejemplo, número de alojamientos o de miembros del equipo) y el precio de cada Plan son los publicados en el sitio en el momento de contratar.",
      ],
      items: [
        "Precios: se expresan en dólares estadounidenses (USD). Salvo que se indique lo contrario, no incluyen el Impuesto sobre la Transferencia de Bienes Industrializados y Servicios (ITBIS) ni otros impuestos aplicables, que se añadirán a la factura cuando corresponda.",
        "Pago por adelantado y renovación automática: la suscripción se cobra al inicio de cada periodo (mensual o anual) y se renueva automáticamente por periodos iguales hasta que la canceles. Te avisaremos antes de cada renovación anual.",
        "Medio de pago: los pagos se procesan a través de un proveedor de pagos externo. Nosotros no almacenamos los números completos de tus tarjetas. Autorizas el cargo recurrente al medio de pago registrado.",
        "Cambios de Plan: si subes de Plan, el cambio es inmediato y se cobra la diferencia proporcional al periodo restante. Si bajas de Plan, el cambio se aplica al inicio del siguiente periodo. Si superas los límites de tu Plan, te pediremos que subas al Plan adecuado.",
        "Cambios de precio: te avisaremos con al menos treinta (30) días de antelación. El nuevo precio se aplica desde la siguiente renovación; si no estás de acuerdo, puedes cancelar antes de esa fecha.",
        "Impago: si un cobro falla, te avisaremos y lo reintentaremos. Si el pago sigue pendiente quince (15) días después del aviso, podremos limitar la Cuenta a solo lectura y, tras treinta (30) días más, suspenderla. Tus datos se conservarán según la cláusula 14.",
        "Reembolsos: los importes pagados no son reembolsables, tampoco por periodos parciales o no utilizados, salvo cuando estos Términos lo prevean expresamente, cuando el Servicio haya sido inaccesible por causa exclusivamente nuestra durante más de siete (7) días seguidos dentro del periodo pagado, o cuando la ley lo exija.",
        "Contracargos: si inicias un contracargo sin haberte puesto antes en contacto con nosotros, podremos suspender la Cuenta mientras se resuelve.",
        "Facturación: emitiremos los comprobantes fiscales que correspondan. Debes mantener actualizados tus datos de facturación; no respondemos de errores en comprobantes causados por datos incorrectos.",
        "Promociones: los descuentos, periodos gratuitos o precios especiales se rigen por las condiciones de cada oferta y no se acumulan salvo que se indique.",
      ],
      after: [`Consultas de facturación: ${e.billingEmail}.`],
    },
    {
      id: "disponibilidad",
      title: "12. Disponibilidad, soporte y copias de seguridad",
      paragraphs: [
        "Procuramos que el Servicio esté disponible de forma continua, pero no garantizamos que funcione sin interrupciones ni errores. Puede haber pausas por mantenimiento (que procuraremos programar en horas de poco uso), por fallos de proveedores de alojamiento, base de datos, correo o Plataformas de Terceros, o por causas de fuerza mayor. Salvo acuerdo escrito y firmado, no ofrecemos un acuerdo de nivel de servicio (SLA) ni compensaciones por indisponibilidad.",
        "El soporte se presta por correo electrónico en días hábiles y en español. Atenderemos las solicitudes en un plazo razonable según su gravedad.",
        "Hacemos copias de seguridad razonables, pero el Servicio no es un sistema de archivo. Te recomendamos exportar periódicamente tus datos importantes (por ejemplo, con la función Exportar de Reservas).",
      ],
    },
    {
      id: "propiedad",
      title: "13. Propiedad intelectual",
      paragraphs: [
        `El software, el diseño, las interfaces, la documentación, las marcas, los logotipos y los demás contenidos del Servicio pertenecen a ${e.brand} o a sus licenciantes y están protegidos por la Ley 65-00 sobre Derecho de Autor, la Ley 20-00 sobre Propiedad Industrial y los tratados internacionales. Mientras tu Cuenta esté activa y al corriente de pago, te concedemos un derecho de uso limitado, no exclusivo, intransferible y revocable, solo para tu actividad.`,
        "Si nos envías sugerencias o comentarios sobre el Servicio, podremos usarlos libremente y sin obligación de compensarte, sin que ello nos dé ningún derecho sobre los Datos del Cliente.",
      ],
    },
    {
      id: "baja",
      title: "14. Duración, cancelación, suspensión y efectos",
      paragraphs: [
        "El contrato dura mientras tengas una Cuenta. Puedes cancelar tu Plan o dar de baja la Cuenta en cualquier momento desde la aplicación o escribiéndonos. La cancelación de un Plan surte efecto al final del periodo ya pagado.",
        "Podemos suspender o cancelar el acceso, con aviso previo cuando sea razonable, si incumples estos Términos, si hay impago, si el uso pone en riesgo la seguridad del Servicio o de otros clientes, si lo exige la ley o una autoridad, o si dejamos de prestar el Servicio en general (en este último caso, con al menos sesenta (60) días de aviso y reembolso proporcional de lo pagado por adelantado).",
        "Tras la baja dispondrás de treinta (30) días para exportar tus datos. Pasado ese plazo los eliminaremos o anonimizaremos en un plazo razonable, salvo los que debamos conservar por obligación legal o para la defensa ante reclamaciones, incluidos los registros de aceptación de estos documentos y los datos de facturación.",
        "Las cláusulas que por su naturaleza deban sobrevivir a la terminación (pagos pendientes, propiedad intelectual, confidencialidad, exclusión de garantías, limitación de responsabilidad, indemnidad, ley aplicable y jurisdicción) seguirán vigentes.",
      ],
    },
    {
      id: "confidencialidad",
      title: "15. Confidencialidad",
      paragraphs: [
        "Cada parte mantendrá en confidencialidad la información no pública de la otra a la que acceda con motivo del Servicio, la usará solo para cumplir este contrato y la protegerá con al menos el mismo cuidado que aplica a su propia información confidencial. Esta obligación no se aplica a la información que sea pública sin culpa de quien la recibe, que ya conociera legítimamente o que deba revelar por mandato legal o judicial, en cuyo caso avisará a la otra parte cuando la ley lo permita.",
      ],
    },
    {
      id: "garantias",
      title: "16. Exclusión de garantías",
      paragraphs: [
        'En la máxima medida permitida por la ley aplicable, el Servicio se presta "tal cual" y "según disponibilidad", sin garantías de ningún tipo, expresas o implícitas, incluidas las de comerciabilidad, idoneidad para un fin concreto, no infracción, exactitud de los datos, ausencia de errores o funcionamiento ininterrumpido. Ninguna información o consejo, oral o escrito, crea una garantía que no figure expresamente en estos Términos.',
      ],
    },
    {
      id: "responsabilidad",
      title: "17. Limitación de responsabilidad",
      paragraphs: [
        `En la máxima medida permitida por la ley aplicable, ${e.brand}, sus socios, administradores, empleados, agentes y proveedores no serán responsables de:`,
      ],
      items: [
        "Daños indirectos, incidentales, especiales, punitivos o consecuentes, lucro cesante, pérdida de ingresos, de reservas, de clientela, de reputación, de datos o de oportunidades de negocio, aunque se haya advertido de su posibilidad.",
        "Sobreventas (overbooking), reservas dobles, fechas bloqueadas o liberadas por error, o cualquier perjuicio derivado de retrasos, fallos o datos erróneos en la sincronización con Plataformas de Terceros.",
        "Daños, robos, accidentes, lesiones, ruidos, impagos, cancelaciones o incumplimientos causados por huéspedes, propietarios, colaboradores, Torres u otros terceros, dentro o fuera de las propiedades.",
        "Sanciones, multas, impuestos, recargos o reclamaciones derivados de tu incumplimiento de las normas aplicables a tu actividad, incluidos el registro de huéspedes, las licencias turísticas, las obligaciones fiscales y la protección de los datos de tus huéspedes.",
        "La exactitud, legalidad o licitud de los Datos del Cliente.",
        "Fallos, cambios, suspensiones o decisiones de Plataformas de Terceros o de proveedores de internet, alojamiento, correo o pagos.",
        "Accesos no autorizados debidos a la falta de custodia de tus credenciales o a la asignación de permisos a personas inadecuadas.",
      ],
    },
    {
      id: "limite",
      title: "18. Límite máximo de responsabilidad",
      paragraphs: [
        `En la máxima medida permitida por la ley aplicable, la responsabilidad total y acumulada de ${e.brand} frente al Cliente y sus Usuarios, por cualquier causa y bajo cualquier fundamento (contractual, extracontractual o de otro tipo), se limita al importe efectivamente pagado por el Cliente a ${e.brand} durante los doce (12) meses anteriores al hecho que origina la reclamación o, si el Servicio fue gratuito durante ese periodo, a cien dólares estadounidenses (USD 100) o su equivalente en pesos dominicanos.`,
        "Las limitaciones de las cláusulas 16, 17 y 18 no se aplican a los daños causados por dolo o culpa grave, ni a los supuestos en los que la ley no permita limitar la responsabilidad. Reflejan un reparto de riesgos razonable que es parte esencial del precio del Servicio.",
      ],
    },
    {
      id: "indemnidad",
      title: "19. Indemnidad",
      paragraphs: [
        `Te comprometes a mantener indemne a ${e.brand}, sus socios, administradores y empleados, y a defenderlos, frente a cualquier reclamación, sanción, daño, gasto u honorario (incluidos los de abogados) que tenga su origen en: (a) los Datos del Cliente; (b) tu relación con huéspedes, propietarios, colaboradores, Torres o Plataformas de Terceros; (c) tu incumplimiento de estos Términos, del Acuerdo de Encargo de Tratamiento o de la ley; o (d) el uso del Servicio por las personas a las que diste acceso. Te avisaremos de la reclamación y colaboraremos razonablemente en la defensa, a tu cargo.`,
      ],
    },
    {
      id: "fuerza-mayor",
      title: "20. Fuerza mayor",
      paragraphs: [
        "Ninguna parte responderá del retraso o incumplimiento de sus obligaciones (salvo las de pago) causado por hechos fuera de su control razonable, como desastres naturales, huracanes, incendios, epidemias, guerras, actos de terrorismo, huelgas, cortes generales de electricidad o de internet, ataques informáticos a gran escala, fallos de proveedores esenciales o actos de autoridad. La parte afectada avisará a la otra y hará lo razonable para reducir sus efectos.",
      ],
    },
    {
      id: "cambios",
      title: "21. Cambios en estos Términos",
      paragraphs: [
        "Podemos actualizar estos Términos para reflejar cambios en el Servicio, en la ley o en nuestro negocio. Cada versión queda identificada con su número y fecha de vigencia. Si el cambio es importante, te avisaremos con al menos quince (15) días de antelación y te pediremos que aceptes la nueva versión al entrar en el Servicio. Si no la aceptas, no podrás seguir usándolo y podrás cancelar y exportar tus datos; si tenías un Plan de pago, te reembolsaremos la parte proporcional no consumida.",
      ],
    },
    {
      id: "notificaciones",
      title: "22. Comunicaciones y notificaciones",
      paragraphs: [
        "Aceptas recibir comunicaciones electrónicas relacionadas con el Servicio (avisos de cuenta, seguridad, facturación y cambios legales) en el correo de tu cuenta y dentro de la aplicación, y que esas comunicaciones cumplen cualquier requisito legal de forma escrita. Se entenderán recibidas el día de su envío. Debes mantener tu correo actualizado.",
        `Las notificaciones formales dirigidas a ${e.brand} deben enviarse a ${e.email}.`,
      ],
    },
    {
      id: "general",
      title: "23. Disposiciones generales",
      items: [
        `Cesión: no puedes ceder este contrato sin nuestro consentimiento escrito. ${e.brand} puede cederlo a una sociedad de su grupo o a quien adquiera su negocio o sus activos, avisándote previamente.`,
        "Acuerdo completo: estos Términos, la Política de Privacidad y el Acuerdo de Encargo de Tratamiento constituyen el acuerdo completo entre las partes sobre el Servicio y sustituyen cualquier comunicación anterior. Las condiciones de compra del Cliente no se aplican aunque se mencionen en un pedido.",
        "Divisibilidad: si alguna cláusula se considera nula o inaplicable, se ajustará al mínimo necesario y el resto seguirá vigente.",
        "No renuncia: que una parte no ejerza un derecho no supone renunciar a él.",
        "Partes independientes: nada de lo aquí dispuesto crea una sociedad, agencia, mandato ni relación laboral entre las partes.",
        "Idioma: estos Términos se redactan en español. Si existiera una traducción, prevalecerá la versión en español.",
        "Títulos: los títulos de las cláusulas son orientativos y no afectan a su interpretación.",
      ],
    },
    {
      id: "ley",
      title: "24. Ley aplicable, reclamaciones y jurisdicción",
      paragraphs: [
        `Estos Términos se rigen por las leyes de la ${e.country}, incluidas la Ley 126-02 sobre Comercio Electrónico, Documentos y Firmas Digitales y la Ley 172-13 sobre Protección de Datos de Carácter Personal.`,
        `Antes de iniciar cualquier acción, la parte que reclama notificará por escrito a la otra los hechos y su pretensión, y ambas intentarán resolverlo de buena fe durante treinta (30) días. Si no lo consiguen, se someterán a ${e.courts}, con renuncia a cualquier otro fuero que pudiera corresponderles, salvo que la ley imponga otro de forma imperativa.`,
        "En la medida permitida por la ley, cualquier reclamación derivada de este contrato deberá presentarse dentro del año siguiente a la fecha en que el reclamante tuvo o debió tener conocimiento de los hechos que la originan.",
      ],
    },
    {
      id: "contacto",
      title: "25. Contacto",
      paragraphs: [`Para cualquier consulta sobre estos Términos: ${e.email}. Domicilio: ${e.address}.`],
    },
  ],
};

export const PRIVACY: LegalDoc = {
  slug: "privacidad",
  title: "Política de Privacidad",
  version: "1.1",
  effectiveDate: "13 de diciembre de 2026",
  summary: [
    "Solo pedimos los datos necesarios para que el servicio funcione, y nunca los vendemos ni los usamos para publicidad.",
    "Los datos de tus huéspedes son tuyos: tú decides qué guardas y nosotros los tratamos solo por encargo tuyo.",
    "Usamos proveedores de confianza (base de datos, alojamiento, correo y pagos) que pueden estar fuera de la República Dominicana, siempre con garantías.",
    "Puedes acceder a tus datos, corregirlos, exportarlos o pedir que los borremos cuando quieras.",
    "El sitio web no usa cookies de publicidad ni de analítica.",
  ],
  sections: [
    {
      id: "responsable",
      title: "1. Quién es el responsable",
      paragraphs: [
        `El responsable del tratamiento de los datos personales descritos en esta política es ${e.legalName}, RNC ${e.taxId}, con domicilio en ${e.address} ("${e.brand}" o "nosotros").`,
        `Para cualquier asunto de privacidad o protección de datos puedes escribir a ${e.privacyEmail}.`,
        'Esta política se aplica al sitio web de HostMaker, a la aplicación web y a las comunicaciones relacionadas (en conjunto, el "Servicio"). Se complementa con los Términos y Condiciones y con el Acuerdo de Encargo de Tratamiento de Datos.',
      ],
    },
    {
      id: "roles",
      title: "2. Nuestros dos papeles: responsable y encargado",
      items: [
        "Como responsable tratamos los datos de los visitantes del sitio, de los Usuarios de la aplicación (titulares de cuenta y miembros de su equipo), del personal de las Torres y de quienes nos escriben.",
        "Como encargado tratamos, por cuenta de cada empresa cliente, los datos que esa empresa introduce sobre sus huéspedes, acompañantes, propietarios y colaboradores. En ese caso la empresa cliente es la responsable y decide qué datos se recogen y para qué; nosotros solo seguimos sus instrucciones.",
      ],
      after: [
        "Si eres huésped y quieres ejercer tus derechos sobre tus datos, dirígete al anfitrión o a la empresa con la que reservaste. Si nos escribes a nosotros, trasladaremos tu solicitud a esa empresa y la ayudaremos a atenderte.",
      ],
    },
    {
      id: "datos",
      title: "3. Qué datos tratamos",
      items: [
        "Visitantes del sitio web: datos técnicos que tu navegador envía al cargar cualquier página (dirección IP, tipo de navegador y sistema operativo, idioma, página de origen, fecha y hora). El sitio carga la tipografía desde Google Fonts, por lo que tu navegador se conecta a servidores de Google, que reciben tu dirección IP.",
        "Datos de cuenta: nombre, correo electrónico, contraseña (guardada cifrada por nuestro proveedor de autenticación; nunca la vemos), rol y empresa a la que perteneces.",
        "Si entras con Google: el nombre, el correo, la foto de perfil y el identificador que Google nos facilita. No accedemos a tu correo, tus contactos, tu calendario ni otros datos de tu cuenta de Google.",
        "Datos de la empresa cliente: nombre comercial, razón social, identificador fiscal, contacto, dirección y logotipo.",
        "Datos de facturación (cuando haya Planes de pago): titular, identificador fiscal, dirección de facturación, Plan, historial de pagos y comprobantes. Los datos de la tarjeta los trata directamente el proveedor de pagos; nosotros solo vemos datos parciales (por ejemplo, la marca y los últimos cuatro dígitos).",
        "Datos de gestión introducidos por el cliente: propiedades, reservas, canal de origen, fechas, huéspedes y acompañantes (nombre, contacto, nacionalidad, documento de identidad, fotografía), llegadas, salidas y notas.",
        "Datos de Torres: nombre de la Torre, personal de administración y recepción con acceso, y el registro de las llegadas y salidas que realizan.",
        "Comunicaciones y soporte: el contenido de los mensajes que nos envías y nuestras respuestas.",
        "Datos técnicos y de seguridad de la aplicación: dirección IP, navegador, fecha y hora de acceso, acciones relevantes y registros necesarios para proteger el Servicio (por ejemplo, frente a intentos repetidos de inicio de sesión).",
        "Prueba de aceptación: documento y versión aceptados, huella digital del texto, fecha y hora, dirección IP y navegador.",
      ],
    },
    {
      id: "origen",
      title: "4. De dónde obtenemos los datos",
      paragraphs: [
        "De ti, cuando te registras, usas el Servicio o nos escribes; de la empresa cliente que te invita a su equipo o que registra tus datos como huésped o propietario; de Google, si eliges iniciar sesión con Google; de las Plataformas de Terceros cuyos calendarios importa el cliente; y de tu navegador, de forma automática, al usar el sitio o la aplicación.",
      ],
    },
    {
      id: "finalidades",
      title: "5. Para qué los usamos y con qué base legal",
      items: [
        "Prestar el Servicio, crear y gestionar tu cuenta, tu empresa y tu equipo (ejecución del contrato).",
        "Gestionar los Planes, los cobros, la facturación y los comprobantes fiscales (ejecución del contrato y obligación legal).",
        "Mantener la seguridad, prevenir fraudes, abusos y accesos no autorizados, y resolver incidencias (interés legítimo).",
        "Enviarte correos operativos imprescindibles: confirmación de cuenta, invitaciones, recuperación de contraseña, avisos de seguridad, de facturación y de cambios en el Servicio o en estos documentos (ejecución del contrato).",
        "Atender tus consultas y solicitudes de soporte (ejecución del contrato e interés legítimo).",
        "Conservar la prueba de que aceptaste nuestros documentos legales y defendernos ante reclamaciones (interés legítimo y obligación legal).",
        "Mejorar el Servicio mediante estadísticas agregadas y anonimizadas de uso, que no identifican a nadie (interés legítimo).",
        "Enviarte novedades del producto, solo si lo aceptas expresamente; puedes darte de baja en cualquier momento desde el propio correo (consentimiento).",
        "Cumplir obligaciones legales y requerimientos de autoridades competentes (obligación legal).",
      ],
    },
    {
      id: "sensibles",
      title: "6. Documentos de identidad y fotografías",
      paragraphs: [
        "El Servicio permite que la empresa cliente guarde el documento de identidad y la fotografía de sus huéspedes para el registro y el control de acceso. La empresa cliente decide si los recoge y es responsable de contar con base legal y de informar a los huéspedes.",
        "Guardamos esos archivos en almacenamiento privado, accesible solo para los usuarios autorizados de esa empresa y, cuando hay un vínculo aprobado, para la recepción de la Torre correspondiente. No usamos las fotografías para reconocimiento facial ni para ningún tratamiento biométrico, ni las mostramos fuera de la Cuenta del cliente.",
      ],
    },
    {
      id: "no-hacemos",
      title: "7. Lo que no hacemos",
      items: [
        "No vendemos, alquilamos ni cedemos datos personales a terceros para sus propios fines.",
        "No usamos los datos para publicidad ni elaboramos perfiles con fines comerciales.",
        "No usamos cookies de publicidad, de redes sociales ni de analítica.",
        "No tomamos decisiones basadas únicamente en tratamientos automatizados que produzcan efectos jurídicos sobre ti.",
        "No usamos los Datos del Cliente para entrenar modelos de inteligencia artificial.",
      ],
    },
    {
      id: "destinatarios",
      title: "8. Con quién los compartimos",
      paragraphs: [
        "Solo con los proveedores que necesitamos para prestar el Servicio (subencargados), con contratos que les obligan a proteger los datos, a mantener la confidencialidad y a usarlos solo siguiendo nuestras instrucciones:",
      ],
      items: [
        "Supabase: base de datos, autenticación y almacenamiento de archivos.",
        "El proveedor de alojamiento del sitio y de la aplicación web.",
        "El proveedor de envío de correos operativos.",
        "El proveedor de pagos, cuando existan Planes de pago.",
        "Google: para el inicio de sesión con Google, si lo eliges, y para servir las tipografías del sitio.",
      ],
      after: [
        "Además, los datos de una reserva pueden verlos, dentro del Servicio, las personas a las que la empresa cliente da acceso (su equipo, los propietarios y, con vínculo aprobado, la recepción de la Torre).",
        "También podemos comunicar datos a autoridades públicas, tribunales o fuerzas del orden cuando lo exija la ley o una orden judicial, y a asesores profesionales sujetos a secreto. Si en el futuro la empresa se fusiona, se vende o transmite su negocio, los datos podrán pasar al adquirente, que quedará obligado por esta política; te avisaremos antes.",
        "Puedes pedirnos la lista actualizada de subencargados en cualquier momento.",
      ],
    },
    {
      id: "transferencias",
      title: "9. Transferencias internacionales",
      paragraphs: [
        `Algunos proveedores alojan o acceden a los datos fuera de la ${e.country}, por ejemplo en Estados Unidos o en la Unión Europea. En esos casos exigimos garantías adecuadas de protección y confidencialidad, como cláusulas contractuales y medidas de seguridad equivalentes a las de esta política. Al usar el Servicio consientes estas transferencias en la medida necesaria para prestarlo.`,
      ],
    },
    {
      id: "conservacion",
      title: "10. Cuánto tiempo los guardamos",
      items: [
        "Datos de cuenta, empresa y equipo: mientras la cuenta esté activa.",
        "Datos de gestión (propiedades, reservas, huéspedes): mientras la empresa cliente los mantenga o hasta la baja de la Cuenta. Después tendrá treinta (30) días para exportarlos y luego se eliminarán o anonimizarán en un plazo razonable, incluidas las copias de seguridad cuando roten.",
        "Datos de facturación y comprobantes: el plazo que exija la normativa fiscal y mercantil (en la República Dominicana, normalmente diez años).",
        "Registros de seguridad: el tiempo necesario para proteger el Servicio, normalmente no más de doce (12) meses.",
        "Comunicaciones y soporte: hasta tres (3) años desde la última interacción.",
        "Prueba de aceptación de documentos legales: durante la relación y, después, hasta que prescriban las acciones legales que pudieran derivarse de ella.",
        "Datos técnicos de las visitas al sitio: el tiempo que los conserven los registros de nuestro proveedor de alojamiento, normalmente no más de noventa (90) días.",
      ],
    },
    {
      id: "seguridad",
      title: "11. Seguridad",
      paragraphs: [
        "Aplicamos medidas técnicas y organizativas razonables según el riesgo: conexiones cifradas (HTTPS), contraseñas cifradas, cookies de sesión protegidas (httpOnly y seguras), control de acceso por empresa y por rol en la propia base de datos, almacenamiento privado de fotos y documentos, límites frente a intentos de acceso repetidos, principio de mínimo privilegio para nuestro personal y compromisos de confidencialidad.",
        "Ningún sistema es infalible. Si se produce una brecha de seguridad que afecte a tus datos, la investigaremos, tomaremos medidas para contenerla y te lo comunicaremos sin demora indebida, en lo posible dentro de las setenta y dos (72) horas siguientes a conocerla, con la información disponible sobre lo ocurrido y lo que puedes hacer.",
      ],
    },
    {
      id: "derechos",
      title: "12. Tus derechos",
      paragraphs: [
        "Conforme a la Ley 172-13 sobre Protección de Datos de Carácter Personal y demás normas aplicables, puedes ejercer en cualquier momento tus derechos de:",
      ],
      items: [
        "Acceso: saber qué datos tuyos tratamos y obtener una copia.",
        "Rectificación: corregir datos inexactos o incompletos.",
        "Cancelación o supresión: pedir que borremos tus datos cuando ya no sean necesarios.",
        "Oposición: oponerte a un tratamiento basado en nuestro interés legítimo o a recibir comunicaciones comerciales.",
        "Portabilidad: recibir tus datos en un formato estructurado y de uso común.",
        "Retirar tu consentimiento, cuando el tratamiento se base en él, sin que ello afecte a lo hecho antes.",
      ],
      after: [
        `Para ejercerlos, escribe a ${e.privacyEmail} desde el correo de tu cuenta, indicando qué derecho ejerces. Si no podemos verificar tu identidad, podremos pedirte información adicional. Responderemos en los plazos legales y, en todo caso, en un máximo de quince (15) días hábiles. El ejercicio de tus derechos es gratuito.`,
        "Algunos datos, como la prueba de aceptación o los datos de facturación, pueden conservarse aunque pidas su supresión, cuando lo exija la ley o sea necesario para la defensa ante reclamaciones; te lo explicaremos en la respuesta.",
        "Si consideras que no hemos atendido tus derechos, puedes interponer la acción de hábeas data ante los tribunales competentes, conforme a la Constitución y a la Ley 172-13. Si resides fuera de la República Dominicana, también puedes acudir a la autoridad de protección de datos de tu país.",
      ],
    },
    {
      id: "cookies",
      title: "13. Cookies y tecnologías similares",
      paragraphs: [
        "El sitio web de HostMaker no instala cookies propias ni de terceros con fines de publicidad o analítica. Solo carga recursos necesarios para mostrarse, como la tipografía de Google Fonts.",
        "La aplicación web usa únicamente cookies técnicas estrictamente necesarias para iniciar y mantener tu sesión de forma segura. No requieren consentimiento. Si algún día incorporamos cookies de otro tipo, te pediremos antes tu consentimiento y podrás rechazarlas. Puedes bloquear o borrar las cookies desde tu navegador, aunque entonces no podrás iniciar sesión en la aplicación.",
      ],
    },
    {
      id: "menores",
      title: "14. Menores de edad",
      paragraphs: [
        "El Servicio no está dirigido a menores de dieciocho (18) años, que no pueden crear cuentas. Si una empresa cliente registra a un menor como acompañante de una reserva, es responsabilidad suya contar con la autorización de sus padres o tutores y registrar solo los datos imprescindibles.",
      ],
    },
    {
      id: "enlaces",
      title: "15. Enlaces y servicios de terceros",
      paragraphs: [
        "El Servicio puede enlazar o conectarse con sitios y servicios de terceros, como Airbnb, Booking.com, Vrbo o Google. No controlamos sus prácticas de privacidad: te recomendamos leer sus propias políticas.",
      ],
    },
    {
      id: "cambios",
      title: "16. Cambios en esta política",
      paragraphs: [
        "Podemos actualizar esta política. Cada versión queda identificada con su número y fecha de vigencia. Si el cambio es importante, te avisaremos con antelación por correo o dentro de la aplicación y, cuando proceda, te pediremos que aceptes la nueva versión.",
      ],
    },
    {
      id: "contacto",
      title: "17. Contacto",
      paragraphs: [`Privacidad y protección de datos: ${e.privacyEmail}. Domicilio: ${e.address}.`],
    },
  ],
};

// ======================
// EV PLUS – Módulo Software
// ======================

// Lista de puntos (12 en total)
const POINTS = [
  {
    t: 1/13,
    title: "Plataforma backend",
    text: "Optimice sus operaciones comerciales con nuestra potente plataforma backend, la cual cuenta con Gestión de puntos de carga - Gestión de tarifas - Informes y análisis - Gestión de usuarios, Gestión de energía - Operaciones comerciales - Roaming - Gestión de clientes B2B - Mantenimiento remoto - Cumplimiento.",
    image: "img/software/point1.jpeg"
  },
  {
    t: 2/13,
    title: "Aplicaión móvil",
    text: "Una única aplicación que cubre los casos de uso de carga residencial y pública. Aumenta la satisfacción del conductor con su facilidad de uso. Conéctate directamente con Waze y otras aplicaciones de mapas para localizar cargadores. Disponible en Apple App Store y Google Play desde el 1 de abril de 2025. También hay un portal web disponible.",
    image: "img/software/point2.webp"
  },
  {
    t: 3/13,
    title: "Agnóstico del hardware",
    text: "Obtenga flexibilidad e interoperabilidad con OCPP. Integre su red de cargadores actual para disfrutar de todos los beneficios de Horizon. Horizon es compatible con miles de cargadores en todo el mundo. También dispone de roaming.",
    image: "img/software/point3.webp"
  },
  {
    t: 4/13,
    title: "Tome decisiones basadas en datos",
    text: "Obtenga datos valiosos sobre sus clientes y sus hábitos de carga. Utilice los informes y análisis integrados para identificar áreas de crecimiento y eliminar ineficiencias. Realice un seguimiento de métricas clave como ingresos totales, consumo de energía y adquisición de clientes. Utilice paneles de control en tiempo real para ver el estado de su red de un vistazo. Obtenga información práctica sobre el estado de los cargadores, los patrones de carga y el consumo de energía con análisis exhaustivos.",
    image: "img/software/point4.webp"
  },
  {
    t: 5/13,
    title: "Gestión dinámica de carga",
    text: "Optimice costos con una gestión energética eficiente. Al optimizar los horarios de carga, equilibrar la distribución de la carga y participar en eventos de respuesta a la demanda en todo el mercado para evitar la sobrecarga de la red, puede reducir los costos de infraestructura, minimizar la sobrecarga de la red y promover la sostenibilidad. Gestione eficientemente la energía disponible en el sitio. Instale múltiples estaciones de carga en un sitio con capacidad eléctrica limitada. Algoritmos especializados garantizan una carga optimizada.",
    image: "img/software/point5.webp"
  },
  {
    t: 6/13,
    title: "Experiencia de carga VIP",
    text: "Priorizar a los suscriptores sobre los usuarios ocasionales, creando incentivos adicionales. Los VIP reciben descuentos en todas las estaciones de carga de la red y, próximamente, también en las estaciones de roaming. ",
    image: "img/software/point6.webp"
  },
  {
    t: 7/13,
    title: "Atención al cliente",
    text: "Fomente el crecimiento y la fidelización con un servicio de atención al cliente dedicado. Garantice una experiencia positiva para los conductores de vehículos eléctricos e impulse el crecimiento de su negocio incorporando un equipo de expertos dedicados a la atención al usuario final, listos para asistir a los conductores y atender las consultas de los clientes en sus puntos de carga.",
    image: "img/software/point7.webp"
  },
  {
    t: 8/13,
    title: "Autorreparación con IA",
    text: "La IA autorreparadora de Horizon es capaz de reparar hasta el 70% de los problemas, mejorando la satisfacción del conductor. La IA autorreparadora reduce la necesidad de contactar con el soporte técnico y el tiempo de inactividad. Esto permite una mejor experiencia y mayores ingresos que las redes de la competencia.",
    image: "img/software/point8.webp"
  },
  {
    t: 9/13,
    title: "Gestión de socios",
    text: "Permita que los anfitriones de sitios gestionen y hagan crecer su negocio. Amplíe su red al asociarse con propietarios de estaciones de carga y anfitriones de sitios como unidades residenciales multifamiliares, restaurantes, centros comerciales o municipios. Permita que sus anfitriones y sus clientes tengan acceso individual al sistema, lo que les permitirá administrar cargadores, usuarios y consultar informes a través de diferentes roles de administrador. Brinde total transparencia entre usted y sus socios con informes mensuales de uso e ingresos, que incluyen los ingresos generados por las sesiones de carga y el estado de los pagos cobrados y pendientes.",
    image: "img/software/point9.webp"
  },
  {
    t: 10/13,
    title: "Seguridad de datos",
    text: "Seguridad de datos de nivel empresarial para empresas. Priorizamos las medidas avanzadas de seguridad de datos, implementando un conjunto completo de controles y adhiriéndonos a las mejores prácticas del sector para proteger sus datos y cumplir con las obligaciones globales de privacidad de datos. El Sistema de Gestión de Seguridad de la Información (SGSI) con certificación ISO garantiza un ciclo de vida de desarrollo de software seguro. La monitorización proactiva le mantendrá informado de cualquier anomalía, garantizando servicios de cobro ininterrumpidos y seguros. Autenticación segura, canales de comunicación cifrados y control de acceso avanzado para garantizar la protección de datos tanto de los usuarios como de la infraestructura. Cumplimos con los requisitos del Reglamento General de Protección de Datos (RGPD), lo que permite a nuestros clientes un cumplimiento normativo impecable.",
    image: "img/software/point10.webp"
  },
  {
    t: 11/13,
    title: "Carga en casa",
    text: "Aproveche una plataforma de gestión de carga de vehículos eléctricos que gestiona la carga en casa, en el trabajo y en espacios públicos, y aumente su cartera de clientes. Atienda diversas necesidades, como operadores de flotas que buscan soluciones de carga rentables para el trabajo y el hogar, o administradores de propiedades que necesitan una gestión eficiente de la red y la facturación a sus inquilinos. Utilice la programación inteligente para ahorrar dinero a sus clientes aprovechando las tarifas de electricidad fuera de las horas punta. Reembolse a los empleados que carguen los vehículos eléctricos de la empresa en casa. Controle el consumo de energía y facture a los inquilinos la carga de sus vehículos eléctricos en edificios multifamiliares.",
    image: "img/software/point11.webp"
  },
  {
    t: 12/13,
    title: "Migrar a Horizon",
    text: "A medida que el mercado madura, es posible que necesite más funciones, integraciones u opciones para crear experiencias de usuario personalizadas. Esto solo es posible con un software diseñado con flexibilidad, escalabilidad y personalización en mente. Si su solución de software actual limita su crecimiento, considere migrar a un CPMS que se adapte mejor a las cambiantes necesidades de su negocio. Hemos realizado múltiples migraciones exitosas desde otros sistemas. Seguimos procedimientos estrictos para garantizar la integración fluida de los cargadores existentes en nuestra plataforma, a la vez que proporcionamos un servicio continuo de la red.",
    image: "img/software/point12.webp"
  }
];

// ======================
// Elementos del DOM
// ======================
const stepsEl = document.getElementById('steps');
const panelTitle = document.getElementById('panel-title');
const panelText = document.getElementById('panel-text');
const bar = document.getElementById('bar');
const counter = document.getElementById('counter');
const stage = document.getElementById('stage');
const marker = document.getElementById('marker');
const hotspotsWrap = document.getElementById('hotspots');
const svg = document.getElementById('svg');
const imgBox = document.getElementById('image-box');

// ======================
// Crear botones de pasos
// ======================
POINTS.forEach((_, i) => {
  const b = document.createElement('button');
  b.textContent = i + 1;
  b.onclick = () => goTo(i, true);
  stepsEl.appendChild(b);
});

// ======================
// Cable y puntos en SVG
// ======================
const path = document.getElementById('cable');
const pathLen = path.getTotalLength();

function pt(t) {
  return path.getPointAtLength(t * pathLen);
}

function svgToClient(x, y) {
  const ptObj = svg.createSVGPoint();
  ptObj.x = x;
  ptObj.y = y;
  const sp = ptObj.matrixTransform(svg.getScreenCTM());
  const rect = stage.getBoundingClientRect();
  return { x: sp.x - rect.left, y: sp.y - rect.top };
}

// Crear hotspots
POINTS.forEach((p, i) => {
  const pos = pt(p.t);
  const c = svgToClient(pos.x, pos.y);
  const d = document.createElement('div');
  d.className = 'hotspot';
  d.style.left = c.x + 'px';
  d.style.top = c.y + 'px';
  d.innerHTML = '<span class="pulse"></span>';
  d.onclick = () => goTo(i, true);
  hotspotsWrap.appendChild(d);
});

// Reposicionar en resize
function reposition() {
  POINTS.forEach((p, i) => {
    const P = pt(p.t);
    const c = svgToClient(P.x, P.y);
    const el = hotspotsWrap.children[i];
    el.style.left = c.x + 'px';
    el.style.top = c.y + 'px';
  });
}
window.addEventListener('resize', () => requestAnimationFrame(reposition));

// ======================
// Animación del marcador
// ======================
let current = 0;
function animateMarker(fromT, toT, ms = 800) {
  const start = performance.now();
  function step(now) {
    const k = Math.min(1, (now - start) / ms);
    const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
    const t = fromT + (toT - fromT) * e;
    const P = pt(t);
    const c = svgToClient(P.x, P.y);
    marker.style.left = c.x + 'px';
    marker.style.top = c.y + 'px';
    if (k < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// ======================
// Actualizar panel
// ======================
function setActive(i) {
  [...stepsEl.children].forEach((b, k) => b.classList.toggle('active', k === i));
  panelTitle.textContent = `Punto ${i + 1} — ${POINTS[i].title}`;
  panelText.textContent = POINTS[i].text;
  bar.style.width = ((i + 1) / POINTS.length * 100) + '%';
  counter.textContent = `${i + 1} / ${POINTS.length}`;
  imgBox.textContent = "";
  const img = document.createElement('img');
  img.src = POINTS[i].image;

  // 🔥 Ajuste real
  img.style.width = "auto";
  img.style.height = "auto";
  img.style.maxWidth = "100%";   // llena el cuadro y recorta si sobra
  img.style.display = "block";     // elimina espacio fantasma

  imgBox.appendChild(img);
}


// ======================
// Ir a un punto
// ======================
function goTo(i, animate = false) {
  i = Math.max(0, Math.min(POINTS.length - 1, i));
  const from = POINTS[current].t, to = POINTS[i].t;
  current = i;
  setActive(i);
  animate ? animateMarker(from, to) : reposition();
}

// ======================
// Inicializar
// ======================
setTimeout(() => { goTo(0, false); reposition(); }, 0);

// ======================
// Menú móvil
// ======================
const toggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');
if (toggle && navMenu) {
  toggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });
}

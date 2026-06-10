// SPYWARE corporate interactions: dynamic content, animations, counters and secure form validation.
const services = [
  ['fa-user-shield', 'Auditorías de Seguridad', 'Revisión profesional de controles, configuraciones y prácticas para identificar brechas de seguridad.'],
  ['fa-bug-slash', 'Análisis de Vulnerabilidades', 'Detección y priorización de debilidades técnicas que podrían afectar sistemas y datos.'],
  ['fa-headset', 'Soporte Técnico', 'Asistencia especializada para resolver incidencias y mantener la continuidad operativa.'],
  ['fa-laptop-shield', 'Protección de Equipos', 'Fortalecimiento de estaciones, dispositivos y configuraciones frente a amenazas digitales.'],
  ['fa-network-wired', 'Administración de Redes', 'Gestión de conectividad, segmentación y buenas prácticas para infraestructuras confiables.'],
  ['fa-lightbulb', 'Consultoría Tecnológica', 'Orientación estratégica para seleccionar, implementar y mejorar soluciones tecnológicas.'],
  ['fa-shield-virus', 'Seguridad Informática', 'Controles preventivos y correctivos para proteger información, sistemas y usuarios.'],
  ['fa-server', 'Implementación de Soluciones TI', 'Despliegue ordenado de herramientas, plataformas y configuraciones empresariales.'],
  ['fa-chalkboard-user', 'Capacitación Tecnológica', 'Formación práctica para elevar la cultura digital y reducir riesgos humanos.'],
  ['fa-triangle-exclamation', 'Respuesta a Incidentes', 'Acompañamiento para contener, analizar y recuperar operaciones ante eventos de seguridad.']
];

const benefits = [
  ['fa-shield-heart', 'Protección Proactiva', 'Prevención y preparación para anticipar amenazas antes de que afecten la operación.'],
  ['fa-handshake-angle', 'Atención Personalizada', 'Soluciones ajustadas al contexto, tamaño y prioridades de cada cliente.'],
  ['fa-satellite-dish', 'Monitoreo Continuo', 'Supervisión constante para mantener visibilidad sobre riesgos tecnológicos.'],
  ['fa-screwdriver-wrench', 'Implementación Profesional', 'Ejecución con orden, documentación y buenas prácticas de seguridad.'],
  ['fa-user-gear', 'Soporte Especializado', 'Equipo técnico comprometido con respuestas claras y acompañamiento confiable.'],
  ['fa-chart-line', 'Mejora de Infraestructura', 'Optimización de redes, equipos y procesos para crecer con mayor seguridad.']
];

const team = [
  ['JA', 'JOHANS APARICIO', 'Ciberseguridad y Soluciones Tecnológicas', 'johans.aparicio5134@itse.ac.pa', 'Profesional apasionado por la ciberseguridad y las tecnologías de la información. Participa en el diseño e implementación de soluciones tecnológicas, análisis de seguridad y protección de infraestructuras digitales.'],
  ['AV', 'AROD EMIR VARGAS FLORES', 'Redes y Ciberseguridad', 'arod.vargas5192@itse.ac.pa', 'Profesional enfocado en administración de redes, protección de sistemas y fortalecimiento de infraestructuras tecnológicas.'],
  ['FT', 'FERNELIS TEUCAMA BARRIGÓN', 'Seguridad Informática y Soporte Técnico', 'fernelis.teucama4895@itse.ac.pa', 'Especialista en soporte tecnológico y seguridad informática, comprometido con la continuidad operativa y protección de entornos digitales.'],
  ['MM', 'MARVIN IVÁN MONTENEGRO GUERRERO', 'Infraestructura Tecnológica y Ciberseguridad', 'marvin.montenegro4600@itse.ac.pa', 'Orientado a la administración y protección de infraestructuras tecnológicas mediante buenas prácticas de seguridad.'],
  ['VC', 'VÍCTOR GERARDO CALDERÓN ARROCHA', 'Gestión de Seguridad y Redes', 'victor.calderon5092@itse.ac.pa', 'Profesional dedicado al monitoreo, protección de activos digitales y fortalecimiento de la seguridad de redes y sistemas.']
];

const faqs = [
  ['¿Qué servicios ofrecen?', 'Ofrecemos auditorías de seguridad, análisis de vulnerabilidades, soporte técnico, administración de redes, consultoría tecnológica, capacitación y respuesta a incidentes.'],
  ['¿Cómo funciona una auditoría?', 'Iniciamos con un diagnóstico, evaluamos controles y riesgos, documentamos hallazgos y proponemos acciones priorizadas para fortalecer la seguridad.'],
  ['¿Trabajan con empresas pequeñas?', 'Sí. Adaptamos el alcance de cada solución a pequeñas empresas, organizaciones, usuarios y equipos con necesidades específicas.'],
  ['¿Cómo solicitar una evaluación?', 'Puedes completar el formulario de contacto, escribir por WhatsApp al 6019-1535 o enviar un correo a johans.aparicio5134@itse.ac.pa.'],
  ['¿Brindan soporte remoto?', 'Sí. Brindamos orientación y soporte remoto cuando el caso lo permite, manteniendo buenas prácticas de confidencialidad y seguridad.']
];

const createCard = ([icon, title, text], index) => `
  <article class="service-card glass-card" data-aos="fade-up" data-aos-delay="${(index % 5) * 70}">
    <i class="fa-solid ${icon}" aria-hidden="true"></i>
    <h3>${title}</h3>
    <p>${text}</p>
    <button type="button" aria-label="Más información sobre ${title}">Más información <i class="fa-solid fa-arrow-right-long ml-1"></i></button>
  </article>`;

const servicesGrid = document.querySelector('#servicesGrid');
const benefitsGrid = document.querySelector('#benefitsGrid');
const teamGrid = document.querySelector('#teamGrid');
const faqList = document.querySelector('#faqList');

servicesGrid.innerHTML = services.map(createCard).join('');
benefitsGrid.innerHTML = benefits.map(([icon, title, text], index) => `
  <article class="benefit-card glass-card" data-aos="fade-left" data-aos-delay="${index * 60}">
    <i class="fa-solid ${icon}" aria-hidden="true"></i><h3>${title}</h3><p>${text}</p>
  </article>`).join('');
teamGrid.innerHTML = team.map(([initials, name, specialty, email, description], index) => `
  <article class="team-card glass-card" data-aos="fade-up" data-aos-delay="${index * 70}">
    <div class="avatar" aria-hidden="true">${initials}</div>
    <h3>${name}</h3>
    <p class="role">Técnico en Ciberseguridad</p>
    <p><strong>Especialidad:</strong> ${specialty}</p>
    <a href="mailto:${email}"><i class="fa-solid fa-envelope mr-2"></i>${email}</a>
    <p>${description}</p>
    <span class="founder">Miembro Fundador de SPYWARE</span>
  </article>`).join('');
faqList.innerHTML = faqs.map(([question, answer]) => `
  <article class="faq-item" data-aos="fade-up">
    <button class="faq-question" type="button"><span>${question}</span><i class="fa-solid fa-plus"></i></button>
    <div class="faq-answer">${answer}</div>
  </article>`).join('');

const menuButton = document.querySelector('#menuButton');
const mainMenu = document.querySelector('#mainMenu');
menuButton.addEventListener('click', () => {
  mainMenu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', mainMenu.classList.contains('open'));
});
mainMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => mainMenu.classList.remove('open')));

document.querySelectorAll('.faq-question').forEach((button) => {
  button.addEventListener('click', () => button.closest('.faq-item').classList.toggle('active'));
});

const animateCounters = () => {
  document.querySelectorAll('[data-count]').forEach((counter) => {
    if (counter.dataset.animated) return;
    const target = Number(counter.dataset.count);
    const duration = 1600;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      counter.textContent = Math.floor(progress * target);
      if (progress < 1) requestAnimationFrame(tick);
      else counter.dataset.animated = 'true';
    };
    requestAnimationFrame(tick);
  });
};

const counterObserver = new IntersectionObserver((entries) => {
  if (entries.some((entry) => entry.isIntersecting)) animateCounters();
}, { threshold: 0.35 });
document.querySelectorAll('.stat').forEach((stat) => counterObserver.observe(stat));

const form = document.querySelector('#contactForm');
const feedback = document.querySelector('#formFeedback');
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = [...form.querySelectorAll('input, textarea')];
  let valid = true;
  fields.forEach((field) => {
    const wrapper = field.closest('.form-row');
    const isEmailInvalid = field.type === 'email' && !emailRegex.test(field.value.trim());
    const isInvalid = !field.value.trim() || isEmailInvalid;
    wrapper.classList.toggle('error', isInvalid);
    if (isInvalid) valid = false;
  });
  feedback.style.color = valid ? '#67e8f9' : '#fb7185';
  feedback.textContent = valid ? 'Solicitud validada. Puedes enviarnos esta información por correo o WhatsApp para continuar.' : 'Por favor completa todos los campos con información válida.';
  if (valid) form.reset();
});

document.querySelector('#year').textContent = new Date().getFullYear();

if (window.AOS) AOS.init({ duration: 850, once: true, offset: 90 });
if (window.particlesJS) {
  particlesJS('particles-js', {
    particles: { number: { value: 76, density: { enable: true, value_area: 900 } }, color: { value: ['#06B6D4', '#2563EB', '#FFFFFF'] }, shape: { type: 'circle' }, opacity: { value: .38, random: true }, size: { value: 3, random: true }, line_linked: { enable: true, distance: 145, color: '#06B6D4', opacity: .18, width: 1 }, move: { enable: true, speed: 1.4, direction: 'none', random: true, out_mode: 'out' } },
    interactivity: { detect_on: 'canvas', events: { onhover: { enable: true, mode: 'grab' }, onclick: { enable: true, mode: 'push' }, resize: true }, modes: { grab: { distance: 180, line_linked: { opacity: .35 } }, push: { particles_nb: 3 } } },
    retina_detect: true
  });
}

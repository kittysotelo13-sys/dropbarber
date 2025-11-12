/* =====================
   SCRIPTS
   ===================== */

/* ---------------------------
   MODALES
   --------------------------- */
const overlay = document.getElementById('overlay');

function openDialog(id) {
  const dlg = document.getElementById(id + '-dialog');
  if (!dlg) return;
  dlg.style.display = 'block';
  overlay.style.display = 'block';
  dlg.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeDialog(id) {
  const dlg = document.getElementById(id + '-dialog');
  if (!dlg) return;
  dlg.style.display = 'none';
  dlg.setAttribute('aria-hidden', 'true');
  // hide overlay if no dialogs visible
  setTimeout(() => {
    if (!document.querySelector('.dialog[style*="display: block"]')) {
      overlay.style.display = 'none';
      document.body.style.overflow = 'auto';
    }
  }, 100);
}

function closeAllDialogs() {
  document.querySelectorAll('.dialog').forEach(d => {
    d.style.display = 'none';
    d.setAttribute('aria-hidden', 'true');
  });
  overlay.style.display = 'none';
  document.body.style.overflow = 'auto';
}

function toggleDialogSize(id) {
  const dlg = document.getElementById(id + '-dialog');
  if (!dlg) return;
  if (dlg.style.width === '90%') {
    dlg.style.width = '400px';
    dlg.style.height = 'auto';
  } else {
    dlg.style.width = '90%';
    dlg.style.height = '90%';
  }
}

/* close with ESC */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeAllDialogs();
});

/* ---------------------------
   FORM (simulado)
   --------------------------- */
function submitForm(e) {
  e.preventDefault();
  const form = e.target;
  const data = new FormData(form);
  // aquí podrías enviar por fetch a un endpoint real
  alert('Mensaje enviado. Pronto nos comunicaremos contigo — (simulación).');
  form.reset();
}

function resetForm() {
  const f = document.getElementById('contact-form');
  if (f) f.reset();
  
  // Limpiar mensajes de error si existen
  const errorMessages = document.querySelectorAll('.help-block');
  errorMessages.forEach(msg => msg.textContent = '');
  
  // Remover clase de error de los grupos de formulario
  const formGroups = document.querySelectorAll('.form-group');
  formGroups.forEach(group => group.classList.remove('has-error'));
  
  // Limpiar campos de texto individualmente por si acaso
  const inputs = f.querySelectorAll('input, textarea, select');
  inputs.forEach(input => {
    if (input.type !== 'submit' && input.type !== 'button') {
      input.value = '';
    }
  });
}

/* ---------------------
   CURSOR DE TIJERAS FIJO EN TODA LA PÁGINA
   --------------------- */
// Aplicar cursor de tijeras inmediatamente
const cursorTijeras = `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="32" width="32"><text y="28" font-size="28" fill="white">✂</text></svg>') 0 0, auto`;

// Aplicar a todo el body
document.body.style.cursor = cursorTijeras;

// Aplicar también a todos los elementos
document.addEventListener('DOMContentLoaded', () => {
  // Aplicar cursor de tijeras a todos los elementos
  const allElements = document.querySelectorAll('*');
  allElements.forEach(element => {
    element.style.cursor = cursorTijeras;
  });
  
  // Asegurarse de que el body también lo tenga
  document.body.style.cursor = cursorTijeras;
});

/* ---------------------------
   CARRUSEL: ajustar velocidad segun ancho
   --------------------------- */
(function adjustCarousel() {
  const track = document.getElementById('carousel-track');
  if (!track) return;
  // duplicar contenido para suavizar (ya duplicado en HTML)
  // velocidad basada en width
  function setAnim() {
    const w = track.scrollWidth;
    const time = Math.max(14, Math.min(28, Math.round(w / 60))); // entre 14 y 28s
    track.style.animation = `scroll ${time}s linear infinite`;
  }
  setAnim();
  window.addEventListener('resize', setAnim);
})();

/* ---------------------------
   Mejora accesibilidad: focus visible for keyboard nav
   --------------------------- */
document.addEventListener('keydown', e => {
  if (e.key === 'Tab') document.body.classList.add('user-is-tabbing');
});

/* ---------------------------
   Desplazamiento suave para anclas
   --------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  // Seleccionar todos los enlaces que apuntan a un elemento con ID
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80, // Ajustar por el header fijo
          behavior: 'smooth'
        });
      }
    });
  });
});

function goHome() {
  // Llevar al usuario a la página principal
  window.location = 'home.php';
}

/* ---------------------------
   Funciones para navegación segura entre páginas
   --------------------------- */
function focusContactOrGo() {
  // Verificar si estamos en la página de contacto
  if (window.location.pathname.includes('contact.php')) {
    const el = document.querySelector('input[name=name]');
    if (el) {
      el.focus();
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - 80,
        behavior: 'smooth'
      });
    }
  } else {
    // Redirigir a la página de contacto
    window.location = 'contact.php';
  }
}

function goToGalleryOrOpen() {
  // Verificar si estamos en la página de galería
  if (window.location.pathname.includes('gallery.php')) {
    const g = document.getElementById('gallery');
    if (g) g.scrollIntoView({
      behavior: 'smooth'
    });
  } else {
    // Redirigir a la página de galería
    window.location = 'gallery.php';
  }
}

/* ---------------------------
   Efecto de partículas para el hero section
   --------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  const hero = document.querySelector('.hero');
  if (hero) {
    // Crear contenedor de partículas
    const particleContainer = document.createElement('div');
    particleContainer.className = 'particle-container';
    particleContainer.style.cssText = `
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 1;
      pointer-events: none;
    `;
    hero.appendChild(particleContainer);
    
    // Crear partículas
    for (let i = 0; i < 30; i++) {
      const particle = document.createElement('div');
      particle.style.cssText = `
        position: absolute;
        width: ${Math.random() * 5 + 2}px;
        height: ${Math.random() * 5 + 2}px;
        background: rgba(212, 175, 55, ${Math.random() * 0.5 + 0.1});
        border-radius: 50%;
        top: ${Math.random() * 100}%;
        left: ${Math.random() * 100}%;
        animation: float ${Math.random() * 10 + 10}s infinite ease-in-out;
        opacity: 0;
      `;
      
      // Animación de flotar
      const style = document.createElement('style');
      style.textContent = `
        @keyframes float {
          0% {
            transform: translate(0, 0) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) rotate(360deg);
            opacity: 0;
          }
        }
      `;
      document.head.appendChild(style);
      
      particleContainer.appendChild(particle);
      
      // Iniciar animación con retraso aleatorio
      setTimeout(() => {
        particle.style.animationPlayState = 'running';
      }, Math.random() * 5000);
    }
  }
});

/* ---------------------------
   Seguridad: Bloquear clic derecho y PrintScreen
   --------------------------- */
document.addEventListener('contextmenu', function(e) {
  e.preventDefault();
});

document.addEventListener('keydown', function(e) {
  // Bloquear PrintScreen (F12 también puede usarse para capturas en algunos navegadores)
  if (e.key === 'PrintScreen' || e.key === 'F12') {
    e.preventDefault();
  }
  
  // Bloquear combinaciones de teclas comunes para capturas
  if (e.ctrlKey && (e.key === 'p' || e.key === 'P')) {
    e.preventDefault();
  }
  
  if (e.altKey && e.key === 'PrintScreen') {
    e.preventDefault();
  }
});

// ==========================================
// 1. MENÚ HAMBURGUESA
// ==========================================

const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

if (menuToggle && navMenu) {

    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('activo');
    });

    // Cerrar menú al seleccionar una sección
    document.querySelectorAll('#nav-menu a').forEach(enlace => {
        enlace.addEventListener('click', () => {
            navMenu.classList.remove('activo');
        });
    });
}


// ==========================================
// 2. ACORDEÓN DE PREGUNTAS FRECUENTES
// ==========================================

const preguntas = document.querySelectorAll('.acordeon-titulo');

preguntas.forEach(boton => {

    boton.addEventListener('click', () => {

        const item = boton.parentElement;
        item.classList.toggle('activo');

        const signo = boton.querySelector('span');

        if (signo) {
            signo.textContent = item.classList.contains('activo')
                ? '−'
                : '+';
        }

        // Accesibilidad
        boton.setAttribute(
            'aria-expanded',
            item.classList.contains('activo')
        );
    });

});


// ==========================================
// 3. VALIDACIÓN DEL FORMULARIO
// ==========================================

const formulario = document.getElementById('form-inscripcion');

// Coincide con el HTML anterior
const feedback = document.getElementById('mensaje-formulario');

if (formulario && feedback) {

    formulario.addEventListener('submit', function(evento) {

        evento.preventDefault();

        const nombre = document.getElementById('nombre')?.value.trim() || '';
        const correo = document.getElementById('correo')?.value.trim() || '';
        const telefono = document.getElementById('telefono')?.value.trim() || '';
        const programa = document.getElementById('programa')?.value || '';
        const mensaje = document.getElementById('mensaje')?.value.trim() || '';

        // Comprobar campos
        if (!nombre || !correo || !telefono || !programa || !mensaje) {

            feedback.style.color = '#d90429';
            feedback.textContent =
                '⚠️ Por favor, completa todos los campos obligatorios.';

            return;
        }

        // Validar correo electrónico
        const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!formatoCorreo.test(correo)) {

            feedback.style.color = '#d90429';
            feedback.textContent =
                '⚠️ Ingresa un correo electrónico válido.';

            return;
        }

        // Mensaje de confirmación
        feedback.style.color = '#15803d';

        feedback.textContent =
            `✅ ¡Gracias, ${nombre}! Tu solicitud para ${programa} fue registrada en esta demostración.`;

        formulario.reset();

    });

}

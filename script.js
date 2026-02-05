document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.cat-btn');
    const sections = document.querySelectorAll('.menu-section');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-target');

            // Actualizar botones
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });

            // Mostrar sección
            sections.forEach(sec => {
                sec.classList.remove('active');
                if (sec.id === target) sec.classList.add('active');
            });

            // Scroll arriba
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });
});

// Dentro de tu buttons.forEach(btn => { btn.addEventListener('click', () => { ...
// Agrega un pequeño "shake" al botón cuando se activa
btn.style.animation = 'none';
setTimeout(() => {
    btn.style.animation = 'shake 0.2s ease-in-out';
}, 10);


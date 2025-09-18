// Cargar header y footer
window.addEventListener('DOMContentLoaded', () => {
    includeComponent('components/header.html', 'header');
    includeComponent('components/footer.html', 'footer');

    setupNavbarToggle(); // Menú móvil
});

// Función para incluir archivos HTML externos
function includeComponent(file, tag) {
    fetch(file)
    .then(res => res.text())
    .then(html => {
        document.querySelector(tag).innerHTML;
    })
    .catch(err => console.error('Error cargando ${tag}:'));
}

// Función para abrir/cerrar menú(menú responsive)
function setupNavbarToggle() {
    document.addEventListener('click', function (e) {
        const toggle = document.querySelector('.menu-toggle');
        const menu = document.querySelector('.nav-menu');

        if(toggle && menu) {
            if(e.target === toggle || toggle.contains(e.target)) {
                menu.classList.toggle('open');
            }
        }
    });
}
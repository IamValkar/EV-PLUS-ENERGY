document.addEventListener('DOMContentLoaded', () => {
    console.log("✅ productos.js cargado");

    const productos = document.querySelectorAll('.card-producto');
    const filtros = document.querySelectorAll('[data-filtro]');
    const mensajeVacio = document.getElementById('mensaje-vacio');

    // Filtro por categoría 
    filtros.forEach(boton => {
        boton.addEventListener('click', () => {
            const categoria = boton.dataset.filtro;
            filtrarProductos(categoria);
            activarBoton(boton);
        });
    });

    // Función de filtrado
    function filtrarProductos(categoria = 'todos') {
        let totalVisible = 0;

        productos.forEach(card => {
            const tipo = card.dataset.tipo.toLowerCase();
            const coincideCategoria = categoria === 'todos' || tipo === categoria;

            if (coincideCategoria) {
                card.style.display = 'flex';
                card.classList.remove('fade-out');
                card.classList.add('fade-in');
                totalVisible++;
            } else {
                card.classList.remove('fade-in');
                card.classList.add('fade-out');
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });

        mensajeVacio.style.display = totalVisible === 0 ? 'block' : 'none';
    }

    // Activar visualmente el botón activo
    function activarBoton(boton) {
        filtros.forEach(btn => btn.classList.remove('activo'));
        boton.classList.add('activo');
    }
});

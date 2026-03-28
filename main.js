/**
 * Práctica N° 2 - INF560
 * William Luna Marca
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. MENÚ MÓVIL ---
    const menuBtn = document.getElementById('mobile-menu');
    const menu = document.getElementById('nav-menu');

    if (menuBtn && menu) {
        menuBtn.addEventListener('click', () => {
            menu.classList.toggle('active');
        });
    }

    // --- 2. GALERÍA LIGHTBOX ---
    const images = document.querySelectorAll('.gallery-item img');
    
    // Crear el fondo oscuro del modal
    const modal = document.createElement('div');
    modal.style.cssText = 'position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.9); display:none; justify-content:center; align-items:center; z-index:2000; cursor:pointer;';
    document.body.appendChild(modal);

    images.forEach(img => {
        img.addEventListener('click', () => {
            modal.innerHTML = `<img src="${img.src}" style="max-width:90%; max-height:80%; border:3px solid white; border-radius:5px;">`;
            modal.style.display = 'flex';
        });
    });

    modal.addEventListener('click', () => { modal.style.display = 'none'; });

    // --- 3. SCROLL REVEAL (Funcionalidad Extra) ---
    const cards = document.querySelectorAll('.card');
    
    const reveal = () => {
        cards.forEach(card => {
            const cardTop = card.getBoundingClientRect().top;
            if (cardTop < window.innerHeight - 100) {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }
        });
    };

    // Estilo inicial para el reveal
    cards.forEach(c => {
        c.style.opacity = '0';
        c.style.transform = 'translateY(30px)';
        c.style.transition = 'all 0.6s ease-out';
    });

    window.addEventListener('scroll', reveal);
    reveal(); // Ejecutar al cargar
});
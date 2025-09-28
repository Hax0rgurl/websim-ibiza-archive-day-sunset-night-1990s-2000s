// js/lightbox.js
let currentGallery = [];
let currentIndex = 0;
let lightboxEl, imageEl, infoEl, prevBtn, nextBtn, closeBtn;

function render() {
    if (!lightboxEl || !imageEl || !infoEl || currentGallery.length === 0) return;
    const shot = currentGallery[currentIndex];
    imageEl.src = shot.image;
    imageEl.alt = shot.alt;
    infoEl.innerHTML = `
        <strong>${shot.venue}</strong> • ${shot.year}<br>
        ${shot.tags.join(' • ')}<br>
        ${currentIndex + 1} of ${currentGallery.length}
    `;
}

export function open(index, gallery) {
    currentGallery = gallery;
    currentIndex = index;
    render();
    if (lightboxEl) {
        lightboxEl.classList.add('active');
        document.body.style.overflow = 'hidden';
        if(closeBtn) closeBtn.focus();
    }
}

export function close() {
    if (lightboxEl) {
        lightboxEl.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function navigate(direction) {
    if (direction === 'next') {
        currentIndex = (currentIndex + 1) % currentGallery.length;
    } else {
        currentIndex = (currentIndex - 1 + currentGallery.length) % currentGallery.length;
    }
    render();
}

export function init() {
    lightboxEl = document.getElementById('lightbox');
    imageEl = document.getElementById('lightboxImage');
    infoEl = document.getElementById('lightboxInfo');
    prevBtn = document.getElementById('lightboxPrev');
    nextBtn = document.getElementById('lightboxNext');
    closeBtn = document.getElementById('lightboxClose');

    if (!lightboxEl || !closeBtn || !prevBtn || !nextBtn) return;

    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', () => navigate('prev'));
    nextBtn.addEventListener('click', () => navigate('next'));

    lightboxEl.addEventListener('click', (e) => {
        if (e.target.id === 'lightbox') {
            close();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (lightboxEl.classList.contains('active')) {
            switch (e.key) {
                case 'Escape':
                    close();
                    break;
                case 'ArrowLeft':
                    navigate('prev');
                    break;
                case 'ArrowRight':
                    navigate('next');
                    break;
            }
        }
    });
}
// js/lightbox.js
let currentGallery = [];
let currentIndex = 0;
const lightboxEl = document.getElementById('lightbox');
const imageEl = document.getElementById('lightboxImage');
const infoEl = document.getElementById('lightboxInfo');
const prevBtn = document.getElementById('lightboxPrev');
const nextBtn = document.getElementById('lightboxNext');
const closeBtn = document.getElementById('lightboxClose');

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
    lightboxEl.classList.add('active');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
}

export function close() {
    lightboxEl.classList.remove('active');
    document.body.style.overflow = '';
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
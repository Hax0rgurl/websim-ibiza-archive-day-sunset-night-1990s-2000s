// Lightbox functionality
class LightboxManager {
    constructor() {
        this.currentIndex = 0;
        this.isActive = false;
        this.setupEventListeners();
    }

    open(index) {
        this.currentIndex = index;
        const lightbox = document.getElementById('lightbox');
        const image = document.getElementById('lightboxImage');
        const info = document.getElementById('lightboxInfo');

        const shots = window.galleryManager.getFilteredGallery();
        const shot = shots[index];

        if (!shot) return;

        image.src = shot.image;
        image.alt = shot.alt;
        info.innerHTML = `
            <strong>${shot.venue}</strong> • ${shot.year}<br>
            ${shot.tags.join(' • ')}<br>
            ${index + 1} of ${shots.length}
        `;

        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
        this.isActive = true;

        // Focus management
        document.getElementById('lightboxClose').focus();
    }

    close() {
        const lightbox = document.getElementById('lightbox');
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
        this.isActive = false;
    }

    navigate(direction) {
        const shots = window.galleryManager.getFilteredGallery();
        if (direction === 'next') {
            this.currentIndex = (this.currentIndex + 1) % shots.length;
        } else {
            this.currentIndex = (this.currentIndex - 1 + shots.length) % shots.length;
        }
        this.open(this.currentIndex);
    }

    setupEventListeners() {
        // Lightbox controls
        document.addEventListener('DOMContentLoaded', () => {
            const closeBtn = document.getElementById('lightboxClose');
            const prevBtn = document.getElementById('lightboxPrev');
            const nextBtn = document.getElementById('lightboxNext');
            const lightbox = document.getElementById('lightbox');

            if (closeBtn) closeBtn.addEventListener('click', () => this.close());
            if (prevBtn) prevBtn.addEventListener('click', () => this.navigate('prev'));
            if (nextBtn) nextBtn.addEventListener('click', () => this.navigate('next'));

            // Close lightbox on background click
            if (lightbox) {
                lightbox.addEventListener('click', (e) => {
                    if (e.target.id === 'lightbox') {
                        this.close();
                    }
                });
            }
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (this.isActive) {
                switch (e.key) {
                    case 'Escape':
                        this.close();
                        break;
                    case 'ArrowLeft':
                        this.navigate('prev');
                        break;
                    case 'ArrowRight':
                        this.navigate('next');
                        break;
                }
            }
        });
    }
}

// Export singleton instance
window.lightboxManager = new LightboxManager();
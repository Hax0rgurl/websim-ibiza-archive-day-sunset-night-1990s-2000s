// Gallery rendering and management
class GalleryManager {
    constructor() {
        this.currentGallery = [];
        this.filteredGallery = [];
    }

    setGalleryData(shots) {
        this.currentGallery = shots || [];
        this.filteredGallery = [...this.currentGallery];
    }

    getFilteredGallery() {
        return this.filteredGallery;
    }

    filterByYear(year) {
        if (year) {
            this.filteredGallery = this.currentGallery.filter(shot => shot.year.toString() === year);
        } else {
            this.filteredGallery = [...this.currentGallery];
        }
        this.render();
    }

    filterBySearch(query) {
        const searchTerm = query.toLowerCase();
        this.filteredGallery = this.currentGallery.filter(shot => 
            shot.venue.toLowerCase().includes(searchTerm) ||
            shot.tags.some(tag => tag.toLowerCase().includes(searchTerm)) ||
            shot.year.toString().includes(searchTerm)
        );
        this.render();
    }

    filterByTag(filter) {
        if (filter === 'all') {
            this.filteredGallery = [...this.currentGallery];
        } else {
            this.filteredGallery = this.currentGallery.filter(shot => 
                shot.tags.some(tag => tag.toLowerCase().includes(filter.toLowerCase())) ||
                shot.venue.toLowerCase().includes(filter.toLowerCase())
            );
        }
        this.render();
    }

    combineFilters(year, searchQuery, tagFilter) {
        let baseGallery = year ? 
            this.currentGallery.filter(shot => shot.year.toString() === year) : 
            this.currentGallery;

        if (searchQuery) {
            const searchTerm = searchQuery.toLowerCase();
            baseGallery = baseGallery.filter(shot => 
                shot.venue.toLowerCase().includes(searchTerm) ||
                shot.tags.some(tag => tag.toLowerCase().includes(searchTerm)) ||
                shot.year.toString().includes(searchTerm)
            );
        }

        if (tagFilter && tagFilter !== 'all') {
            baseGallery = baseGallery.filter(shot => 
                shot.tags.some(tag => tag.toLowerCase().includes(tagFilter.toLowerCase())) ||
                shot.venue.toLowerCase().includes(tagFilter.toLowerCase())
            );
        }

        this.filteredGallery = baseGallery;
        this.render();
    }

    render() {
        const grid = document.getElementById('galleryGrid');
        if (!grid) return;

        if (this.filteredGallery.length === 0) {
            grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #666;">No images match your criteria.</p>';
            return;
        }

        grid.innerHTML = this.filteredGallery.map((shot, index) => `
            <div class="gallery-item" data-index="${index}" role="button" tabindex="0" aria-label="View ${shot.venue} image">
                <img src="${shot.image}" alt="${shot.alt}" loading="lazy">
                <div class="gallery-caption">
                    <strong>${shot.venue}</strong> • ${shot.year}<br>
                    ${shot.tags.slice(0, 3).join(' • ')}
                </div>
            </div>
        `).join('');

        // Add click handlers
        grid.querySelectorAll('.gallery-item').forEach((item, index) => {
            item.addEventListener('click', () => window.lightboxManager.open(index));
            item.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    window.lightboxManager.open(index);
                }
            });
        });
    }

    lazyLoadImages() {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        observer.unobserve(img);
                    }
                });
            });

            document.querySelectorAll('img[data-src]').forEach(img => {
                imageObserver.observe(img);
            });
        }
    }
}

// Export singleton instance
window.galleryManager = new GalleryManager();
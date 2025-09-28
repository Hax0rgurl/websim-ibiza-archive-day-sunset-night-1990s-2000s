// js/gallery.js
import { open as openLightbox } from './lightbox.js';

let baseShots = [];
let currentSourceShots = [];
let filteredShots = [];

let gridEl;
let searchInput;
let filterPillsContainer;

function render() {
    if (!gridEl) return;

    if (filteredShots.length === 0) {
        gridEl.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #666;">No images match your criteria.</p>';
        return;
    }

    gridEl.innerHTML = filteredShots.map((shot, index) => `
        <div class="gallery-item" data-index="${index}" role="button" tabindex="0" aria-label="View ${shot.venue} image">
            <img src="${shot.image}" alt="${shot.alt}" loading="lazy">
            <div class="gallery-caption">
                <strong>${shot.venue}</strong> • ${shot.year}<br>
                ${shot.tags.slice(0, 3).join(' • ')}
            </div>
        </div>
    `).join('');

    gridEl.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', () => {
            const index = parseInt(item.dataset.index, 10);
            const shot = filteredShots[index];
            window.dispatchEvent(new CustomEvent('arg:shotViewed', { detail: { id: shot.id } }));
            openLightbox(index, filteredShots);
        });
        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const index = parseInt(item.dataset.index, 10);
                openLightbox(index, filteredShots);
            }
        });
    });
}

function applyFiltersAndSearch() {
    if (!filterPillsContainer || !searchInput) return;
    const searchTerm = (searchInput.value || '').toLowerCase();
    const activeFilterPill = filterPillsContainer.querySelector('.filter-pill.active');
    const filterTag = activeFilterPill ? activeFilterPill.dataset.filter : 'all';

    filteredShots = currentSourceShots.filter(shot => {
        const matchesSearch = !searchTerm ||
            shot.venue.toLowerCase().includes(searchTerm) ||
            shot.tags.some(tag => tag.toLowerCase().includes(searchTerm)) ||
            shot.year.toString().includes(searchTerm);

        const matchesFilter = filterTag === 'all' ||
            shot.tags.some(tag => tag.toLowerCase().includes(filterTag.toLowerCase())) ||
            shot.venue.toLowerCase().replace(/[^a-z0-9]/g, '-').includes(filterTag.toLowerCase());
        
        return matchesSearch && matchesFilter;
    });

    render();
}

export function setSourceByYear(year) {
    if (year) {
        currentSourceShots = baseShots.filter(shot => shot.year.toString() === year);
    } else {
        currentSourceShots = [...baseShots];
    }
    applyFiltersAndSearch();
}

export function init(shots) {
    gridEl = document.getElementById('galleryGrid');
    searchInput = document.getElementById('searchInput');
    filterPillsContainer = document.getElementById('filterPills');

    baseShots = shots;
    currentSourceShots = [...shots];

    if (!gridEl || !searchInput || !filterPillsContainer) return;

    let searchTimeout;
    searchInput.addEventListener('input', () => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(applyFiltersAndSearch, 300);
    });

    filterPillsContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('filter-pill')) {
            filterPillsContainer.querySelectorAll('.filter-pill').forEach(pill => pill.classList.remove('active'));
            e.target.classList.add('active');
            applyFiltersAndSearch();
        }
    });

    applyFiltersAndSearch();
}
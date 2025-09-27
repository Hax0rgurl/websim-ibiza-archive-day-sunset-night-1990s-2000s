// Global state
let currentGallery = [];
let filteredGallery = [];
let currentLightboxIndex = 0;

// Data loading
async function loadGalleryData(timeOfDay) {
    try {
        const response = await fetch(`data/shots/${timeOfDay}.json`);
        return await response.json();
    } catch (error) {
        console.error('Error loading gallery data:', error);
        return { shots: [] };
    }
}

// Gallery initialization
async function initializeGallery(timeOfDay) {
    const data = await loadGalleryData(timeOfDay);
    currentGallery = data.shots || [];
    filteredGallery = [...currentGallery];
    
    renderGallery();
    setupEventListeners();
    setupKeyboardNavigation();
}

// Render gallery grid
function renderGallery() {
    const grid = document.getElementById('galleryGrid');
    
    if (filteredGallery.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #666;">No images match your criteria.</p>';
        return;
    }
    
    grid.innerHTML = filteredGallery.map((shot, index) => `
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
        item.addEventListener('click', () => openLightbox(index));
        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openLightbox(index);
            }
        });
    });
}

// Search functionality
function handleSearch(query) {
    const searchTerm = query.toLowerCase();
    filteredGallery = currentGallery.filter(shot => 
        shot.venue.toLowerCase().includes(searchTerm) ||
        shot.tags.some(tag => tag.toLowerCase().includes(searchTerm)) ||
        shot.year.toString().includes(searchTerm)
    );
    renderGallery();
}

// Filter functionality
function handleFilter(filter) {
    if (filter === 'all') {
        filteredGallery = [...currentGallery];
    } else {
        filteredGallery = currentGallery.filter(shot => 
            shot.tags.some(tag => tag.toLowerCase().includes(filter.toLowerCase())) ||
            shot.venue.toLowerCase().includes(filter.toLowerCase())
        );
    }
    renderGallery();
}

// Lightbox functionality
function openLightbox(index) {
    currentLightboxIndex = index;
    const lightbox = document.getElementById('lightbox');
    const image = document.getElementById('lightboxImage');
    const info = document.getElementById('lightboxInfo');
    
    const shot = filteredGallery[index];
    image.src = shot.image;
    image.alt = shot.alt;
    info.innerHTML = `
        <strong>${shot.venue}</strong> • ${shot.year}<br>
        ${shot.tags.join(' • ')}<br>
        ${index + 1} of ${filteredGallery.length}
    `;
    
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Focus management
    document.getElementById('lightboxClose').focus();
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function navigateLightbox(direction) {
    if (direction === 'next') {
        currentLightboxIndex = (currentLightboxIndex + 1) % filteredGallery.length;
    } else {
        currentLightboxIndex = (currentLightboxIndex - 1 + filteredGallery.length) % filteredGallery.length;
    }
    openLightbox(currentLightboxIndex);
}

// Event listeners
function setupEventListeners() {
    // Search
    const searchInput = document.getElementById('searchInput');
    let searchTimeout;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            handleSearch(e.target.value);
        }, 300);
    });
    
    // Filters
    document.getElementById('filterPills').addEventListener('click', (e) => {
        if (e.target.classList.contains('filter-pill')) {
            // Update active state
            document.querySelectorAll('.filter-pill').forEach(pill => 
                pill.classList.remove('active')
            );
            e.target.classList.add('active');
            
            // Apply filter
            handleFilter(e.target.dataset.filter);
        }
    });
    
    // Lightbox controls
    document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
    document.getElementById('lightboxPrev').addEventListener('click', () => navigateLightbox('prev'));
    document.getElementById('lightboxNext').addEventListener('click', () => navigateLightbox('next'));
    
    // Close lightbox on background click
    document.getElementById('lightbox').addEventListener('click', (e) => {
        if (e.target.id === 'lightbox') {
            closeLightbox();
        }
    });
}

// Keyboard navigation
function setupKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        const lightbox = document.getElementById('lightbox');
        
        if (lightbox.classList.contains('active')) {
            switch (e.key) {
                case 'Escape':
                    closeLightbox();
                    break;
                case 'ArrowLeft':
                    navigateLightbox('prev');
                    break;
                case 'ArrowRight':
                    navigateLightbox('next');
                    break;
            }
        }
    });
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Performance optimizations
function lazyLoadImages() {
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


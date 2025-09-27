// Global state
let currentGallery = [];
let filteredGallery = [];
let currentLightboxIndex = 0;
let musicData = null;
let djData = null;
let selectedYear = null;

// Data loading
async function loadGalleryData(timeOfDay) {
    try {
        const response = await fetch(`data/shots/${timeOfDay}.json`);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        return await response.json();
    } catch (error) {
        console.error('Error loading gallery data:', error);
        return { shots: [] };
    }
}

async function loadMusicData() {
    try {
        const [tracksResponse, djsResponse] = await Promise.all([
            fetch('data/tracks.json'),
            fetch('data/djs.json')
        ]);
        if (!tracksResponse.ok) throw new Error(`HTTP error! status: ${tracksResponse.status} on tracks.json`);
        if (!djsResponse.ok) throw new Error(`HTTP error! status: ${djsResponse.status} on djs.json`);

        musicData = await tracksResponse.json();
        djData = await djsResponse.json();
        return { musicData, djData };
    } catch (error) {
        console.error('Error loading music data:', error);
        return { musicData: { music_archive: { years: {} } }, djData: { dj_profiles: { djs: [] } } };
    }
}

// Gallery initialization
export async function initializeGallery(timeOfDay) {
    const galleryMain = document.querySelector('.gallery-main');
    if (galleryMain) {
        galleryMain.classList.add('loading');
        galleryMain.insertAdjacentHTML('afterbegin', '<div class="loading-indicator">Loading Archive...</div>');
    }

    const [galleryData, musicDataResponse] = await Promise.all([
        loadGalleryData(timeOfDay),
        loadMusicData()
    ]);
    
    if (galleryMain) {
        galleryMain.classList.remove('loading');
        const loader = galleryMain.querySelector('.loading-indicator');
        if (loader) loader.remove();
    }
    
    currentGallery = galleryData.shots || [];
    filteredGallery = [...currentGallery];
    
    renderGallery();
    setupEventListeners();
    setupKeyboardNavigation();
    initializeMusicTimeline();
}

// Music Timeline Functions
function initializeMusicTimeline() {
    if (!musicData) return;
    
    const timelineTrack = document.getElementById('timelineTrack');
    if (!timelineTrack) return;
    
    const years = Object.keys(musicData.music_archive.years);
    timelineTrack.innerHTML = years.map(year => 
        `<div class="timeline-year" data-year="${year}">${year}</div>`
    ).join('');
    
    // Setup timeline event listeners
    timelineTrack.addEventListener('click', handleTimelineClick);
    
    // Setup music toggle
    const musicToggle = document.getElementById('musicToggle');
    if (musicToggle) {
        musicToggle.addEventListener('click', toggleMusicArchive);
    }
    
    // Setup music tabs
    const musicTabs = document.querySelectorAll('.music-tab');
    musicTabs.forEach(tab => {
        tab.addEventListener('click', (e) => switchMusicTab(e.target.dataset.tab));
    });
    
    // Load initial data
    renderDJProfiles();
}

function handleTimelineClick(e) {
    if (e.target.classList.contains('timeline-year')) {
        const year = e.target.dataset.year;
        selectYear(year);
    }
}

function selectYear(year) {
    selectedYear = year;
    
    // Update timeline UI
    document.querySelectorAll('.timeline-year').forEach(el => {
        el.classList.toggle('active', el.dataset.year === year);
    });
    
    // Filter gallery by year
    if (year) {
        filteredGallery = currentGallery.filter(shot => shot.year.toString() === year);
    } else {
        filteredGallery = [...currentGallery];
    }
    
    renderGallery();
    renderYearTracks(year);
}

function toggleMusicArchive() {
    const musicContent = document.getElementById('musicContent');
    const musicToggle = document.getElementById('musicToggle');
    
    if (!musicContent || !musicToggle) return;
    
    const isActive = musicContent.classList.toggle('active');
    musicToggle.textContent = isActive ? 'Hide Music Archive' : 'Show Music Archive';
    musicToggle.classList.toggle('active', isActive);
}

function switchMusicTab(tabName) {
    // Update tab buttons
    document.querySelectorAll('.music-tab').forEach(tab => {
        tab.classList.toggle('active', tab.dataset.tab === tabName);
    });
    
    // Update panels
    document.querySelectorAll('.music-panel').forEach(panel => {
        panel.classList.toggle('active', panel.id === `${tabName}Panel`);
    });
}

function renderYearTracks(year) {
    const tracksGrid = document.getElementById('tracksGrid');
    if (!tracksGrid || !musicData || !year) return;
    
    const yearData = musicData.music_archive.years[year];
    if (!yearData) {
        tracksGrid.innerHTML = '<p>No tracks available for this year.</p>';
        return;
    }
    
    tracksGrid.innerHTML = yearData.map(track => `
        <div class="track-item">
            <div class="track-title">${track.track}</div>
            <div class="track-artist">${track.artist}</div>
            <div class="track-genre">${track.subgenre}</div>
            <div class="track-notes">${track.notes}</div>
        </div>
    `).join('');
}

function renderDJProfiles() {
    const djsGrid = document.getElementById('djsGrid');
    if (!djsGrid || !djData) return;
    
    const djs = djData.dj_profiles.djs || [];
    djsGrid.innerHTML = djs.map(dj => `
        <div class="dj-card">
            <div class="dj-name">${dj.name}</div>
            <div class="dj-venues">${dj.venues.join(', ')} • ${dj.years_active}</div>
            <div class="dj-style">${dj.signature_style}</div>
            <div class="dj-legacy">${dj.legacy}</div>
        </div>
    `).join('');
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
    let baseGallery = selectedYear ? 
        currentGallery.filter(shot => shot.year.toString() === selectedYear) : 
        currentGallery;
    
    filteredGallery = baseGallery.filter(shot => 
        shot.venue.toLowerCase().includes(searchTerm) ||
        shot.tags.some(tag => tag.toLowerCase().includes(searchTerm)) ||
        shot.year.toString().includes(searchTerm)
    );
    renderGallery();
}

// Filter functionality
function handleFilter(filter) {
    let baseGallery = selectedYear ? 
        currentGallery.filter(shot => shot.year.toString() === selectedYear) : 
        currentGallery;
        
    if (filter === 'all') {
        filteredGallery = [...baseGallery];
    } else {
        filteredGallery = baseGallery.filter(shot => 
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
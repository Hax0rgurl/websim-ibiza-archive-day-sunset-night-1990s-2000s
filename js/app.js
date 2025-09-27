// Global state
let currentGallery = [];
let filteredGallery = [];
let currentLightboxIndex = 0;
let musicData = null;
let djData = null;
let selectedYear = null;

// Fallback data for when JSON files can't be loaded
const fallbackGalleryData = {
    daytime: {
        pack_id: "DAYTIME_COLLECTION_1990_2005",
        time_of_day: "Daytime",
        year_range: "1990-2005",
        shots: [
            {
                id: "DAY_BORA_BORA_1999_A_01",
                image: "assets/img/daytime/day_bora_bora_1999_a_01.png",
                venue: "Bora Bora Beach",
                year: 1999,
                alt: "Sun-drenched beach club with whitewashed architecture and azure waters",
                tags: ["beach", "club", "whitewash", "azure", "relaxed"],
                camera: {"focal_length_mm": 35, "aperture": "f/4", "shutter": "1/250", "iso": 200},
                wb_k: 5000,
                notes: "Iconic beach club gathering spot, pre-sunset ritual"
            },
            {
                id: "DAY_CAFE_MAMBO_2001_B_03",
                image: "assets/img/daytime/day_cafe_mambo_2001_b_03.png",
                venue: "Café Mambo",
                year: 2001,
                alt: "Coastal café terrace with loungers overlooking crystalline bay",
                tags: ["cafe", "terrace", "coastal", "loungers", "view"],
                camera: {"focal_length_mm": 50, "aperture": "f/2.8", "shutter": "1/200", "iso": 100},
                wb_k: 4900,
                notes: "Daytime chill before the famous sunset ritual"
            },
            {
                id: "DAY_DALT_VILA_1993_D_12",
                image: "assets/img/daytime/day_dalt_vila_1993_d_12.png",
                venue: "Dalt Vila Streets",
                year: 1993,
                alt: "Narrow cobblestone streets with traditional whitewashed buildings",
                tags: ["streets", "cobblestone", "traditional", "old-town", "heritage"],
                camera: {"focal_length_mm": 35, "aperture": "f/5.6", "shutter": "1/160", "iso": 200},
                wb_k: 4800,
                notes: "Historic quarter before mass tourism"
            }
        ]
    },
    sunset: {
        pack_id: "SUNSET_COLLECTION_1990_2005",
        time_of_day: "Sunset",
        year_range: "1990-2005",
        shots: [
            {
                id: "SUNSET_CAFE_DEL_MAR_1995_A_01",
                image: "assets/img/sunset/sunset_cafe_del_mar_1995_a_01.png",
                venue: "Café del Mar",
                year: 1995,
                alt: "Iconic terrace with silhouettes against golden horizon and gentle waves",
                tags: ["cafe-del-mar", "terrace", "silhouettes", "golden-hour", "ritual"],
                camera: {"focal_length_mm": 50, "aperture": "f/2.8", "shutter": "1/60", "iso": 400},
                wb_k: 4300,
                notes: "The legendary sunset ritual at its purest"
            },
            {
                id: "SUNSET_MAMBO_TERRACE_1998_B_04",
                image: "assets/img/sunset/sunset_mambo_terrace_1998_b_04.png",
                venue: "Café Mambo",
                year: 1998,
                alt: "Crowded terrace overlooking the bay as sun melts into sea",
                tags: ["cafe-mambo", "terrace", "crowded", "bay", "ritual"],
                camera: {"focal_length_mm": 35, "aperture": "f/4", "shutter": "1/80", "iso": 320},
                wb_k: 4200,
                notes: "Alternative sunset spot gaining popularity"
            },
            {
                id: "SUNSET_DJ_SILHOUETTE_1999_F_16",
                image: "assets/img/sunset/sunset_dj_silhouette_1999_f_16.png",
                venue: "Café del Mar",
                year: 1999,
                alt: "DJ mixing records on terrace with sunset painting the sky behind",
                tags: ["dj", "mixing", "silhouette", "terrace", "balearic"],
                camera: {"focal_length_mm": 85, "aperture": "f/2.8", "shutter": "1/80", "iso": 400},
                wb_k: 4200,
                notes: "José Padilla era - defining the Balearic sound"
            }
        ]
    },
    nighttime: {
        pack_id: "NIGHTTIME_COLLECTION_1990_2005",
        time_of_day: "Nighttime",
        year_range: "1990-2005",
        shots: [
            {
                id: "NIGHT_AMNESIA_1999_A_01",
                image: "assets/img/night/night_amnesia_1999_a_01.png",
                venue: "Amnesia",
                year: 1999,
                alt: "Packed dancefloor under laser canopy with hands raised in euphoric moment",
                tags: ["club", "dancefloor", "lasers", "euphoria", "hands-up"],
                camera: {"focal_length_mm": 35, "aperture": "f/2.8", "shutter": "1/100", "iso": 800},
                wb_k: 3800,
                notes: "Peak euphoria under the famous Amnesia terrace canopy"
            },
            {
                id: "NIGHT_PACHA_2001_B_04",
                image: "assets/img/night/night_pacha_2001_b_04.png",
                venue: "Pacha",
                year: 2001,
                alt: "Intimate dancefloor with red lighting and sophisticated crowd",
                tags: ["club", "intimate", "sophisticated", "red-lighting", "dancefloor"],
                camera: {"focal_length_mm": 50, "aperture": "f/2.8", "shutter": "1/80", "iso": 1000},
                wb_k: 3600,
                notes: "Pacha's legendary main room in full swing"
            },
            {
                id: "NIGHT_DC10_2002_F_16",
                image: "assets/img/night/night_dc10_2002_f_16.png",
                venue: "DC-10",
                year: 2002,
                alt: "Underground atmosphere with minimal lighting and serious dancers",
                tags: ["underground", "minimal", "serious", "authentic", "dancefloor"],
                camera: {"focal_length_mm": 50, "aperture": "f/2.8", "shutter": "1/60", "iso": 1600},
                wb_k: 3600,
                notes: "DC-10's raw, underground aesthetic emerging"
            }
        ]
    }
};

const fallbackMusicData = {
    music_archive: {
        years: {
            "1995": [
                {
                    track: "Children",
                    artist: "Robert Miles",
                    album: "Dreamland",
                    subgenre: "Dream Trance",
                    notes: "Massive crossover hit, sunset ritual staple"
                },
                {
                    track: "For an Angel",
                    artist: "Paul van Dyk",
                    album: "45 RPM",
                    subgenre: "Uplifting Trance",
                    notes: "Euphoric trance anthem"
                }
            ],
            "1999": [
                {
                    track: "Saltwater",
                    artist: "Chicane",
                    album: "Behind the Sun",
                    subgenre: "Balearic/Trance",
                    notes: "Café del Mar staple, Balearic perfection"
                },
                {
                    track: "Adagio for Strings",
                    artist: "Tiësto",
                    album: "In My Memory",
                    subgenre: "Uplifting Trance",
                    notes: "Orchestral trance epic"
                }
            ],
            "2001": [
                {
                    track: "9 PM (Till I Come)",
                    artist: "ATB",
                    album: "Movin' Melodies",
                    subgenre: "Uplifting Trance",
                    notes: "Massive commercial trance hit"
                }
            ]
        }
    }
};

const fallbackDJData = {
    dj_profiles: {
        djs: [
            {
                name: "José Padilla",
                venues: ["Café del Mar"],
                years_active: "1991-2005",
                signature_style: "Balearic, Chillout, Ambient",
                legacy: "Defined the Balearic sound and Café del Mar's musical identity"
            },
            {
                name: "Carl Cox",
                venues: ["Space", "Various"],
                years_active: "1990-2005",
                signature_style: "Techno, House",
                legacy: "Techno ambassador, Space terrace legend"
            },
            {
                name: "Sasha",
                venues: ["Pacha", "Various"],
                years_active: "1995-2005",
                signature_style: "Progressive House, Trance",
                legacy: "Progressive house master, technical mixing pioneer"
            }
        ]
    }
};

// Data loading with fallbacks
async function loadGalleryData(timeOfDay) {
    try {
        const response = await fetch(`data/shots/${timeOfDay}.json`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    } catch (error) {
        console.warn('Using fallback gallery data:', error);
        return fallbackGalleryData[timeOfDay] || { shots: [] };
    }
}

async function loadMusicData() {
    try {
        const [tracksResponse, djsResponse] = await Promise.all([
            fetch('data/tracks.json'),
            fetch('data/djs.json')
        ]);
        
        if (!tracksResponse.ok || !djsResponse.ok) throw new Error('Failed to fetch');
        
        musicData = await tracksResponse.json();
        djData = await djsResponse.json();
        return { musicData, djData };
    } catch (error) {
        console.warn('Using fallback music data:', error);
        musicData = fallbackMusicData;
        djData = fallbackDJData;
        return { musicData, djData };
    }
}

// Gallery initialization
async function initializeGallery(timeOfDay) {
    try {
        const [galleryData, musicDataResponse] = await Promise.all([
            loadGalleryData(timeOfDay),
            loadMusicData()
        ]);
        
        currentGallery = galleryData.shots || [];
        filteredGallery = [...currentGallery];
        
        renderGallery();
        setupEventListeners();
        setupKeyboardNavigation();
        initializeMusicTimeline();
    } catch (error) {
        console.error('Failed to initialize gallery:', error);
        // Show error message
        const grid = document.getElementById('galleryGrid');
        if (grid) {
            grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #666;">Unable to load gallery. Please check your connection.</p>';
        }
    }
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
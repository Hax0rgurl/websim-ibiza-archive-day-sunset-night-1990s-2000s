// Global state
let currentGallery = [];
let filteredGallery = [];
let currentLightboxIndex = 0;
let musicData = null;
let djData = null;
let selectedYear = null;

// Main application initialization and coordination

// Application initialization
async function initializeGallery(timeOfDay) {
    try {
        const [galleryData, musicDataResponse] = await Promise.all([
            window.dataManager.loadGalleryData(timeOfDay),
            window.dataManager.loadMusicData()
        ]);
        
        // Initialize gallery
        window.galleryManager.setGalleryData(galleryData.shots || []);
        window.galleryManager.render();
        
        // Initialize other managers
        window.searchManager.initialize();
        window.musicManager.initialize();
        
        // Load lazy images
        window.galleryManager.lazyLoadImages();
        
    } catch (error) {
        console.error('Failed to initialize gallery:', error);
        // Show error message
        const grid = document.getElementById('galleryGrid');
        if (grid) {
            grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #666;">Unable to load gallery. Please check your connection.</p>';
        }
    }
}
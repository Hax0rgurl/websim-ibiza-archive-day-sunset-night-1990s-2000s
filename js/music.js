// Music timeline and archive functionality
class MusicManager {
    constructor() {
        this.selectedYear = null;
    }

    initialize() {
        this.renderTimeline();
        this.setupEventListeners();
        this.renderDJProfiles();
    }

    renderTimeline() {
        const musicData = window.dataManager.getMusicData();
        if (!musicData) return;

        const timelineTrack = document.getElementById('timelineTrack');
        if (!timelineTrack) return;

        const years = Object.keys(musicData.music_archive.years);
        timelineTrack.innerHTML = years.map(year => 
            `<div class="timeline-year" data-year="${year}">${year}</div>`
        ).join('');
    }

    selectYear(year) {
        this.selectedYear = year;

        // Update timeline UI
        document.querySelectorAll('.timeline-year').forEach(el => {
            el.classList.toggle('active', el.dataset.year === year);
        });

        this.renderYearTracks(year);

        // Notify gallery to filter by year
        window.searchManager.updateFilters();
    }

    renderYearTracks(year) {
        const tracksGrid = document.getElementById('tracksGrid');
        const musicData = window.dataManager.getMusicData();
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

    renderDJProfiles() {
        const djsGrid = document.getElementById('djsGrid');
        const djData = window.dataManager.getDJData();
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

    toggleArchive() {
        const musicContent = document.getElementById('musicContent');
        const musicToggle = document.getElementById('musicToggle');

        if (!musicContent || !musicToggle) return;

        const isActive = musicContent.classList.toggle('active');
        musicToggle.textContent = isActive ? 'Hide Music Archive' : 'Show Music Archive';
        musicToggle.classList.toggle('active', isActive);
    }

    switchTab(tabName) {
        // Update tab buttons
        document.querySelectorAll('.music-tab').forEach(tab => {
            tab.classList.toggle('active', tab.dataset.tab === tabName);
        });

        // Update panels
        document.querySelectorAll('.music-panel').forEach(panel => {
            panel.classList.toggle('active', panel.id === `${tabName}Panel`);
        });
    }

    setupEventListeners() {
        // Timeline clicks
        const timelineTrack = document.getElementById('timelineTrack');
        if (timelineTrack) {
            timelineTrack.addEventListener('click', (e) => {
                if (e.target.classList.contains('timeline-year')) {
                    const year = e.target.dataset.year;
                    this.selectYear(year);
                }
            });
        }

        // Music toggle
        const musicToggle = document.getElementById('musicToggle');
        if (musicToggle) {
            musicToggle.addEventListener('click', () => this.toggleArchive());
        }

        // Music tabs
        const musicTabs = document.querySelectorAll('.music-tab');
        musicTabs.forEach(tab => {
            tab.addEventListener('click', (e) => this.switchTab(e.target.dataset.tab));
        });
    }

    getSelectedYear() {
        return this.selectedYear;
    }
}

// Export singleton instance
window.musicManager = new MusicManager();
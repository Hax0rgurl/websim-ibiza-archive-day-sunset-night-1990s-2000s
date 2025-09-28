// js/music.js
let musicData = null;
let djData = null;
let onYearChangeCallback = () => {};

let timelineTrack;
let musicToggle;
let musicContent;
let musicTabs;
let tracksGrid;
let djsGrid;

function renderYearTracks(year) {
    if (!tracksGrid || !musicData || !year) {
        if(tracksGrid) tracksGrid.innerHTML = '<p>Select a year to see tracks.</p>';
        return;
    }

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

function selectYear(year) {
    onYearChangeCallback(year);
    renderYearTracks(year);

    if (year) {
      if (!musicContent.classList.contains('active')) {
          toggleMusicArchive();
      }
      switchMusicTab('tracks');
    }
}

function toggleMusicArchive() {
    if (!musicContent || !musicToggle) return;
    const isActive = musicContent.classList.toggle('active');
    musicToggle.textContent = isActive ? 'Hide Music Archive' : 'Show Music Archive';
    musicToggle.classList.toggle('active', isActive);
}

function switchMusicTab(tabName) {
    const musicTabElements = document.querySelectorAll('.music-tab');
    const musicPanelElements = document.querySelectorAll('.music-panel');
    musicTabElements.forEach(tab => {
        tab.classList.toggle('active', tab.dataset.tab === tabName);
    });
    musicPanelElements.forEach(panel => {
        panel.classList.toggle('active', panel.id === `${tabName}Panel`);
    });
}

export function init(_musicData, _djData, onYearChange) {
    timelineTrack = document.getElementById('timelineTrack');
    musicToggle = document.getElementById('musicToggle');
    musicContent = document.getElementById('musicContent');
    tracksGrid = document.getElementById('tracksGrid');
    djsGrid = document.getElementById('djsGrid');

    musicData = _musicData;
    djData = _djData;
    onYearChangeCallback = onYearChange;

    if (!timelineTrack) return;

    const years = Object.keys(musicData.music_archive.years);
    timelineTrack.innerHTML = years.map(year => 
        `<div class="timeline-year" data-year="${year}">${year}</div>`
    ).join('');

    timelineTrack.addEventListener('click', e => {
        if (e.target.classList.contains('timeline-year')) {
            const year = e.target.dataset.year;
            const currentActive = timelineTrack.querySelector('.timeline-year.active');

            if (currentActive && currentActive.dataset.year === year) {
                currentActive.classList.remove('active');
                selectYear(null);
            } else {
                if(currentActive) currentActive.classList.remove('active');
                e.target.classList.add('active');
                selectYear(year);
            }
        }
    });

    if (musicToggle) {
        musicToggle.addEventListener('click', toggleMusicArchive);
    }

    musicTabs = document.querySelectorAll('.music-tab');
    musicTabs.forEach(tab => {
        tab.addEventListener('click', (e) => switchMusicTab(e.target.dataset.tab));
    });

    renderDJProfiles();
    renderYearTracks(null);
}
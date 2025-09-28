// js/main.js
import { loadGalleryData, loadMusicData, loadDJData } from './data.js';
import { init as initGallery, setSourceByYear } from './gallery.js';
import { init as initLightbox } from './lightbox.js';
import { init as initMusic } from './music.js';

function getTimeOfDay() {
    const bodyClass = document.body.className;
    if (bodyClass.includes('daytime-theme')) return 'daytime';
    if (bodyClass.includes('sunset-theme')) return 'sunset';
    if (bodyClass.includes('night-theme')) return 'nighttime';
    return null;
}

async function main() {
    const timeOfDay = getTimeOfDay();
    if (!timeOfDay) {
        // We are on index.html, no gallery to initialize
        return;
    }

    try {
        const [galleryData, musicData, djData] = await Promise.all([
            loadGalleryData(timeOfDay),
            loadMusicData(),
            loadDJData()
        ]);

        initLightbox();
        initGallery(galleryData);
        initMusic(musicData, djData, (year) => {
            // This is the callback function passed to the music module
            setSourceByYear(year);
        });

    } catch (error) {
        console.error('Failed to initialize the page:', error);
        const grid = document.getElementById('galleryGrid');
        if (grid) {
            grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #666;">There was an error loading the archive. Please try again later.</p>';
        }
    }
}

document.addEventListener('DOMContentLoaded', main);
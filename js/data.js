// js/data.js

// Fallback data for when JSON files can't be loaded
const fallbackGalleryData = {
    daytime: {
        shots: [
            { id: "DAY_BORA_BORA_1999_A_01", image: "assets/img/daytime/day_bora_bora_1999_a_01.png", venue: "Bora Bora Beach", year: 1999, alt: "Sun-drenched beach club with whitewashed architecture and azure waters", tags: ["beach", "club", "whitewash", "azure", "relaxed"] },
            { id: "DAY_CAFE_MAMBO_2001_B_03", image: "assets/img/daytime/day_cafe_mambo_2001_b_03.png", venue: "Café Mambo", year: 2001, alt: "Coastal café terrace with loungers overlooking crystalline bay", tags: ["cafe", "terrace", "coastal", "loungers", "view"] },
            { id: "DAY_DALT_VILA_1993_D_12", image: "assets/img/daytime/day_dalt_vila_1993_d_12.png", venue: "Dalt Vila Streets", year: 1993, alt: "Narrow cobblestone streets with traditional whitewashed buildings", tags: ["streets", "cobblestone", "traditional", "old-town", "heritage"] }
        ]
    },
    sunset: {
        shots: [
            { id: "SUNSET_CAFE_DEL_MAR_1995_A_01", image: "assets/img/sunset/sunset_cafe_del_mar_1995_a_01.png", venue: "Café del Mar", year: 1995, alt: "Iconic terrace with silhouettes against golden horizon and gentle waves", tags: ["cafe-del-mar", "terrace", "silhouettes", "golden-hour", "ritual"] },
            { id: "SUNSET_MAMBO_TERRACE_1998_B_04", image: "assets/img/sunset/sunset_mambo_terrace_1998_b_04.png", venue: "Café Mambo", year: 1998, alt: "Crowded terrace overlooking the bay as sun melts into sea", tags: ["cafe-mambo", "terrace", "crowded", "bay", "ritual"] },
            { id: "SUNSET_DJ_SILHOUETTE_1999_F_16", image: "assets/img/sunset/sunset_dj_silhouette_1999_f_16.png", venue: "Café del Mar", year: 1999, alt: "DJ mixing records on terrace with sunset painting the sky behind", tags: ["dj", "mixing", "silhouette", "terrace", "balearic"] }
        ]
    },
    nighttime: {
        shots: [
            { id: "NIGHT_AMNESIA_1999_A_01", image: "assets/img/night/night_amnesia_1999_a_01.png", venue: "Amnesia", year: 1999, alt: "Packed dancefloor under laser canopy with hands raised in euphoric moment", tags: ["club", "dancefloor", "lasers", "euphoria", "hands-up"] },
            { id: "NIGHT_PACHA_2001_B_04", image: "assets/img/night/night_pacha_2001_b_04.png", venue: "Pacha", year: 2001, alt: "Intimate dancefloor with red lighting and sophisticated crowd", tags: ["club", "intimate", "sophisticated", "red-lighting", "dancefloor"] },
            { id: "NIGHT_DC10_2002_F_16", image: "assets/img/night/night_dc10_2002_f_16.png", venue: "DC-10", year: 2002, alt: "Underground atmosphere with minimal lighting and serious dancers", tags: ["underground", "minimal", "serious", "authentic", "dancefloor"] }
        ]
    }
};

const fallbackMusicData = {
    music_archive: {
        years: {
            "1995": [{ track: "Children", artist: "Robert Miles", album: "Dreamland", subgenre: "Dream Trance", notes: "Massive crossover hit, sunset ritual staple" }, { track: "For an Angel", artist: "Paul van Dyk", album: "45 RPM", subgenre: "Uplifting Trance", notes: "Euphoric trance anthem" }],
            "1999": [{ track: "Saltwater", artist: "Chicane", album: "Behind the Sun", subgenre: "Balearic/Trance", notes: "Café del Mar staple, Balearic perfection" }, { track: "Adagio for Strings", artist: "Tiësto", album: "In My Memory", subgenre: "Uplifting Trance", notes: "Orchestral trance epic" }],
            "2001": [{ track: "9 PM (Till I Come)", artist: "ATB", album: "Movin' Melodies", subgenre: "Uplifting Trance", notes: "Massive commercial trance hit" }]
        }
    }
};

const fallbackDJData = {
    dj_profiles: {
        djs: [
            { name: "José Padilla", venues: ["Café del Mar"], years_active: "1991-2005", signature_style: "Balearic, Chillout, Ambient", legacy: "Defined the Balearic sound and Café del Mar's musical identity" },
            { name: "Carl Cox", venues: ["Space", "Various"], years_active: "1990-2005", signature_style: "Techno, House", legacy: "Techno ambassador, Space terrace legend" },
            { name: "Sasha", venues: ["Pacha", "Various"], years_active: "1995-2005", signature_style: "Progressive House, Trance", legacy: "Progressive house master, technical mixing pioneer" }
        ]
    }
};

export async function loadGalleryData(timeOfDay) {
    try {
        const response = await fetch(`data/shots/${timeOfDay}.json`);
        if (!response.ok) throw new Error('Failed to fetch gallery data');
        const data = await response.json();
        return data.shots || [];
    } catch (error) {
        console.warn(`Using fallback gallery data for ${timeOfDay}:`, error);
        return (fallbackGalleryData[timeOfDay] && fallbackGalleryData[timeOfDay].shots) || [];
    }
}

export async function loadMusicData() {
    try {
        const response = await fetch('data/tracks.json');
        if (!response.ok) throw new Error('Failed to fetch music data');
        return await response.json();
    } catch (error) {
        console.warn('Using fallback music data:', error);
        return fallbackMusicData;
    }
}

export async function loadDJData() {
    try {
        const response = await fetch('data/djs.json');
        if (!response.ok) throw new Error('Failed to fetch DJ data');
        return await response.json();
    } catch (error) {
        console.warn('Using fallback DJ data:', error);
        return fallbackDJData;
    }
}
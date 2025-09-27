// Data loading and fallback functionality
class DataManager {
    constructor() {
        this.musicData = null;
        this.djData = null;
        this.fallbackGalleryData = {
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

        this.fallbackMusicData = {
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

        this.fallbackDJData = {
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
    }

    async loadGalleryData(timeOfDay) {
        try {
            const response = await fetch(`data/shots/${timeOfDay}.json`);
            if (!response.ok) throw new Error('Failed to fetch');
            return await response.json();
        } catch (error) {
            console.warn('Using fallback gallery data:', error);
            return this.fallbackGalleryData[timeOfDay] || { shots: [] };
        }
    }

    async loadMusicData() {
        try {
            const [tracksResponse, djsResponse] = await Promise.all([
                fetch('data/tracks.json'),
                fetch('data/djs.json')
            ]);

            if (!tracksResponse.ok || !djsResponse.ok) throw new Error('Failed to fetch');

            this.musicData = await tracksResponse.json();
            this.djData = await djsResponse.json();
            return { musicData: this.musicData, djData: this.djData };
        } catch (error) {
            console.warn('Using fallback music data:', error);
            this.musicData = this.fallbackMusicData;
            this.djData = this.fallbackDJData;
            return { musicData: this.musicData, djData: this.djData };
        }
    }

    getMusicData() {
        return this.musicData;
    }

    getDJData() {
        return this.djData;
    }
}

// Export singleton instance
window.dataManager = new DataManager();
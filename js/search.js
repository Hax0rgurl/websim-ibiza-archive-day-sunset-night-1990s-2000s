// Search and filter functionality
class SearchManager {
    constructor() {
        this.currentSearchQuery = '';
        this.currentTagFilter = 'all';
        this.searchTimeout = null;
    }

    initialize() {
        this.setupEventListeners();
    }

    handleSearch(query) {
        this.currentSearchQuery = query;
        this.updateFilters();
    }

    handleTagFilter(filter) {
        this.currentTagFilter = filter;
        this.updateFilters();
    }

    updateFilters() {
        const selectedYear = window.musicManager.getSelectedYear();
        window.galleryManager.combineFilters(
            selectedYear,
            this.currentSearchQuery,
            this.currentTagFilter
        );
    }

    setupEventListeners() {
        // Search input
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                clearTimeout(this.searchTimeout);
                this.searchTimeout = setTimeout(() => {
                    this.handleSearch(e.target.value);
                }, 300);
            });
        }

        // Filter pills
        const filterPills = document.getElementById('filterPills');
        if (filterPills) {
            filterPills.addEventListener('click', (e) => {
                if (e.target.classList.contains('filter-pill')) {
                    // Update active state
                    document.querySelectorAll('.filter-pill').forEach(pill => 
                        pill.classList.remove('active')
                    );
                    e.target.classList.add('active');

                    // Apply filter
                    this.handleTagFilter(e.target.dataset.filter);
                }
            });
        }
    }

    debounce(func, wait) {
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
}

// Export singleton instance
window.searchManager = new SearchManager();
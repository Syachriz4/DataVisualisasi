// Main Controller
// Mengelola view switching, filtering, dan view fusion

document.addEventListener('DOMContentLoaded', async function() {
    console.log('🚀 Initializing visualization dashboard...');

    // Initialize stats
    await updateStats();

    // Initialize treemap as default
    await initTreemap();

    // Setup view switching
    setupViewSwitching();

    // Setup filters
    setupFilters();

    // Setup responsive behavior
    window.addEventListener('resize', debounce(handleResize, 300));

    console.log('✅ Dashboard ready!');
});

// === View Switching ===
function setupViewSwitching() {
    d3.selectAll('.controls .btn').on('click', function() {
        const btn = d3.select(this);
        const view = btn.attr('data-view');

        // Update active button
        d3.selectAll('.controls .btn').classed('active', false);
        btn.classed('active', true);

        // Hide all views
        d3.selectAll('.view').classed('active', false);

        // Show selected view and initialize if needed
        d3.select(`#${view}-view`).classed('active', true);

        visualizationState.currentView = view;

        // Initialize visualization
        switch(view) {
            case 'treemap':
                initTreemap();
                break;
            case 'bubble':
                initBubbleChart();
                break;
            case 'map':
                initMap();
                break;
            case 'comparison':
                initComparison();
                break;
        }

        console.log(`✓ Switched to ${view} view`);
    });
}

// === Filter Setup ===
function setupFilters() {
    d3.select('#filter-jalur').on('change', function() {
        visualizationState.filters.jalur = d3.select(this).property('value');
        applyFilters();
    });

    d3.select('#filter-kategori').on('change', function() {
        visualizationState.filters.kategori = d3.select(this).property('value');
        applyFilters();
    });
}

async function applyFilters() {
    const filters = visualizationState.filters;
    console.log('📊 Applying filters:', filters);

    // Refresh current view with filters
    const view = visualizationState.currentView;

    switch(view) {
        case 'treemap':
            // For treemap, reload and refilter
            const hierarchyData = visualizationState.data.hierarchy;
            if (hierarchyData) {
                const filtered = filterHierarchyBySelection(hierarchyData, filters);
                renderTreemap(filtered);
            }
            break;
        case 'bubble':
            const ptnStats = visualizationState.data.ptnStats;
            if (ptnStats) {
                const filtered = ptnStats.filter(d => {
                    const jalurMatch = !filters.jalur || true; // Bubble tidak punya jalur
                    const kategoriMatch = !filters.kategori || d.kategori === filters.kategori;
                    return jalurMatch && kategoriMatch;
                });
                renderBubbleChart(filtered);
            }
            break;
        case 'map':
            await initMap();
            break;
        case 'comparison':
            const topKeketatan = visualizationState.data.topKeketatan;
            if (topKeketatan) {
                const filtered = topKeketatan.filter(d => {
                    const jalurMatch = !filters.jalur || d.Jalur === filters.jalur;
                    const kategoriMatch = !filters.kategori || d.Kategori === filters.kategori;
                    return jalurMatch && kategoriMatch;
                });
                renderComparison(filtered);
            }
            break;
    }
}

// Filter helper untuk hierarchy
function filterHierarchyBySelection(hierarchy, filters) {
    if (!filters.jalur && !filters.kategori) return hierarchy;

    // Deep clone and filter
    const filtered = JSON.parse(JSON.stringify(hierarchy));

    // Filter kategori jika dipilih
    if (filters.kategori) {
        filtered.children = filtered.children.filter(k => k.name === filters.kategori);
    }

    // Update totals setelah filtering
    filtered.value = filtered.children.reduce((sum, k) => {
        k.value = k.children.reduce((s, ptn) => s + (ptn.value || 0), 0);
        return sum + k.value;
    }, 0);

    return filtered;
}

// === Responsive Handling ===
function handleResize() {
    console.log('📱 Resizing...');
    const view = visualizationState.currentView;

    switch(view) {
        case 'treemap':
            if (visualizationState.data.hierarchy) {
                renderTreemap(visualizationState.data.hierarchy);
            }
            break;
        case 'bubble':
            if (visualizationState.data.ptnStats) {
                renderBubbleChart(visualizationState.data.ptnStats);
            }
            break;
        case 'map':
            if (visualizationState.data.kategoriSummary) {
                renderMap(visualizationState.data.kategoriSummary, visualizationState.data.jalurStats);
            }
            break;
        case 'comparison':
            if (visualizationState.data.topKeketatan) {
                renderComparison(visualizationState.data.topKeketatan);
            }
            break;
    }
}

// === Utility Functions ===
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

// === Export for debugging ===
window.visualization = {
    state: visualizationState,
    refresh: () => handleResize(),
    switchView: (view) => d3.select(`.controls .btn[data-view="${view}"]`).dispatch('click')
};

console.log('✓ Main controller loaded');
console.log('💡 Use window.visualization for debugging');

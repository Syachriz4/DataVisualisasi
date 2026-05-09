// D3 Utilities & Helpers

// Color scales
const colorScale = {
    kategori: d3.scaleOrdinal()
        .domain(['Akademik', 'Vokasi', 'KIN'])
        .range(['#667eea', '#f093fb', '#4facfe']),
    
    keketatan: d3.scaleLinear()
        .domain([0, 1, 2, 3, 10])
        .range(['#2ecc71', '#f1c40f', '#e74c3c', '#c0392b', '#8b0000']),
    
    jalur: d3.scaleOrdinal()
        .domain(['SNBP', 'SNBT'])
        .range(['#667eea', '#f093fb'])
};

// Format numbers
const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
};

// Tooltip
function showTooltip(event, data) {
    const tooltip = d3.select('body').selectAll('.tooltip').data([null]).join('div')
        .attr('class', 'tooltip')
        .style('left', (event.pageX + 10) + 'px')
        .style('top', (event.pageY - 10) + 'px')
        .html(`
            <strong>${data.name || data.ptn || data.prodi || 'N/A'}</strong><br/>
            ${data.kategori ? `Kategori: ${data.kategori}<br/>` : ''}
            ${data.jenjang ? `Jenjang: ${data.jenjang}<br/>` : ''}
            ${data.value ? `Daya Tampung: ${formatNumber(data.value)}<br/>` : ''}
            ${data.daya_tampung ? `Daya Tampung: ${formatNumber(data.daya_tampung)}<br/>` : ''}
            ${data.peminat ? `Peminat: ${formatNumber(data.peminat)}<br/>` : ''}
            ${data.total_peminat ? `Total Peminat: ${formatNumber(data.total_peminat)}<br/>` : ''}
            ${data.rasio_keketatan ? `Rasio: ${data.rasio_keketatan.toFixed(2)}<br/>` : ''}
            ${data.avg_rasio ? `Avg Rasio: ${data.avg_rasio.toFixed(2)}` : ''}
        `);
}

function hideTooltip() {
    d3.selectAll('.tooltip').remove();
}

// Load data function
async function loadData(filename) {
    try {
        const response = await fetch(`data/${filename}`);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        return await response.json();
    } catch (error) {
        console.error(`Error loading ${filename}:`, error);
        return null;
    }
}

// Responsive dimensions
function getContainerDimensions(selector) {
    const container = d3.select(selector);
    const width = container.node().clientWidth;
    const height = container.node().clientHeight;
    return { width, height };
}

// Global state manager
const visualizationState = {
    currentView: 'treemap',
    filters: {
        jalur: '',
        kategori: ''
    },
    data: {}
};

// Update stats display
async function updateStats() {
    const raw = await loadData('raw.json');
    if (!raw) return;

    const ptnSet = new Set(raw.map(r => r.PTN));
    const totalDaya = raw.reduce((sum, r) => sum + (r['Daya Tampung'] || 0), 0);
    const totalPeminat = raw.reduce((sum, r) => sum + (r['Peminat 2025'] || 0), 0);

    d3.select('#stat-ptn').text(ptnSet.size);
    d3.select('#stat-prodi').text(raw.length);
    d3.select('#stat-daya').text(formatNumber(totalDaya));
    d3.select('#stat-peminat').text(formatNumber(totalPeminat));
}

// Filter helper
function filterDataBySelection(data, filters) {
    if (!filters.jalur && !filters.kategori) return data;
    
    return data.filter(item => {
        const jalurMatch = !filters.jalur || item.Jalur === filters.jalur;
        const kategoriMatch = !filters.kategori || item.Kategori === filters.kategori;
        return jalurMatch && kategoriMatch;
    });
}

console.log('✓ D3 Utilities loaded');

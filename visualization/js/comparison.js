// Comparison Visualization
// Top prodi berdasarkan keketatan dengan detail breakdown

async function initComparison() {
    const topData = await loadData('top_keketatan.json');
    if (!topData) {
        console.error('Failed to load top keketatan data');
        return;
    }

    visualizationState.data.topKeketatan = topData;
    renderComparison(topData);
}

function renderComparison(topData) {
    const container = d3.select('#comparison-view');
    container.selectAll('*').remove();

    const { width, height } = getContainerDimensions('#comparison-view');
    const margin = { top: 30, right: 30, bottom: 60, left: 200 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    // Take top 30 for better visualization
    const displayData = topData.slice(0, 30);

    // Create SVG
    const svg = container.append('svg')
        .attr('width', width)
        .attr('height', height);

    const g = svg.append('g')
        .attr('transform', `translate(${margin.left},${margin.top})`);

    // Scales
    const xScale = d3.scaleLinear()
        .domain([0, d3.max(displayData, d => d['Rasio Keketatan'])])
        .range([0, innerWidth])
        .nice();

    const yScale = d3.scaleBand()
        .domain(displayData.map((d, i) => i))
        .range([0, innerHeight])
        .padding(0.2);

    // Color by keketatan
    const colorByKeketatan = d3.scaleLinear()
        .domain([0, 1, 2, 3, 10])
        .range(['#2ecc71', '#f1c40f', '#e74c3c', '#c0392b', '#8b0000']);

    // Add bars
    g.selectAll('.comparison-bar')
        .data(displayData)
        .join('rect')
        .attr('class', 'node')
        .attr('x', 0)
        .attr('y', (d, i) => yScale(i))
        .attr('width', d => xScale(d['Rasio Keketatan']))
        .attr('height', yScale.bandwidth())
        .attr('fill', d => colorByKeketatan(d['Rasio Keketatan']))
        .attr('opacity', 0.7)
        .on('mouseover', function(event, d) {
            d3.select(this).attr('opacity', 1).attr('stroke-width', 2);
            showTooltip(event, {
                prodi: d.Prodi,
                ptn: d.PTN,
                jenjang: d.Jenjang,
                kategori: d.Kategori,
                daya_tampung: d['Daya Tampung'],
                peminat: d['Peminat 2025'],
                rasio_keketatan: d['Rasio Keketatan']
            });
        })
        .on('mouseout', function() {
            d3.select(this).attr('opacity', 0.7).attr('stroke-width', 0);
            hideTooltip();
        });

    // Add value labels
    g.selectAll('.comparison-label')
        .data(displayData)
        .join('text')
        .attr('x', d => xScale(d['Rasio Keketatan']) + 5)
        .attr('y', (d, i) => yScale(i) + yScale.bandwidth() / 2)
        .attr('dy', '0.35em')
        .attr('font-weight', 'bold')
        .attr('font-size', '11px')
        .attr('fill', '#333')
        .text(d => d['Rasio Keketatan'].toFixed(2));

    // Y axis - Prodi names
    g.append('g')
        .selectAll('text')
        .data(displayData)
        .join('text')
        .attr('x', -10)
        .attr('y', (d, i) => yScale(i) + yScale.bandwidth() / 2)
        .attr('dy', '0.35em')
        .attr('text-anchor', 'end')
        .attr('font-size', '10px')
        .text(d => {
            const prodi = d.Prodi || '';
            return prodi.length > 25 ? prodi.substring(0, 22) + '...' : prodi;
        })
        .append('title')
        .text(d => `${d.Prodi} (${d.PTN})`);

    // X axis
    g.append('g')
        .attr('transform', `translate(0,${innerHeight})`)
        .call(d3.axisBottom(xScale))
        .append('text')
        .attr('x', innerWidth / 2)
        .attr('y', 50)
        .attr('fill', 'black')
        .attr('text-anchor', 'middle')
        .attr('font-weight', 'bold')
        .text('Rasio Keketatan (Peminat / Daya Tampung)');

    // Add legend
    const legendData = [
        { label: 'Rendah (0-1)', range: [0, 1], color: '#2ecc71' },
        { label: 'Sedang (1-2)', range: [1, 2], color: '#f1c40f' },
        { label: 'Tinggi (2-3)', range: [2, 3], color: '#e74c3c' },
        { label: 'Sangat Tinggi (>3)', range: [3, 10], color: '#c0392b' }
    ];

    const legend = g.append('g')
        .attr('class', 'legend')
        .attr('transform', `translate(${innerWidth - 200}, -20)`);

    legend.selectAll('.legend-item')
        .data(legendData)
        .join('g')
        .attr('class', 'legend-item')
        .attr('transform', (d, i) => `translate(0, ${i * 18})`)
        .each(function(d) {
            const item = d3.select(this);
            item.append('rect')
                .attr('width', 12)
                .attr('height', 12)
                .attr('fill', d.color)
                .attr('opacity', 0.7);
            item.append('text')
                .attr('x', 18)
                .attr('y', 9)
                .attr('font-size', '11px')
                .text(d.label);
        });

    console.log('✓ Comparison chart rendered');
}

console.log('✓ Comparison module loaded');

// Bubble Chart Visualization
// Sumbu X: Daya Tampung, Y: Peminat, Ukuran: Rasio Keketatan

async function initBubbleChart() {
    const data = await loadData('ptn_stats.json');
    if (!data) {
        console.error('Failed to load PTN stats');
        return;
    }

    visualizationState.data.ptnStats = data;
    renderBubbleChart(data);
}

function renderBubbleChart(ptnData) {
    const container = d3.select('#bubble-view');
    container.selectAll('*').remove();

    const { width, height } = getContainerDimensions('#bubble-view');
    const margin = { top: 20, right: 30, bottom: 60, left: 60 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    // Create SVG
    const svg = container.append('svg')
        .attr('width', width)
        .attr('height', height);

    const g = svg.append('g')
        .attr('transform', `translate(${margin.left},${margin.top})`);

    // Scales
    const xScale = d3.scaleLinear()
        .domain([0, d3.max(ptnData, d => d.total_daya)])
        .range([0, innerWidth])
        .nice();

    const yScale = d3.scaleLinear()
        .domain([0, d3.max(ptnData, d => d.total_peminat)])
        .range([innerHeight, 0])
        .nice();

    const radiusScale = d3.scaleSqrt()
        .domain([0, d3.max(ptnData, d => d.avg_rasio)])
        .range([3, 30]);

    const colorByKategori = d3.scaleOrdinal()
        .domain(['Akademik', 'Vokasi', 'KIN'])
        .range(['#667eea', '#f093fb', '#4facfe']);

    // Add X axis
    g.append('g')
        .attr('transform', `translate(0,${innerHeight})`)
        .call(d3.axisBottom(xScale))
        .append('text')
        .attr('x', innerWidth / 2)
        .attr('y', 50)
        .attr('fill', 'black')
        .attr('text-anchor', 'middle')
        .attr('font-weight', 'bold')
        .text('Total Daya Tampung');

    // Add Y axis
    g.append('g')
        .call(d3.axisLeft(yScale))
        .append('text')
        .attr('transform', 'rotate(-90)')
        .attr('x', -innerHeight / 2)
        .attr('y', -45)
        .attr('fill', 'black')
        .attr('text-anchor', 'middle')
        .attr('font-weight', 'bold')
        .text('Total Peminat 2025');

    // Add bubbles
    const bubbles = g.selectAll('.bubble')
        .data(ptnData)
        .join('circle')
        .attr('class', 'node')
        .attr('cx', d => xScale(d.total_daya))
        .attr('cy', d => yScale(d.total_peminat))
        .attr('r', d => radiusScale(d.avg_rasio))
        .attr('fill', d => colorByKategori(d.kategori))
        .attr('opacity', 0.6)
        .on('mouseover', function(event, d) {
            d3.select(this).attr('opacity', 1).attr('stroke-width', 2);
            showTooltip(event, {
                ptn: d.ptn,
                kategori: d.kategori,
                value: d.total_daya,
                total_peminat: d.total_peminat,
                avg_rasio: d.avg_rasio
            });
        })
        .on('mouseout', function() {
            d3.select(this).attr('opacity', 0.6).attr('stroke-width', 0);
            hideTooltip();
        });

    // Add diagonal line for 1:1 ratio
    const maxValue = Math.max(...ptnData.map(d => d.total_daya));
    g.append('line')
        .attr('x1', xScale(0))
        .attr('y1', yScale(0))
        .attr('x2', xScale(maxValue))
        .attr('y2', yScale(maxValue))
        .attr('stroke', '#ddd')
        .attr('stroke-dasharray', '5,5')
        .attr('stroke-width', 1)
        .style('pointer-events', 'none');

    // Add legend
    const legendData = ['Akademik', 'Vokasi', 'KIN'];
    const legend = g.append('g')
        .attr('class', 'legend')
        .attr('transform', `translate(${innerWidth - 150}, 10)`);

    legend.selectAll('.legend-item')
        .data(legendData)
        .join('g')
        .attr('class', 'legend-item')
        .attr('transform', (d, i) => `translate(0, ${i * 25})`)
        .each(function(d, i) {
            const item = d3.select(this);
            item.append('circle')
                .attr('r', 6)
                .attr('fill', colorByKategori(d))
                .attr('opacity', 0.6);
            item.append('text')
                .attr('x', 15)
                .attr('y', 5)
                .attr('font-size', '12px')
                .text(d);
        });

    console.log('✓ Bubble chart rendered');
}

console.log('✓ Bubble chart module loaded');

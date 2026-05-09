// Map Visualization
// Peta sebaran PTN per kategori dengan histogram keketatan

async function initMap() {
    const kategoriData = await loadData('kategori_summary.json');
    const jalurData = await loadData('jalur_stats.json');
    
    if (!kategoriData) {
        console.error('Failed to load kategori data');
        return;
    }

    visualizationState.data.kategoriSummary = kategoriData;
    visualizationState.data.jalurStats = jalurData;
    renderMap(kategoriData, jalurData);
}

function renderMap(kategoriData, jalurData) {
    const container = d3.select('#map-view');
    container.selectAll('*').remove();

    const { width, height } = getContainerDimensions('#map-view');
    const margin = { top: 30, right: 30, bottom: 60, left: 60 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    // Create SVG
    const svg = container.append('svg')
        .attr('width', width)
        .attr('height', height);

    const g = svg.append('g')
        .attr('transform', `translate(${margin.left},${margin.top})`);

    // === Kategori Distribution ===
    const colorByKategori = d3.scaleOrdinal()
        .domain(['Akademik', 'Vokasi', 'KIN'])
        .range(['#667eea', '#f093fb', '#4facfe']);

    // Bar chart for kategori
    const xScale = d3.scaleBand()
        .domain(kategoriData.map(d => d.kategori))
        .range([0, innerWidth])
        .padding(0.4);

    const yScale = d3.scaleLinear()
        .domain([0, d3.max(kategoriData, d => d.total_peminat)])
        .range([innerHeight, 0])
        .nice();

    // Add bars
    g.selectAll('.bar')
        .data(kategoriData)
        .join('rect')
        .attr('class', 'node')
        .attr('x', d => xScale(d.kategori))
        .attr('y', d => yScale(d.total_peminat))
        .attr('width', xScale.bandwidth())
        .attr('height', d => innerHeight - yScale(d.total_peminat))
        .attr('fill', d => colorByKategori(d.kategori))
        .attr('opacity', 0.7)
        .on('mouseover', function(event, d) {
            d3.select(this).attr('opacity', 1);
            showTooltip(event, {
                kategori: d.kategori,
                ptn: `${d.total_ptn} PTN`,
                prodi: `${d.total_prodi} Prodi`,
                value: d.total_daya,
                total_peminat: d.total_peminat
            });
        })
        .on('mouseout', function() {
            d3.select(this).attr('opacity', 0.7);
            hideTooltip();
        });

    // Add value labels on bars
    g.selectAll('.bar-label')
        .data(kategoriData)
        .join('text')
        .attr('x', d => xScale(d.kategori) + xScale.bandwidth() / 2)
        .attr('y', d => yScale(d.total_peminat) - 5)
        .attr('text-anchor', 'middle')
        .attr('font-weight', 'bold')
        .attr('font-size', '12px')
        .text(d => formatNumber(d.total_peminat));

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
        .text('Kategori PTN');

    // Y axis
    g.append('g')
        .call(d3.axisLeft(yScale))
        .append('text')
        .attr('transform', 'rotate(-90)')
        .attr('x', -innerHeight / 2)
        .attr('y', -45)
        .attr('fill', 'black')
        .attr('text-anchor', 'middle')
        .attr('font-weight', 'bold')
        .text('Total Peminat');

    // === Jalur Comparison (smaller chart) ===
    if (jalurData && jalurData.length > 0) {
        const jalurContainer = container.append('div')
            .style('position', 'absolute')
            .style('bottom', '10px')
            .style('left', '50%')
            .style('transform', 'translateX(-50%)')
            .style('width', '400px')
            .style('background', 'white')
            .style('padding', '15px')
            .style('border-radius', '4px')
            .style('border', '1px solid #ddd');

        const jalurSvg = jalurContainer.append('svg')
            .attr('width', 400)
            .attr('height', 150);

        const jalurMargin = { top: 10, right: 20, bottom: 30, left: 40 };
        const jalurInnerWidth = 400 - jalurMargin.left - jalurMargin.right;
        const jalurInnerHeight = 150 - jalurMargin.top - jalurMargin.bottom;

        const jalurG = jalurSvg.append('g')
            .attr('transform', `translate(${jalurMargin.left},${jalurMargin.top})`);

        const jalurXScale = d3.scaleBand()
            .domain(jalurData.map(d => d.jalur))
            .range([0, jalurInnerWidth])
            .padding(0.3);

        const jalurYScale = d3.scaleLinear()
            .domain([0, d3.max(jalurData, d => d.total_peminat)])
            .range([jalurInnerHeight, 0]);

        jalurG.selectAll('.jalur-bar')
            .data(jalurData)
            .join('rect')
            .attr('class', 'node')
            .attr('x', d => jalurXScale(d.jalur))
            .attr('y', d => jalurYScale(d.total_peminat))
            .attr('width', jalurXScale.bandwidth())
            .attr('height', d => jalurInnerHeight - jalurYScale(d.total_peminat))
            .attr('fill', d => colorScale.jalur(d.jalur))
            .attr('opacity', 0.7)
            .on('mouseover', function(event, d) {
                d3.select(this).attr('opacity', 1);
                showTooltip(event, {
                    jalur: d.jalur,
                    prodi: `${d.total_prodi} Prodi`,
                    value: d.total_daya,
                    total_peminat: d.total_peminat
                });
            })
            .on('mouseout', function() {
                d3.select(this).attr('opacity', 0.7);
                hideTooltip();
            });

        jalurG.append('g')
            .attr('transform', `translate(0,${jalurInnerHeight})`)
            .call(d3.axisBottom(jalurXScale));

        jalurG.append('g')
            .call(d3.axisLeft(jalurYScale).tickSize(-jalurInnerWidth));

        jalurContainer.insert('h4', ':first-child')
            .text('Perbandingan Jalur')
            .style('font-size', '13px')
            .style('margin-bottom', '10px');
    }

    console.log('✓ Map rendered');
}

console.log('✓ Map module loaded');

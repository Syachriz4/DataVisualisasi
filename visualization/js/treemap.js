// Treemap Visualization
// Hierarki: Kategori -> PTN -> Prodi

async function initTreemap() {
    const data = await loadData('hierarchy.json');
    if (!data) {
        console.error('Failed to load hierarchy data');
        return;
    }

    console.log('✓ Hierarchy data loaded:', data);
    visualizationState.data.hierarchy = data;
    renderTreemap(data);
}

function renderTreemap(hierarchyData) {
    const container = d3.select('#treemap-view');
    container.selectAll('*').remove();

    const { width, height } = getContainerDimensions('#treemap-view');
    console.log('Treemap dimensions:', width, height);

    if (width < 100 || height < 100) {
        console.warn('Container too small:', width, height);
        return;
    }

    // Create SVG
    const svg = container.append('svg')
        .attr('width', width)
        .attr('height', height)
        .style('background', 'white');

    // Create treemap layout
    const treemapLayout = d3.treemap()
        .size([width, height])
        .paddingTop(30)
        .paddingRight(1)
        .paddingBottom(1)
        .paddingLeft(1)
        .round(true);

    // Create hierarchy
    const root = d3.hierarchy(hierarchyData)
        .sum(d => d.value || 1)
        .sort((a, b) => (b.value || 0) - (a.value || 0));

    // Apply treemap
    treemapLayout(root);

    console.log('✓ Treemap layout applied. Root children:', root.children?.length);

    // Get all nodes
    const allNodes = root.descendants();
    console.log('✓ Total nodes:', allNodes.length);

    // Define color scale
    const colorByKategori = d3.scaleOrdinal()
        .domain(['Akademik', 'Vokasi', 'KIN'])
        .range(['#667eea', '#f093fb', '#4facfe']);

    // Draw all nodes except root
    const nodes = svg.selectAll('.node')
        .data(allNodes.filter(d => d.depth > 0))
        .join('g')
        .attr('class', 'node-group');

    // Draw rectangles
    nodes.append('rect')
        .attr('x', d => d.x0)
        .attr('y', d => d.y0)
        .attr('width', d => d.x1 - d.x0)
        .attr('height', d => d.y1 - d.y0)
        .attr('fill', d => {
            // Get kategori from depth 1
            let kategori = 'Unknown';
            if (d.depth === 1) {
                kategori = d.data.name;
            } else if (d.parent && d.parent.depth === 1) {
                kategori = d.parent.data.name;
            }
            return colorByKategori(kategori);
        })
        .attr('opacity', d => 0.5 + (d.depth * 0.25))
        .attr('stroke', '#fff')
        .attr('stroke-width', 2)
        .on('mouseover', function(event, d) {
            d3.select(this).attr('opacity', 1).attr('stroke-width', 3);
            showTooltip(event, {
                name: d.data.name,
                kategori: d.parent?.data?.name || d.data.kategori,
                value: d.data.value || d.value,
                peminat: d.data.peminat
            });
        })
        .on('mouseout', function() {
            d3.select(this).attr('opacity', d => 0.5 + (d.depth * 0.25)).attr('stroke-width', 2);
            hideTooltip();
        });

    // Add labels
    nodes.append('text')
        .attr('x', d => d.x0 + 5)
        .attr('y', d => d.y0 + 20)
        .attr('font-weight', 'bold')
        .attr('font-size', d => {
            const width = d.x1 - d.x0;
            return width > 100 ? '12px' : '10px';
        })
        .attr('fill', 'white')
        .style('pointer-events', 'none')
        .text(d => {
            const width = d.x1 - d.x0;
            const text = d.data.name;
            if (width < 40) return '';
            const maxChars = Math.floor(width / 8);
            return text.substring(0, maxChars);
        });

    // Add legend
    const legend = container.append('div')
        .attr('class', 'legend')
        .style('position', 'absolute')
        .style('top', '10px')
        .style('right', '10px')
        .style('background', 'white')
        .style('padding', '10px')
        .style('border', '1px solid #ddd')
        .style('border-radius', '4px')
        .style('z-index', '10');

    legend.append('div')
        .style('font-weight', 'bold')
        .style('margin-bottom', '8px')
        .text('Kategori PTN:');

    ['Akademik', 'Vokasi', 'KIN'].forEach(kat => {
        const item = legend.append('div')
            .attr('class', 'legend-item')
            .style('display', 'flex')
            .style('align-items', 'center')
            .style('margin-bottom', '5px')
            .style('font-size', '12px');
        item.append('div')
            .attr('class', 'legend-color')
            .style('width', '12px')
            .style('height', '12px')
            .style('background', colorByKategori(kat))
            .style('margin-right', '8px')
            .style('border-radius', '2px');
        item.append('span').text(kat);
    });

    console.log('✓ Treemap rendered successfully');
}

console.log('✓ Treemap module loaded');

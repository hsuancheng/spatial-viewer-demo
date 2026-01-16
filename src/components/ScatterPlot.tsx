import React, { useMemo, useState } from 'react';
import * as d3 from 'd3';
import type { Cell } from '../utils/dataLoader';

interface ScatterPlotProps {
    data: Cell[];
    colorMode: 'celltype' | 'gene';
    selectedGene: string;
    hiddenCellTypes: Set<string>;
}

export const ScatterPlot: React.FC<ScatterPlotProps> = ({
    data,
    colorMode,
    selectedGene,
    hiddenCellTypes,
}) => {
    const [hoveredCell, setHoveredCell] = useState<Cell | null>(null);
    const [tooltipPos, setTooltipPos] = useState<{ x: number, y: number } | null>(null);

    const width = 800;
    const height = 600;
    const margin = { top: 20, right: 20, bottom: 20, left: 20 };

    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    // Filter visible data
    const visibleData = useMemo(() => {
        return data.filter(d => !hiddenCellTypes.has(d.celltype));
    }, [data, hiddenCellTypes]);

    // Compute domains
    const xExtent = d3.extent(data, d => d.x) as [number, number];
    const yExtent = d3.extent(data, d => d.y) as [number, number];

    // Scales
    const xScale = useMemo(() => d3.scaleLinear()
        .domain(xExtent)
        .range([0, innerWidth])
        .nice(), [xExtent, innerWidth]);

    const yScale = useMemo(() => d3.scaleLinear()
        .domain(yExtent)
        .range([innerHeight, 0]) // Flip Y for standard Cartesian
        .nice(), [yExtent, innerHeight]);

    // Color scales
    const colorScaleType = useMemo(() => d3.scaleOrdinal(d3.schemeCategory10), []);

    const colorScaleGene = useMemo(() => {
        const geneExtent = d3.extent(data, d => Number(d[selectedGene] || 0)) as [number, number];
        return d3.scaleSequential()
            .domain(geneExtent)
            .interpolator(d3.interpolateViridis);
    }, [data, selectedGene]);

    const handleMouseEnter = (e: React.MouseEvent, cell: Cell) => {
        setHoveredCell(cell);
        setTooltipPos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseLeave = () => {
        setHoveredCell(null);
        setTooltipPos(null);
    };

    return (
        <div className="scatter-container">
            <svg width={width} height={height} className="scatter-plot">
                <g transform={`translate(${margin.left},${margin.top})`}>
                    {visibleData.map((d) => (
                        <circle
                            key={d.cell_id}
                            cx={xScale(d.x)}
                            cy={yScale(d.y)}
                            r={4}
                            fill={colorMode === 'celltype' ? colorScaleType(d.celltype) : colorScaleGene(Number(d[selectedGene] || 0))}
                            opacity={0.8}
                            stroke={hoveredCell?.cell_id === d.cell_id ? "black" : "none"}
                            strokeWidth={2}
                            onMouseEnter={(e) => handleMouseEnter(e, d)}
                            onMouseLeave={handleMouseLeave}
                        />
                    ))}
                </g>
            </svg>

            {hoveredCell && tooltipPos && (
                <div
                    className="tooltip"
                    style={{
                        left: tooltipPos.x + 10,
                        top: tooltipPos.y + 10,
                    }}
                >
                    <div><strong>ID:</strong> {hoveredCell.cell_id}</div>
                    <div><strong>Type:</strong> {hoveredCell.celltype}</div>
                    {colorMode === 'gene' && (
                        <div><strong>{selectedGene}:</strong> {hoveredCell[selectedGene]}</div>
                    )}
                </div>
            )}
        </div>
    );
};

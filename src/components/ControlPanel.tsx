import React from 'react';

interface ControlPanelProps {
    colorMode: 'celltype' | 'gene';
    setColorMode: (mode: 'celltype' | 'gene') => void;
    cellTypes: string[];
    hiddenCellTypes: Set<string>;
    toggleCellType: (type: string) => void;
    availableGenes: string[];
    selectedGene: string;
    setSelectedGene: (gene: string) => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
    colorMode,
    setColorMode,
    cellTypes,
    hiddenCellTypes,
    toggleCellType,
    availableGenes,
    selectedGene,
    setSelectedGene,
}) => {
    return (
        <div className="control-panel">
            <h3>Controls</h3>

            <div className="control-group">
                <label>Color Mode:</label>
                <select
                    value={colorMode}
                    onChange={(e) => setColorMode(e.target.value as 'celltype' | 'gene')}
                >
                    <option value="celltype">By Cell Type</option>
                    <option value="gene">By Gene Expression</option>
                </select>
            </div>

            {colorMode === 'gene' && (
                <div className="control-group">
                    <label>Select Gene:</label>
                    <select
                        value={selectedGene}
                        onChange={(e) => setSelectedGene(e.target.value)}
                    >
                        {availableGenes.map(gene => (
                            <option key={gene} value={gene}>{gene}</option>
                        ))}
                    </select>
                </div>
            )}

            <div className="control-group">
                <h4>Filter Cell Types</h4>
                <div className="checkbox-list">
                    {cellTypes.map(type => (
                        <label key={type} className="checkbox-label">
                            <input
                                type="checkbox"
                                checked={!hiddenCellTypes.has(type)}
                                onChange={() => toggleCellType(type)}
                            />
                            {type}
                        </label>
                    ))}
                </div>
            </div>
        </div>
    );
};

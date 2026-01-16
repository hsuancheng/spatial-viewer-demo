import { useEffect, useState, useMemo } from 'react';
import { loadData, type Cell } from './utils/dataLoader';
import { ScatterPlot } from './components/ScatterPlot';
import { ControlPanel } from './components/ControlPanel';
import './App.css';

function App() {
  const [data, setData] = useState<Cell[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // State
  const [colorMode, setColorMode] = useState<'celltype' | 'gene'>('celltype');
  const [selectedGene, setSelectedGene] = useState<string>('geneA');
  const [hiddenCellTypes, setHiddenCellTypes] = useState<Set<string>>(new Set());

  // Derived info
  const cellTypes = useMemo(() => Array.from(new Set(data.map(d => d.celltype))).sort(), [data]);
  const availableGenes = useMemo(() => {
    if (data.length === 0) return [];
    // Assume columns starting with 'gene' are genes, or just exclude standard cols
    const standardCols = ['cell_id', 'x', 'y', 'celltype'];
    return Object.keys(data[0]).filter(k => !standardCols.includes(k));
  }, [data]);

  useEffect(() => {
    // Determine base URL for data loading if deployed
    const baseUrl = import.meta.env.BASE_URL; // e.g., '/spatial-viewer-demo/'
    const dataUrl = `${baseUrl}data/cells.csv`;

    loadData(dataUrl)
      .then(setData)
      .catch((err) => {
        console.error(err);
        // Fallback verify if we missed the leading slash or something?
        // But usually public/data works relative to root.
        // Let's try loading relative if absolute fails, or vice versa.
        // Ideally simpler: just 'data/cells.csv' relative to index.html location should work?
        // Vite handles public assets by serving them at root.
        // If we are at /spatial-viewer-demo/, then 'data/cells.csv' -> /spatial-viewer-demo/data/cells.csv
        // So 'data/cells.csv' is safer if we are consistent.
        setError("Failed to load data")
      })
      .finally(() => setLoading(false));
  }, []);

  const toggleCellType = (type: string) => {
    const next = new Set(hiddenCellTypes);
    if (next.has(type)) {
      next.delete(type);
    } else {
      next.add(type);
    }
    setHiddenCellTypes(next);
  };

  if (loading) return <div className="loading">Loading data...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Spatial Transcriptomics Viewer</h1>
      </header>

      <main className="main-layout">
        <aside className="sidebar">
          <ControlPanel
            colorMode={colorMode}
            setColorMode={setColorMode}
            cellTypes={cellTypes}
            hiddenCellTypes={hiddenCellTypes}
            toggleCellType={toggleCellType}
            availableGenes={availableGenes}
            selectedGene={selectedGene}
            setSelectedGene={setSelectedGene}
          />
        </aside>

        <section className="visualization">
          <ScatterPlot
            data={data}
            colorMode={colorMode}
            selectedGene={selectedGene}
            hiddenCellTypes={hiddenCellTypes}
          />
        </section>
      </main>
    </div>
  );
}

export default App;

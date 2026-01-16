# Spatial Transcriptomics Viewer

A static, Single Page Application (SPA) for visualizing spatial transcriptomics data. Built with React, Vite, and D3.

## Project Setup

### Prerequisites
- Node.js (v18+ recommended)
- npm

### Installation
Install all dependencies:

```bash
npm install
```

### Local Development
Start the development server:

```bash
npm run dev
```
Open [http://localhost:5173/spatial-viewer-demo/](http://localhost:5173/spatial-viewer-demo/) to view the app.

### Build for Production
Generate the static assets in the `dist/` folder:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

---

## Deployment to GitHub Pages

This project is configured to be deployed to the path `/spatial-viewer-demo/`.

### 1. Configuration
The `vite.config.ts` file already has the base path set:
```typescript
base: '/spatial-viewer-demo/',
```
If your repository name is different, please update this value.

### 2. Manual Deployment Steps
The goal is to serve the contents of the `dist` folder.

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Push `dist` folder to `gh-pages` branch**:
   One common way is using the `gh-pages` package, or manually:
   
   ```bash
   # (Assuming you are in project root and initialized git)
   git checkout -b gh-pages
   # Remove everything from git except dist (be careful!)
   # A safer way using subtree or script is recommended.
   ```
   
   **Recommended Simple Way:**
   Use the `gh-pages` tool:
   1. `npm install gh-pages --save-dev`
   2. Add script to `package.json`: `"deploy": "gh-pages -d dist"`
   3. Run `npm run build && npm run deploy`

   **Alternative (Source Branch)**:
   If you commit the `dist` folder to your main branch (not recommended for standard apps but fine for simple demos), just enable Pages on the `src/dist` folder in GitHub Settings.

### 3. GitHub Settings
1. Go to your repository **Settings** -> **Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Select the branch (e.g., `gh-pages`) and folder (root `/`) where your built assets are located.

---

## Expansion Guide: Adding More Genes

The application is designed to be data-driven.

### 1. Modify the Data
Update `public/data/cells.csv`. Add new columns for your genes. 

**Example**:
```csv
cell_id,x,y,celltype,geneA,geneB,myNewGene
cell_1,10,20,Neuron,0.5,0.2,0.9
...
```

### 2. Update the Application
**No code changes are required!** 

The `dataLoader` and `App` logic automatically detect valid gene columns.
- Logic: Any column that is NOT `cell_id`, `x`, `y`, or `celltype` is treated as a gene.
- The **Color Mode** dropdown will act as a "Gene Expression" Toggle.
- The **Select Gene** dropdown will automatically populate with your new columns (`geneB`, `myNewGene`).
- The color scale (Viridis) will auto-adjust to the min/max of the selected gene column.

### 3. Color Mapping Logic
- **Categorical**: Uses `d3.schemeCategory10` for `celltype`.
- **Continuous**: Uses `d3.interpolateViridis` for gene values.
  - Domain is calculated dynamically: `[min(gene), max(gene)]`.
- To change this, modify `src/components/ScatterPlot.tsx` inside the `useMemo` hooks for `colorScaleType` or `colorScaleGene`.

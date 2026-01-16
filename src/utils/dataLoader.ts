import Papa from 'papaparse';

export interface Cell {
    cell_id: string;
    x: number;
    y: number;
    celltype: string;
    [key: string]: string | number; // For gene columns
}

export const loadData = async (url: string): Promise<Cell[]> => {
    return new Promise((resolve, reject) => {
        Papa.parse(url, {
            download: true,
            header: true,
            dynamicTyping: true,
            complete: (results) => {
                if (results.data && results.data.length > 0) {
                    // Filter out empty rows if any
                    const cleanData = (results.data as Cell[]).filter(row => row.cell_id && row.x !== null);
                    resolve(cleanData);
                } else {
                    reject(new Error("No data found"));
                }
            },
            error: (error) => {
                reject(error);
            },
        });
    });
};

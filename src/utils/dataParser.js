import Papa from 'papaparse';
import * as XLSX from 'xlsx';

/**
 * Normalize a raw data row into our standard intelligence node schema.
 * Flexible — handles various column naming conventions.
 */
function normalizeNode(row, fallbackType = 'OSINT') {
    const get = (keys) => {
        for (const k of keys) {
            const val = row[k] || row[k.toLowerCase()] || row[k.toUpperCase()];
            if (val !== undefined && val !== null && val !== '') return val;
        }
        return null;
    };

    const lat = parseFloat(get(['latitude', 'lat', 'Latitude', 'LAT', 'y']));
    const lng = parseFloat(get(['longitude', 'lng', 'lon', 'long', 'Longitude', 'LNG', 'LON', 'x']));

    if (isNaN(lat) || isNaN(lng)) return null;

    const type = (get(['type', 'Type', 'TYPE', 'intel_type', 'category']) || fallbackType).toUpperCase();

    return {
        id: get(['id', 'ID', 'node_id', '_id']) || `upload_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
        type: ['OSINT', 'HUMINT', 'IMINT'].includes(type) ? type : fallbackType,
        latitude: lat,
        longitude: lng,
        timestamp: get(['timestamp', 'time', 'date', 'datetime', 'Timestamp', 'Date']) || new Date().toISOString(),
        source: get(['source', 'Source', 'SOURCE', 'origin']) || 'Manual Upload',
        description: get(['description', 'desc', 'Description', 'note', 'notes', 'details']) || 'Uploaded intelligence node',
        image_url: get(['image_url', 'imageUrl', 'image', 'img', 'url', 'photo']) || null
    };
}

/**
 * Parse a CSV file and return normalized intelligence nodes.
 */
export function parseCSV(file) {
    return new Promise((resolve, reject) => {
        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            complete: (results) => {
                const nodes = results.data
                    .map(row => normalizeNode(row))
                    .filter(Boolean);
                resolve(nodes);
            },
            error: (err) => reject(err)
        });
    });
}

/**
 * Parse an Excel file (.xlsx / .xls) and return normalized intelligence nodes.
 */
export function parseExcel(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const workbook = XLSX.read(e.target.result, { type: 'array' });
                const sheetName = workbook.SheetNames[0];
                const sheet = workbook.Sheets[sheetName];
                const data = XLSX.utils.sheet_to_json(sheet);
                const nodes = data.map(row => normalizeNode(row)).filter(Boolean);
                resolve(nodes);
            } catch (err) {
                reject(err);
            }
        };
        reader.onerror = reject;
        reader.readAsArrayBuffer(file);
    });
}

/**
 * Parse a JSON file and return normalized intelligence nodes.
 */
export function parseJSON(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                let data = JSON.parse(e.target.result);
                if (!Array.isArray(data)) data = [data];
                const nodes = data.map(row => normalizeNode(row)).filter(Boolean);
                resolve(nodes);
            } catch (err) {
                reject(err);
            }
        };
        reader.onerror = reject;
        reader.readAsText(file);
    });
}

/**
 * Create an IMINT node from a JPEG/JPG image upload.
 * Prompts for coordinates or uses defaults.
 */
export function createIMINTFromImage(file, coords = null) {
    return new Promise((resolve) => {
        const url = URL.createObjectURL(file);
        const node = {
            id: `imint_upload_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
            type: 'IMINT',
            latitude: coords?.lat || 28.6139 + (Math.random() - 0.5) * 2,
            longitude: coords?.lng || 77.2090 + (Math.random() - 0.5) * 2,
            timestamp: new Date().toISOString(),
            source: `Image Upload: ${file.name}`,
            description: `Uploaded imagery — ${file.name}`,
            image_url: url,
            _localFile: true
        };
        resolve(node);
    });
}

/**
 * Auto-detect file type and parse accordingly.
 */
export async function parseFile(file) {
    const name = file.name.toLowerCase();
    const ext = name.split('.').pop();

    switch (ext) {
        case 'csv':
            return parseCSV(file);
        case 'xlsx':
        case 'xls':
            return parseExcel(file);
        case 'json':
            return parseJSON(file);
        case 'jpg':
        case 'jpeg':
        case 'png':
            const node = await createIMINTFromImage(file);
            return [node];
        default:
            throw new Error(`Unsupported file format: .${ext}`);
    }
}

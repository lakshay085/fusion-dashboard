/**
 * API client for backend communication.
 * When backend is not available, functions gracefully return empty arrays.
 */

const API_BASE = import.meta.env.VITE_API_BASE || '';

/**
 * Fetch OSINT data from MongoDB via backend.
 */
export async function fetchOSINT() {
    if (!API_BASE) return [];
    try {
        const res = await fetch(`${API_BASE}/api/osint`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return await res.json();
    } catch (err) {
        console.warn('OSINT fetch failed (backend may not be configured):', err.message);
        return [];
    }
}

/**
 * Fetch IMINT data from S3 via backend.
 */
export async function fetchIMINT() {
    if (!API_BASE) return [];
    try {
        const res = await fetch(`${API_BASE}/api/imint`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return await res.json();
    } catch (err) {
        console.warn('IMINT fetch failed (backend may not be configured):', err.message);
        return [];
    }
}

/**
 * Upload a file to backend for processing.
 */
export async function uploadFile(file) {
    if (!API_BASE) return null;
    try {
        const formData = new FormData();
        formData.append('file', file);
        const res = await fetch(`${API_BASE}/api/upload`, {
            method: 'POST',
            body: formData
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return await res.json();
    } catch (err) {
        console.warn('File upload failed (backend may not be configured):', err.message);
        return null;
    }
}

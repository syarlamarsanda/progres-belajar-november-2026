export const API_URL = 'http://127.0.0.1:8000/api';
export async function apiRequest(path, { method = 'GET', body = null, token = null } = {}) {
    const headers = {
        Accept: 'application/json',
    };

    if (body) {
        headers['Content-Type'] = 'application/json';
    }
    if (token) {
        headers.Authorization = 'Bearer ' + token;
    }

    try {
        const response = await fetch(API_URL + path, {
            method,
            headers,
            body: body ? JSON.stringify(body) : null,
        });
        const data = await response.json().catch(() => null);

        return { ok: response.ok, status: response.status, data };
    } catch (error) {
        return { ok: false, status: 0, data: { message: 'Cannot connect to server' } };
    }
}

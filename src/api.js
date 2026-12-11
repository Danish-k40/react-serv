// Small fetch wrapper for the Laravel JSON API (separate backend project).
const API_URL = (import.meta.env.VITE_API_URL || "http://127.0.0.1:8010/api").replace(/\/$/, "");
async function request(method, url, body) {
    const res = await fetch(`${API_URL}${url}`, {
        method,
        headers: {
            Accept: 'application/json',
            ...(body ? { 'Content-Type': 'application/json' } : {}),
        },
        body: body ? JSON.stringify(body) : undefined,
    });

    if (res.status === 204) return null;
    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
        const err = new Error(data.message || `Request failed (${res.status})`);
        err.status = res.status;
        err.errors = data.errors || {};
        throw err;
    }
    return data;
}

export const api = {
    listProducts: ({ page = 1, search = '' } = {}) =>
        request('GET', `/products?${new URLSearchParams({ page, search })}`),
    getProduct: (id) => request('GET', `/products/${id}`),
    createProduct: (data) => request('POST', '/products', data),
    updateProduct: (id, data) => request('PUT', `/products/${id}`, data),
    deleteProduct: (id) => request('DELETE', `/products/${id}`),
};

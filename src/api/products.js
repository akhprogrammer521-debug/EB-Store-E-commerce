const PRODUCTS_API_URL = 'https://dummyjson.com/products';

const getProductsUrl = ({ search = '', category = '', limit = 30, skip = 0 } = {}) => {
    let url = PRODUCTS_API_URL;

    if (search) {
        url += `/search?q=${encodeURIComponent(search)}`;
    } else if (category) {
        url += `/category/${encodeURIComponent(category)}`;
    }

    const separator = url.includes('?') ? '&' : '?';
    return `${url}${separator}limit=${limit}&skip=${skip}`;
};

const getJson = async (url, signal) => {
    const response = await fetch(url, { signal });

    if (!response.ok) {
        throw new Error('Unable to load products right now.');
    }

    return response.json();
};

export const fetchProducts = async (options = {}) => {
    const data = await getJson(getProductsUrl(options), options.signal);
    return data.products ?? [];
};

export const fetchProduct = async (id, signal) => {
    return getJson(`${PRODUCTS_API_URL}/${encodeURIComponent(id)}`, signal);
};

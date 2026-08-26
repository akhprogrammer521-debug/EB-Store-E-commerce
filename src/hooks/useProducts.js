import { useEffect, useState } from 'react';
import { fetchProduct, fetchProducts } from '../api/products';

export const useProducts = ({ search = '', category = '', limit = 30, skip = 0, enabled = true } = {}) => {
    const requestKey = `${search}|${category}|${limit}|${skip}`;
    const [state, setState] = useState({ products: [], error: '', loadedKey: null });

    useEffect(() => {
        if (!enabled) {
            return undefined;
        }

        const controller = new AbortController();

        fetchProducts({ search, category, limit, skip, signal: controller.signal })
            .then((products) => setState({ products, error: '', loadedKey: requestKey }))
            .catch((requestError) => {
                if (requestError.name !== 'AbortError') {
                    setState({ products: [], error: requestError.message, loadedKey: requestKey });
                }
            });

        return () => controller.abort();
    }, [category, enabled, limit, requestKey, search, skip]);

    return {
        products: state.products,
        loading: enabled && state.loadedKey !== requestKey,
        error: state.loadedKey === requestKey ? state.error : '',
    };
};

export const useProduct = (id) => {
    const [state, setState] = useState({ product: null, error: '', loadedId: null });

    useEffect(() => {
        const controller = new AbortController();

        fetchProduct(id, controller.signal)
            .then((product) => setState({ product, error: '', loadedId: id }))
            .catch((requestError) => {
                if (requestError.name !== 'AbortError') {
                    setState({ product: null, error: requestError.message, loadedId: id });
                }
            });

        return () => controller.abort();
    }, [id]);

    return {
        product: state.product,
        loading: state.loadedId !== id,
        error: state.loadedId === id ? state.error : '',
    };
};

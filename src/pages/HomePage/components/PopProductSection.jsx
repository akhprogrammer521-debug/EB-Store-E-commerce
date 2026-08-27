// Import Swiper React components

// Import Swiper styles
import { useState } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import ProductCard from "../../../components/ui/ProductCard";
import { useProducts } from '../../../hooks/useProducts';
import { ProductGridSkeleton } from '../../../components/ui/SkeletonLoader';

const categories = [
    { label: 'All', value: 'all' },
    { label: 'Cameras', value: 'cameras', search: 'camera' },
    { label: 'Laptops', value: 'laptops', category: 'laptops' },
    { label: 'Tablets', value: 'tablets', category: 'tablets' },
    { label: 'Mouse', value: 'mouse', search: 'mouse' },
];

const PopProductSection = ({ products: homeProducts, loading: homeLoading, error: homeError }) => {
    const [activeCategory, setActiveCategory] = useState('all');
    const activeFilter = categories.find(({ value }) => value === activeCategory);
    const categoryRequest = useProducts({
        category: activeFilter?.category,
        search: activeFilter?.search,
        limit: 8,
        enabled: activeCategory !== 'all',
    });
    const isAllProducts = activeCategory === 'all';
    const products = isAllProducts ? homeProducts : categoryRequest.products;
    const loading = isAllProducts ? homeLoading : categoryRequest.loading;
    const error = isAllProducts ? homeError : categoryRequest.error;

    return (
        <>
            <Container className="mt-4 py-4 px-0 popular-products-heading" data-aos="fade-down">
                <div className="products popular-products-header d-flex justify-content-between align-items-center">
                    <p className="fw-bolder fs-3 popular">Popular Products</p>
                    <ul className="product-filter-list d-flex justify-content-around gap-3">
                        {categories.map((category) => (
                            <li key={category.label}>
                                <button
                                    type="button"
                                    className={activeCategory === category.value ? 'category-filter active' : 'category-filter'}
                                    onClick={() => setActiveCategory(category.value)}
                                >
                                    {category.label}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </Container>
            <Container className="" data-aos="fade-up">
                {loading && <ProductGridSkeleton count={8} lg={3} />}
                {!loading && (
                    <Row className="g-4">
                    {!loading && error && <p className="text-center text-danger">{error}</p>}
                    {!loading && !error && products.length === 0 && <p className="text-center">No products found.</p>}
                    {!loading && !error && products.slice().sort((first, second) => second.rating - first.rating).slice(0, 8).map((product) => (
                        <Col xs={12} sm={6} lg={3} key={product.id}>
                            <ProductCard product={product} />
                        </Col>
                    ))}
                    </Row>
                )}
                
            </Container>
        </>
    )
}

export default PopProductSection

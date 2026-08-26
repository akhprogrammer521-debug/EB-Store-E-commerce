import { useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import { useSearchParams } from 'react-router';
import PageLayout from "../../Layout";
import OfferSection from "../HomePage/components/OfferSection";
import { useProducts } from '../../hooks/useProducts';
import GroupSelection from "./components/GroupSelection";
import ProductsCard from "./components/ProductsCard";
import SelectItem from "./components/SelectItem";

const normalize = (value) => String(value ?? '').toLowerCase();

const searchableProductText = (product) => [
    product.title,
    product.category,
    product.description,
    ...(product.tags ?? []),
].map(normalize).join(' ');

const hasProductTerm = (product, ...terms) => {
    const productText = searchableProductText(product);
    return terms.some((term) => productText.includes(term));
};

const categoryOptions = [
    { title: 'All Categories', value: 'all', matches: () => true },
    { title: 'Tablet', value: 'tablet', matches: (product) => hasProductTerm(product, 'tablet') },
    { title: 'Laptop', value: 'laptop', matches: (product) => hasProductTerm(product, 'laptop') },
    { title: 'Headphone', value: 'headphone', matches: (product) => hasProductTerm(product, 'headphone', 'earphone') },
    { title: 'Game Play', value: 'game', matches: (product) => hasProductTerm(product, 'game', 'gaming', 'controller') },
    {
        title: 'Other',
        value: 'other',
        matches: (product) => ![
            'tablet', 'laptop', 'headphone', 'earphone', 'game', 'gaming', 'controller',
        ].some((term) => searchableProductText(product).includes(term)),
    },
];

const availabilityOptions = [
    { title: 'In stock', value: 'in-stock', matches: (product) => product.stock > 0 },
    { title: 'Out of stock', value: 'out-of-stock', matches: (product) => product.stock <= 0 },
];

const productTypeOptions = [
    { title: 'Smart-watch', value: 'smart-watch', matches: (product) => hasProductTerm(product, 'smartwatch', 'smart watch') },
    { title: 'Smart-phone', value: 'smart-phone', matches: (product) => hasProductTerm(product, 'smartphone', 'smart phone') },
    { title: 'Headphones', value: 'headphones', matches: (product) => hasProductTerm(product, 'headphone', 'earphone') },
];

const priceOptions = [
    { title: 'Under $50', value: 'under-50', matches: (product) => product.price < 50 },
    { title: '$50 - $100', value: '50-100', matches: (product) => product.price >= 50 && product.price <= 100 },
    { title: 'Over $100', value: 'over-100', matches: (product) => product.price > 100 },
];

const getBrandOptions = (products) => {
    const brands = [...new Set(products.map((product) => product.brand).filter(Boolean))].slice(0, 6);

    return brands.map((brand) => ({
        title: brand,
        value: `brand-${normalize(brand).replace(/\s+/g, '-')}`,
        matches: (product) => product.brand === brand,
    }));
};

const initialFilters = {
    category: [],
    availability: [],
    type: [],
    brand: [],
    price: [],
};

const ProductPage = () => {
    const [searchParams] = useSearchParams();
    const searchQuery = searchParams.get('search')?.trim() ?? '';
    const { products, loading, error } = useProducts({ search: searchQuery, limit: 12 });
    const [filters, setFilters] = useState(initialFilters);

    const filterGroups = [
        { key: 'category', title: 'Categories', options: categoryOptions },
        { key: 'availability', title: 'Availability', options: availabilityOptions },
        { key: 'type', title: 'Product type', options: productTypeOptions },
        { key: 'brand', title: 'Brand', options: getBrandOptions(products) },
        { key: 'price', title: 'Price', options: priceOptions },
    ];

    const toggleFilter = (groupKey, value) => {
        setFilters((currentFilters) => {
            if (groupKey === 'category' && value === 'all') {
                return { ...currentFilters, category: [] };
            }

            const currentValues = currentFilters[groupKey];
            const nextValues = currentValues.includes(value)
                ? currentValues.filter((currentValue) => currentValue !== value)
                : [...currentValues, value];

            return { ...currentFilters, [groupKey]: nextValues };
        });
    };

    const filteredProducts = products.filter((product) => filterGroups.every(({ key, options }) => {
        const selectedValues = filters[key];

        if (selectedValues.length === 0) {
            return true;
        }

        return selectedValues.some((value) => options.find((option) => option.value === value)?.matches(product));
    }));

    const resetFilters = () => setFilters(initialFilters);
    const activeFilterCount = Object.values(filters).reduce((total, selectedValues) => total + selectedValues.length, 0);

    return (
        <PageLayout>
            <Container className="products-page-container my-5" data-aos="fade-up">
                <Row className="g-4">
                    <Col xs={12} lg={3} className="filters-sidebar">
                        <div className="filter-panel border rounded-3 p-3" data-aos="fade-right">
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <h2 className="h5 name-product mb-0">Filters</h2>
                                <button type="button" className="filter-reset" onClick={resetFilters} disabled={activeFilterCount === 0}>
                                    Reset all
                                </button>
                            </div>
                            {filterGroups.map((group, groupIndex) => (
                                <div key={group.key}>
                                    <GroupSelection
                                        title={group.title}
                                        numOfSelected={filters[group.key].length}
                                        onReset={() => setFilters((currentFilters) => ({ ...currentFilters, [group.key]: [] }))}
                                    />
                                    <ul className="group-selection list-unstyled">
                                        {group.options.map((option) => {
                                            const id = `filter-${group.key}-${option.value}`;
                                            const checked = group.key === 'category' && option.value === 'all'
                                                ? filters.category.length === 0
                                                : filters[group.key].includes(option.value);

                                            return (
                                                <li key={option.value}>
                                                    <SelectItem
                                                        title={option.title}
                                                        numSelected={products.filter(option.matches).length}
                                                        id={id}
                                                        checked={checked}
                                                        onChange={() => toggleFilter(group.key, option.value)}
                                                    />
                                                </li>
                                            );
                                        })}
                                    </ul>
                                    {groupIndex < filterGroups.length - 1 && <div className="my-3 border-bottom" />}
                                </div>
                            ))}
                        </div>
                    </Col>
                    <Col xs={12} lg={9}>
                        <div className="search-results-header d-flex justify-content-between align-items-center mb-4" data-aos="fade-left">
                            <h1 className="h3 name-product mb-0">
                                {searchQuery ? `Search results for "${searchQuery}"` : 'All products'}
                            </h1>
                            {!loading && !error && <span className="text-secondary">{filteredProducts.length} products</span>}
                        </div>
                        <ProductsCard
                            key={`${searchQuery}-${JSON.stringify(filters)}`}
                            products={filteredProducts}
                            loading={loading}
                            error={error}
                        />
                    </Col>
                </Row>
            </Container>
            <OfferSection />
        </PageLayout>
    );
};

export default ProductPage;

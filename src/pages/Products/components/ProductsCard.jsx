import { Col, Row } from 'react-bootstrap';
import ProductCard from "../../../components/ui/ProductCard";
import { ProductGridSkeleton } from "../../../components/ui/SkeletonLoader";

const PRODUCTS_PER_PAGE = 12;

const ProductsCard = ({ products = [], loading, error }) => {
    if (loading) {
        return <ProductGridSkeleton count={12} />;
    }

    if (error) {
        return <p className="text-center text-danger my-5">{error}</p>;
    }

    if (products.length === 0) {
        return <p className="text-center my-5">No products found.</p>;
    }

    return (
        <Row className="products-grid g-4">
            {products.slice(0, PRODUCTS_PER_PAGE).map((product) => (
                <Col xs={12} sm={6} lg={4} key={product.id}>
                    <ProductCard product={product} />
                </Col>
            ))}
        </Row>
    );
};

export default ProductsCard;

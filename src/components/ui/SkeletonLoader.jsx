import { Col, Container, Row } from 'react-bootstrap';

export const SkeletonBlock = ({ className = '' }) => (
    <span className={`skeleton-block ${className}`} aria-hidden="true" />
);

export const ProductCardSkeleton = () => (
    <div className="skeleton-product-card border rounded-3 p-4 h-100" aria-hidden="true">
        <SkeletonBlock className="skeleton-product-image" />
        <SkeletonBlock className="skeleton-line skeleton-line-title" />
        <SkeletonBlock className="skeleton-line skeleton-line-price" />
        <SkeletonBlock className="skeleton-line skeleton-line-rating" />
        <SkeletonBlock className="skeleton-product-button" />
    </div>
);

export const ProductGridSkeleton = ({ count = 12, lg = 4 }) => (
    <Row className="products-grid g-4" aria-label="Loading products" role="status">
        {Array.from({ length: count }, (_, index) => (
            <Col xs={12} sm={6} lg={lg} key={`product-skeleton-${index}`}>
                <ProductCardSkeleton />
            </Col>
        ))}
    </Row>
);

export const HeroSkeleton = () => (
    <Container className="hero-skeleton my-5" aria-label="Loading featured products" role="status">
        <Row className="align-items-center">
            <Col xs={12} lg={6}>
                <SkeletonBlock className="skeleton-line skeleton-hero-title" />
                <div className="d-flex gap-3 mt-4">
                    <SkeletonBlock className="skeleton-hero-button" />
                    <SkeletonBlock className="skeleton-hero-button" />
                </div>
            </Col>
            <Col xs={12} lg={6}>
                <SkeletonBlock className="skeleton-hero-image" />
            </Col>
        </Row>
    </Container>
);

export const FeaturedProductSkeleton = () => (
    <Container className="my-5 featured-product-section" aria-label="Loading featured product" role="status">
        <Row className="g-3">
            <Col xs={12} lg={7}>
                <div className="skeleton-featured-card border rounded-3 p-4 d-flex align-items-center gap-4">
                    <SkeletonBlock className="skeleton-featured-image" />
                    <div className="flex-grow-1">
                        <SkeletonBlock className="skeleton-line skeleton-line-title" />
                        <SkeletonBlock className="skeleton-line skeleton-line-price mt-4" />
                        <SkeletonBlock className="skeleton-line skeleton-line-rating mt-4" />
                        <SkeletonBlock className="skeleton-featured-button mt-4" />
                    </div>
                </div>
            </Col>
            <Col xs={12} lg={5}>
                <div className="d-flex flex-column gap-3 h-100">
                    {[0, 1].map((item) => (
                        <div className="skeleton-featured-side border rounded-3 p-4 d-flex align-items-center gap-4 flex-fill" key={item}>
                            <SkeletonBlock className="skeleton-side-image" />
                            <div className="flex-grow-1">
                                <SkeletonBlock className="skeleton-line skeleton-line-title" />
                                <SkeletonBlock className="skeleton-line skeleton-line-price mt-3" />
                                <SkeletonBlock className="skeleton-line skeleton-line-rating mt-3" />
                            </div>
                        </div>
                    ))}
                </div>
            </Col>
        </Row>
    </Container>
);

export const ProductDetailsSkeleton = () => (
    <Container className="my-5" aria-label="Loading product details" role="status">
        <Row className="g-5">
            <Col xs={12} lg={6}>
                <SkeletonBlock className="skeleton-details-image" />
            </Col>
            <Col xs={12} lg={6}>
                <SkeletonBlock className="skeleton-line skeleton-details-title" />
                <SkeletonBlock className="skeleton-line skeleton-line-price mt-4" />
                <SkeletonBlock className="skeleton-line skeleton-line-rating mt-4" />
                <SkeletonBlock className="skeleton-details-description mt-4" />
                <SkeletonBlock className="skeleton-details-button mt-4" />
            </Col>
        </Row>
    </Container>
);

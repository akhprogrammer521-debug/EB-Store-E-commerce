import { Col, Container, Row } from "react-bootstrap";
import { CiStar } from "react-icons/ci";
import { CiShoppingCart } from "react-icons/ci";
import { FaEye } from "react-icons/fa";
import { Link } from "react-router";
import { useCart } from '../../../context/useCart';
import { FeaturedProductSkeleton } from '../../../components/ui/SkeletonLoader';

const ProductDetails = ({ product, products = [], loading, error, fallbackImage }) => {
    const { addToCart } = useCart();
    if (loading) {
        return <FeaturedProductSkeleton />;
    }

    if (error) {
        return <p className="text-center text-danger my-5">{error}</p>;
    }

    if (!product) {
        return null;
    }

    const image = product.thumbnail ?? fallbackImage;
    const name = product.title;
    const price = product.price;
    const sideProducts = products.slice(1, 3);

    return (
        <>
            <Container className="my-5 featured-product-section" data-aos="fade-up">
                <Row className="g-3 align-items-stretch">
                    <Col xs={12} lg={7} className="d-flex">
                        <div className="featured-product-main-card border rounded-3 p-4 d-flex align-items-center gap-4 w-100 h-100">
                            <div className="featured-product-main-image flex-shrink-0"><img src={image} alt={name} /></div>
                            <div className="featured-product-main-content d-flex flex-column justify-content-center gap-3">
                                <p className="fw-bold">{name}</p>
                                <p>${price}</p>
                                <div className="d-flex gap-1">
                                    <CiStar />
                                    <CiStar />
                                    <CiStar />
                                    <CiStar />
                                    <CiStar />
                                </div>
                                <div className="d-flex gap-1">
                                    <div className="circle">57</div>
                                    <div className="circle">11</div>
                                    <div className="circle">33</div>
                                    <div className="circle">59</div>
                                </div>
                                <div className="add-to-cart d-flex justify-content-between align-items-center">
                                    <button className="btn-add" type="button" onClick={() => addToCart(product)}>
                                        Add to Cart
                                        <CiShoppingCart className="cart-shopping rounded-circle " />
                                    </button>
                                    <Link to={`/product_detail?id=${product.id}`} className="view"><FaEye /></Link>
                                </div>
                            </div>
                        </div>
                    </Col>
                    <Col xs={12} lg={5} className="d-flex">
                        <div className="featured-product-side-stack d-flex flex-column gap-3 w-100 h-100">
                            {[0, 1].map((item) => {
                                const sideProduct = sideProducts[item] ?? product;

                                return (
                                <Link key={sideProduct.id ?? item} to={`/product_detail?id=${sideProduct.id}`} className="featured-product-side-card border rounded-3 p-4 d-flex align-items-center gap-4 flex-fill text-reset">
                                    <div className="featured-product-side-image flex-shrink-0"><img src={sideProduct.thumbnail} alt={sideProduct.title} /></div>
                                    <div className="featured-product-side-content d-flex flex-column justify-content-center gap-3">
                                        <p className="fw-bold">{sideProduct.title}</p>
                                        <p>${sideProduct.price}</p>
                                        <div className="d-flex gap-1">
                                            <CiStar />
                                            <CiStar />
                                            <CiStar />
                                            <CiStar />
                                            <CiStar />
                                        </div>
                                    </div>
                                </Link>
                                );
                            })}
                        </div>

                    </Col>
                </Row>
            </Container>
        </>
    )
}

export default ProductDetails

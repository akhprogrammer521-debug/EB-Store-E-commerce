import { Col, Row } from "react-bootstrap";
import { CiFacebook, CiHeart, CiStar } from "react-icons/ci";
import { FaCheck } from "react-icons/fa6";
import { PiWhatsappLogo } from "react-icons/pi";
import { TbBrandGoogle } from "react-icons/tb";
import ButtonSize from "./ButtonSize";
import Button from "../components/Button";
import ProductCard from "../../../components/ui/ProductCard";
import { useCart } from "../../../context/useCart";

const ProductDetailSection = ({ product, relatedProducts = [] }) => {
    const { addToCart } = useCart();
    const productImages = product.images?.length ? product.images : [product.thumbnail];
    const isInStock = product.stock > 0;

    return (
        <>
            <Row className="g-5">
                <Col lg={6}>
                    <div className="border rounded-3 p-4">
                        <img className="w-100 product-detail-image" src={productImages[0]} alt={product.title} />
                    </div>
                </Col>
                <Col lg={6} className="h-100">
                    <div className="d-flex flex-column gap-4">
                        <p className="name-product">{product.title}</p>
                        <p className="price-product fw-bold">${product.price.toFixed(2)}</p>
                        <div className="rates d-flex gap-1 align-items-center" aria-label={`${product.rating} out of 5 stars`}>
                            {[1, 2, 3, 4, 5].map((star) => <CiStar key={star} />)}
                            <small className="text-secondary">{product.rating.toFixed(1)} ({product.reviews?.length ?? 0} reviews)</small>
                        </div>
                        <p className="d-flex align-items-center gap-2">
                            <span className="fw-bold">Availability:</span>
                            {isInStock && <FaCheck className="product-state" />}
                            <span className={isInStock ? "product-state" : "text-danger"}>
                                {isInStock ? "In Stock" : "Out of Stock"}
                            </span>
                        </p>
                        <p className="text-secondary">{product.description}</p>
                    </div>
                    <div className="my-3 border-bottom"></div>
                    <div className="d-flex align-items-center gap-3 flex-wrap">
                        <p className="fw-bold align-self-end">Size:</p>
                        {[30, 56, 42, 48].map((size) => <ButtonSize key={size} value={size} />)}
                    </div>
                    <div className="d-flex gap-3 mt-3">
                        <p className="fw-bold">Quantity:</p>
                        <span>1</span>
                    </div>

                    <div className="d-flex gap-3 justify-content-evenly flex-wrap">
                        <Button value={"Add to Cart"} onClick={() => addToCart(product)} />
                        <Button value={"Buy it now"} />
                        <button className="fav-btn" type="button" aria-label="Add to favorites"><CiHeart /></button>
                    </div>
                    <div className="my-3 border-bottom"></div>
                </Col>
            </Row>
            <Row className="g-5 mt-3">
                {productImages.slice(0, 2).map((productImage) => (
                    <Col xs={6} lg={3} key={productImage}>
                        <div className="border rounded-3 p-3 h-100">
                            <img className="w-100" src={productImage} alt={`${product.title} view`} />
                        </div>
                    </Col>
                ))}
                <Col lg={6}>
                    <div className="d-flex flex-column">
                        <div className="product-meta-row d-flex gap-3">
                            <p className="fw-bold">SKU:</p><span>{product.sku ?? `PRODUCT-${product.id}`}</span>
                        </div>
                        <div className="product-meta-row d-flex gap-3">
                            <p className="fw-bold">Category:</p><span>{product.category}</span>
                        </div>
                        <div className="product-meta-row d-flex align-items-center gap-3">
                            <p className="fw-bold">Share:</p>
                            <div className="d-flex gap-3">
                                <TbBrandGoogle />
                                <CiFacebook />
                                <PiWhatsappLogo />
                            </div>
                        </div>
                    </div>
                </Col>
            </Row>
            <Row className="my-5">
                <Col lg={12}>
                    <div className="d-flex gap-2">
                        <button className="btn btn-review" type="button">Description</button>
                        <button className="btn btn-desc" type="button">Reviews</button>
                    </div>
                    <div className="border rounded-3 p-3 mt-3">
                        <p className="name-product">About this product</p>
                        <p className="text-secondary mb-0">{product.description}</p>
                    </div>
                </Col>
            </Row>
            <p className="name-product">Related products</p>
            <Row className="my-3 g-4">
                {relatedProducts.map((relatedProduct) => (
                    <Col xs={12} sm={6} lg={3} key={relatedProduct.id}>
                        <ProductCard product={relatedProduct} />
                    </Col>
                ))}
            </Row>
        </>
    );
};

export default ProductDetailSection;

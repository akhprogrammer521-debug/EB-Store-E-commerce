import { Col, Row } from "react-bootstrap";
import { RiCloseFill } from "react-icons/ri";

const ProductCartDetails = ({ product, onQuantityChange, onRemove }) => {
    const subtotal = product.price * product.quantity;

    return (
        <Row className="cart-item-row align-items-center g-5">
                <Col xs={12} lg={4} className="cart-product-cell d-flex align-items-center gap-2">
                    <div className="image-cart">
                        <img src={product.thumbnail} alt={product.title} />
                    </div>
                    <div className="details-cart d-flex flex-column">
                        <p className="name-product">{product.title}</p>
                        <p>Category: {product.category || 'General'}</p>
                    </div>
                </Col>
                <Col xs={12} lg={2} className="cart-price-cell">
                    <div>
                        <span className="cart-mobile-label">Price</span>
                        <p className="fw-bold">${product.price.toFixed(2)}</p>
                    </div>
                </Col>
                <Col xs={12} lg={2} className="cart-quantity-cell">
                    <div>
                        <span className="cart-mobile-label">Quantity</span>
                        <input
                            className="cart-quantity-input"
                            type="number"
                            min="1"
                            value={product.quantity}
                            onChange={(event) => onQuantityChange(product.id, event.target.value)}
                            aria-label={`Quantity for ${product.title}`}
                        />
                    </div>
                </Col>
                <Col xs={12} lg={2} className="cart-subtotal-cell">
                    <div className="d-flex justify-content-between">
                        <span className="cart-mobile-label">Subtotal</span>
                        <p className="fw-bold">${subtotal.toFixed(2)}</p>

                    </div>
                </Col>
                <Col xs={12} lg={2} className="cart-remove-cell">
                    <button className="border p-1 text-center rounded-circle" type="button" onClick={() => onRemove(product.id)} aria-label={`Remove ${product.title} from cart`}><RiCloseFill /></button>
                </Col>
            </Row>
    )
}

export default ProductCartDetails

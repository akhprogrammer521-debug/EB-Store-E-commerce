import ProductCartDetails from "./components/ProductCartDetails";
import { Col, Container, Row } from "react-bootstrap";
import PageLayout from "../../Layout";
import Button from "../../components/ui/Button";
import CartTotal from "./components/CartTotal";
import { useCart } from "../../context/useCart";

const CartPage = () => {
    const { cartItems, cartSubtotal, clearCart, removeFromCart, updateQuantity } = useCart();

    return (
        <PageLayout>
            <Container className="my-4" data-aos="fade-up">
                <Row className="g-4">
                    <Col lg={9}>
                        {cartItems.length > 0 ? (
                            <>
                                <div className="cart-table-header d-flex justify-content-evenly p-2 header-table" data-aos="fade-down">
                                    <Col lg={4} className="pl-10">Product</Col>
                                    <Col lg={2}>Price</Col>
                                    <Col lg={2}>Quantity</Col>
                                    <Col lg={2}>Subtotal</Col>
                                    <Col lg={2}></Col>
                                </div>
                                <Row>
                                    <Col xs={12}>
                                        {cartItems.map((item) => (
                                                <div key={item.id} data-aos="fade-up">
                                                <ProductCartDetails
                                                    product={item}
                                                    onQuantityChange={updateQuantity}
                                                    onRemove={removeFromCart}
                                                />
                                                <div className="border-bottom my-3"></div>
                                            </div>
                                        ))}
                                    </Col>

                                    <Col xs={12} lg={8}>
                                        <div className="cart-actions d-flex justify-content-between gap-5">
                                            <Button value={"Continue shopping"} />
                                            <button className="btn-cart update-cart fw-bold text-secondary" type="button">Update cart</button>
                                            <button className="btn-cart del-cart fw-bold" type="button" onClick={clearCart}>Clear cart</button>
                                        </div>
                                    </Col>
                                </Row>
                            </>
                        ) : (
                            <div className="border rounded-3 p-5 text-center">
                                <p className="name-product mb-3">Your cart is empty.</p>
                                <Button value={"Continue shopping"} />
                            </div>
                        )}
                    </Col>
                    <Col lg={3} data-aos="fade-left">
                        <CartTotal
                            subTotal={cartSubtotal.toFixed(2)}
                            totalAmount={cartSubtotal.toFixed(2)}
                        />
                    </Col>
                </Row>

            </Container>
        </PageLayout>
    )
}

export default CartPage

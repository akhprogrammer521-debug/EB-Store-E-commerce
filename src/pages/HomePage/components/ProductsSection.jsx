import { CiShoppingCart } from "react-icons/ci";
import { useCart } from "../../../context/useCart";

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    return (
        <div className="border rounded-3 px-4 py-4">

            <img
                src={product.thumbnail}
                alt={product.title}
                className="w-100"
            />

            <div className="productInfo">

                <p className="fw-bold">
                    {product.title}
                </p>

                <p className="fs-5">
                    {product.stock} items
                </p>

            </div>

            <button type="button" className="product-add-button" onClick={() => addToCart(product)}>
                <span>Add to Cart</span>
                <CiShoppingCart />
            </button>

        </div>
    )
}

export default ProductCard

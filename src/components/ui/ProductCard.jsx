import { useEffect, useRef, useState } from "react";
import { CiStar } from "react-icons/ci";
import { CiShoppingCart } from "react-icons/ci";
import { Link } from "react-router";
import { useCart } from '../../context/useCart';

const ProductCard = ({ product, image, name, price }) => {
  const { addToCart } = useCart();
  const [isAdded, setIsAdded] = useState(false);
  const addedTimer = useRef(null);
  const productImage = product?.thumbnail ?? image;
  const productName = product?.title ?? name;
  const productPrice = product?.price ?? price;
  const productRating = product?.rating ?? 0;

  useEffect(() => () => {
    if (addedTimer.current) {
      window.clearTimeout(addedTimer.current);
    }
  }, []);

  const handleAddToCart = (event) => {
    event.preventDefault();
    event.stopPropagation();
    addToCart(product);
    setIsAdded(true);
    window.clearTimeout(addedTimer.current);
    addedTimer.current = window.setTimeout(() => setIsAdded(false), 1500);
  };

  return (
    <div className="product-card border rounded-3 p-4 h-100 d-flex flex-column" data-aos="fade-up">
      <Link to={product ? `/product_detail?id=${product.id}` : '#'} className="product-card-link">
        <img src={productImage} loading={product ? "lazy" : undefined} className="w-100 align-center product-card-image" alt={productName} />
        <div className="info">
          <p className="nameProduct mb-2">{productName}</p>
          <p className="mb-2">${Number(productPrice).toFixed(2)}</p>
          <div className="d-flex gap-1 align-items-center rates" aria-label={`${productRating} out of 5 stars`}>
            {[1, 2, 3, 4, 5].map((star) => (
              <CiStar key={star} />
            ))}
            {product && <small className="text-secondary ms-1">{Number(productRating).toFixed(1)}</small>}
          </div>
        </div>
      </Link>
      {product && (
        <button type="button" className="product-add-button" onClick={handleAddToCart}>
          <span>{isAdded ? "Added" : "Add to Cart"}</span>
          <CiShoppingCart />
        </button>
      )}
    </div>
  )
}

export default ProductCard

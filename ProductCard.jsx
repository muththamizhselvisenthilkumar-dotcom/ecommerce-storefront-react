import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <div className="card">
      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.title} />
        <h3>{product.title}</h3>
      </Link>
      <p className="price">${product.price.toFixed(2)}</p>
      <p>⭐ {product.rating?.rate} ({product.rating?.count})</p>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
}
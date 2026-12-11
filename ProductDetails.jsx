import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((r) => r.text())
      .then((t) => { if (!t) throw new Error(); setProduct(JSON.parse(t)); })
      .catch(() => setError("Product not found or failed to load."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="msg">Loading...</p>;
  if (error) return <p className="msg error">{error}</p>;

  return (
    <div className="details">
      <img src={product.image} alt={product.title} />
      <div>
        <h2>{product.title}</h2>
        <p className="category">{product.category}</p>
        <p>{product.description}</p>
        <p className="price">${product.price.toFixed(2)}</p>
        <p>⭐ {product.rating.rate} ({product.rating.count} reviews)</p>
        <button onClick={() => addToCart(product)}>Add to Cart</button>{" "}
        <Link to="/">← Back</Link>
      </div>
    </div>
  );
}
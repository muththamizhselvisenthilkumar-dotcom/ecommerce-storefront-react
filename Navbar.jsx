import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function Navbar() {
  const { count } = useCart();
  return (
    <nav className="navbar">
      <Link to="/" className="logo">🛍️ FakeStore</Link>
      <Link to="/cart" className="cart-link">
        Cart <span className="badge">{count}</span>
      </Link>
    </nav>
  );
}
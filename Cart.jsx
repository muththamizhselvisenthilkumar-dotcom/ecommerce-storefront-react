import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function Cart() {
  const { cart, changeQty, removeItem, total } = useCart();

  if (cart.length === 0)
    return (
      <div className="msg">
        <h2>Your cart is empty 🛒</h2>
        <Link to="/">Continue Shopping</Link>
      </div>
    );

  return (
    <div>
      <h2>Shopping Cart</h2>
      {cart.map((item) => (
        <div className="cart-item" key={item.id}>
          <img src={item.image} alt={item.title} />
          <div className="info">
            <h4>{item.title}</h4>
            <p>${item.price.toFixed(2)}</p>
          </div>
          <div className="qty">
            <button onClick={() => changeQty(item.id, -1)}>−</button>
            <span>{item.qty}</span>
            <button onClick={() => changeQty(item.id, 1)}>+</button>
          </div>
          <p className="item-total">${(item.price * item.qty).toFixed(2)}</p>
          <button className="remove" onClick={() => removeItem(item.id)}>Remove</button>
        </div>
      ))}
      <h3 className="grand">Grand Total: ${total.toFixed(2)}</h3>
    </div>
  );
}
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAppContext } from "../context/AppContextHook";
import { saveCartItems } from "../utils/api";
import "../styles/Cart.css";

const Cart: React.FC = () => {
  const { cart, updateCartQuantity, removeFromCart } = useAppContext();
  const [saving, setSaving] = useState<boolean>(false);

  useEffect(() => {
    const saveData = async () => {
      setSaving(true);
      try {
        await saveCartItems(cart);
      } catch (error) {
        console.error("Error saving cart:", error);
      } finally {
        setSaving(false);
      }
    };
    saveData();
  }, [cart]);

  const handleQuantityChange = (id: string, delta: number) => {
    const item = cart.find((item) => item.id === id);
    if (item) {
      updateCartQuantity(id, Math.max(1, item.quantity + delta));
    }
  };

  const handleRemoveItem = (id: string) => {
    removeFromCart(id);
  };

  const calculateSubtotal = () => {
    return cart
      .reduce((total, item) => total + item.price * item.quantity, 0)
      .toFixed(2);
  };

  return (
    <div className="cart">
      <h2>Your Shopping Cart</h2>
      {saving && <p>Saving cart...</p>}
      {cart.length > 0 ? (
        <div className="cart-content">
          <div className="cart-items">
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <img
                  src="https://via.placeholder.com/100"
                  alt={item.name}
                  className="cart-item-image"
                />
                <div className="cart-item-details">
                  <h3>{item.name}</h3>
                  <p className="cart-item-price">${item.price.toFixed(2)}</p>
                  <div className="quantity-control">
                    <button onClick={() => handleQuantityChange(item.id, -1)}>
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => handleQuantityChange(item.id, 1)}>
                      +
                    </button>
                  </div>
                </div>
                <p className="cart-item-total">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
                <button
                  className="remove-item"
                  onClick={() => handleRemoveItem(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <h3>Order Summary</h3>
            <p className="subtotal">Subtotal: ${calculateSubtotal()}</p>
            <p className="shipping">Shipping: $5.00</p>
            <p className="total">
              Total: ${(parseFloat(calculateSubtotal()) + 5.0).toFixed(2)}
            </p>
            <Link to="/checkout" className="checkout-button">
              Proceed to Checkout
            </Link>
          </div>
        </div>
      ) : (
        <div className="empty-cart">
          <p>Your cart is empty.</p>
          <Link to="/products" className="shop-now">
            Shop Now
          </Link>
        </div>
      )}
    </div>
  );
};

export default Cart;

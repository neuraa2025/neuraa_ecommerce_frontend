import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAppContext } from "../context/AppContextHook";
import { saveWishlistItems } from "../utils/api";
import "../styles/Wishlist.css";

const Wishlist: React.FC = () => {
  const { wishlist, removeFromWishlist, addToCart } = useAppContext();
  const [saving, setSaving] = useState<boolean>(false);

  useEffect(() => {
    const saveData = async () => {
      setSaving(true);
      try {
        await saveWishlistItems(wishlist);
      } catch (error) {
        console.error("Error saving wishlist:", error);
      } finally {
        setSaving(false);
      }
    };
    saveData();
  }, [wishlist]);

  const handleRemoveItem = (id: string) => {
    removeFromWishlist(id);
  };

  const handleMoveToCart = (id: string) => {
    const item = wishlist.find((w) => w.id === id);
    if (item) {
      addToCart({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: 1,
      });
      removeFromWishlist(id);
    }
  };

  return (
    <div className="wishlist">
      <h2>Your Wishlist</h2>
      {saving && <p>Saving wishlist...</p>}
      {wishlist.length > 0 ? (
        <div className="wishlist-items">
          {wishlist.map((item) => (
            <div key={item.id} className="wishlist-item">
              <img
                src="https://via.placeholder.com/100"
                alt={item.name}
                className="wishlist-item-image"
              />
              <div className="wishlist-item-details">
                <h3>{item.name}</h3>
                <p className="wishlist-item-price">${item.price.toFixed(2)}</p>
                <Link to={`/product/${item.id}`} className="view-details">
                  View Details
                </Link>
              </div>
              <div className="wishlist-actions">
                <button
                  className="move-to-cart"
                  onClick={() => handleMoveToCart(item.id)}
                >
                  Move to Cart
                </button>
                <button
                  className="remove-item"
                  onClick={() => handleRemoveItem(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-wishlist">
          <p>Your wishlist is empty.</p>
          <Link to="/products" className="shop-now">
            Shop Now
          </Link>
        </div>
      )}
    </div>
  );
};

export default Wishlist;

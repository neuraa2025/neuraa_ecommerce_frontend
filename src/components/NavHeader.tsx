import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaShoppingCart,
  FaHeart,
  FaSearch,
  FaUser,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { useAppContext } from "../context/AppContextHook";
import { useUser } from "../context/UserContext";
import UserAccountModal from "./UserAccountModal";
import "../styles/NavHeader.css";

const NavHeader: React.FC = () => {
  const { cart, wishlist } = useAppContext();
  useUser();
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleUserModal = () => {
    setIsUserModalOpen(!isUserModalOpen);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="nav-header">
      <div className="nav-left">
        <button className="hamburger-menu" onClick={toggleMobileMenu}>
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
        <div className="logo">
          <Link to="/home" title="Home">
            <img src="https://placehold.co/100x40?text=Neuraa" alt="Neuraa" />
          </Link>
        </div>
      </div>
      <nav className={`nav-links ${isMobileMenuOpen ? "open" : ""}`}>
        <Link to="/products?category=men">MEN</Link>
        <Link to="/products?category=women">WOMEN</Link>
        <Link to="/products?category=kids">KIDS</Link>
        <Link to="/products?category=home-living">HOME & LIVING</Link>
        <Link to="/products?category=beauty">BEAUTY</Link>
        <Link to="/products?category=studio">
          STUDIO <sup>NEW</sup>
        </Link>
      </nav>
      <div className="nav-right">
        <div className="search-container">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search for products, brands and more"
            className="search-input"
          />
        </div>
        <div className="nav-actions">
          <button
            onClick={toggleUserModal}
            title="Account"
            className="nav-action-item"
          >
            <FaUser className="nav-icon" />
            <span className="nav-action-text">Profile</span>
          </button>
          <Link to="/wishlist" title="Wishlist" className="nav-action-item">
            <FaHeart className="nav-icon" />
            <span className="nav-action-text">Wishlist</span>
            {wishlist.length > 0 && (
              <span className="badge">{wishlist.length}</span>
            )}
          </Link>
          <Link to="/cart" title="Cart" className="nav-action-item">
            <FaShoppingCart className="nav-icon" />
            <span className="nav-action-text">Bag</span>
            {cart.length > 0 && <span className="badge">{cart.length}</span>}
          </Link>
        </div>
      </div>

      <UserAccountModal
        isOpen={isUserModalOpen}
        onClose={() => setIsUserModalOpen(false)}
      />
    </header>
  );
};

export default NavHeader;

import React from "react";
import { Link } from "react-router-dom";
import "../styles/Home.css";

const Home: React.FC = () => {
  return (
    <div className="home">
      <section className="hero-banner">
        <img
          src="https://placehold.co/980x400?text=Welcome+to+Neuraa"
          alt="Main Banner"
          className="banner-image"
        />
      </section>

      <section className="try-on-banner">
        <div className="try-on-content">
          <h2>Experience the Future of Shopping</h2>
          <h1>VIRTUAL TRY-ON</h1>
          <p>
            See it, try it, love it! Our virtual try-on feature lets you see how
            your favorite outfits look on you, all from the comfort of your
            home.
          </p>
          <Link to="/virtual-try-on" className="try-on-button">
            TRY IT NOW
          </Link>
        </div>
        <div className="try-on-image">
          <img
            src="https://placehold.co/400x400?text=Virtual+Try-On"
            alt="Virtual Try On"
          />
        </div>
      </section>

      <section className="shop-by-category">
        <h2>SHOP BY CATEGORY</h2>
        <div className="category-grid">
          <Link to="/products?category=men" className="category-card">
            <img src="https://placehold.co/163x200?text=Men" alt="Men" />
          </Link>
          <Link to="/products?category=women" className="category-card">
            <img src="https://placehold.co/163x200?text=Women" alt="Women" />
          </Link>
          <Link to="/products?category=kids" className="category-card">
            <img src="https://placehold.co/163x200?text=Kids" alt="Kids" />
          </Link>
          <Link to="/products?category=home-living" className="category-card">
            <img src="https://placehold.co/163x200?text=Home" alt="Home" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;

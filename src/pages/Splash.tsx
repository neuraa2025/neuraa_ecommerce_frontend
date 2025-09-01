import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Splash.css";

interface SplashProps {
  onComplete?: () => void;
}

const Splash: React.FC<SplashProps> = ({ onComplete }) => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/home");
      if (onComplete) {
        onComplete();
      }
    }, 3500);

    return () => clearTimeout(timer);
  }, [navigate, onComplete]);

  return (
    <div className="splash">
      {/* Background Fashion Grid */}
      <div className="fashion-grid">
        <div className="grid-item grid-1">
          <img
            src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&h=600&fit=crop"
            alt="Fashion model"
          />
        </div>
        <div className="grid-item grid-2">
          <img
            src="https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=300&h=500&fit=crop"
            alt="Stylish outfit"
          />
        </div>
        <div className="grid-item grid-3">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=350&h=550&fit=crop"
            alt="Fashion collection"
          />
        </div>
        <div className="grid-item grid-4">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=300&h=450&fit=crop"
            alt="Trendy wear"
          />
        </div>
        <div className="grid-item grid-5">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&h=600&fit=crop"
            alt="Designer dress"
          />
        </div>
        <div className="grid-item grid-6">
          <img
            src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=300&h=500&fit=crop"
            alt="Fashion style"
          />
        </div>
      </div>

      {/* Overlay Content */}
      <div className="splash-overlay">
        <div className="brand-section">
          <div className="myntra-logo">
            <h1 className="brand-name">MYNTRA</h1>
            <p className="brand-tagline">
              FASHION • LIFESTYLE • EVERYTHING TRENDY
            </p>
          </div>
        </div>

        <div className="center-content">
          <div className="fashion-categories">
            <div className="category-tag">WOMEN</div>
            <div className="category-tag">MEN</div>
            <div className="category-tag">KIDS</div>
            <div className="category-tag">HOME & LIVING</div>
            <div className="category-tag">BEAUTY</div>
          </div>

          <div className="loading-section">
            <div className="myntra-loader">
              <div className="loader-bar"></div>
              <div className="loader-bar"></div>
              <div className="loader-bar"></div>
              <div className="loader-bar"></div>
            </div>
            <p className="loading-text">Curating the best fashion for you...</p>
          </div>
        </div>

        <div className="bottom-section">
          <div className="features-grid">
            <div className="feature">
              <span className="feature-icon">🚚</span>
              <span>Free Delivery</span>
            </div>
            <div className="feature">
              <span className="feature-icon">↩️</span>
              <span>Easy Returns</span>
            </div>
            <div className="feature">
              <span className="feature-icon">💳</span>
              <span>Secure Payment</span>
            </div>
            <div className="feature">
              <span className="feature-icon">⭐</span>
              <span>Authentic Brands</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Splash;

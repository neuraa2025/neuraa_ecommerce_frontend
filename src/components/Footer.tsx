import React from "react";
import { Link } from "react-router-dom";
import { FaFacebook, FaTwitter, FaYoutube, FaInstagram } from "react-icons/fa";
import "../styles/Footer.css";

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-column">
          <h4>ONLINE SHOPPING</h4>
          <Link to="/products?category=men">Men</Link>
          <Link to="/products?category=women">Women</Link>
          <Link to="/products?category=kids">Kids</Link>
          <Link to="/products?category=home-living">Home & Living</Link>
          <Link to="/products?category=beauty">Beauty</Link>
          <Link to="/gift-cards">Gift Cards</Link>
          <Link to="/myntra-insider">NEURAAInsider</Link>
        </div>
        <div className="footer-column">
          <h4>USEFUL LINKS</h4>
          <Link to="/contact">Contact Us</Link>
          <Link to="/faq">FAQ</Link>
          <Link to="/terms">T&C</Link>
          <Link to="/shipping">Shipping</Link>
          <Link to="/cancellation">Cancellation</Link>
          <Link to="/returns">Returns</Link>
          <Link to="/sitemap">Sitemap</Link>
        </div>
        <div className="footer-column">
          <h4>EXPERIENCE NEURAA APP ON MOBILE</h4>
          <div className="app-links">
            <a
              href="https://play.google.com/store/apps/details?id=com.myntra.android"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="https://constant.myntassets.com/web/assets/img/80cc455a-92d2-4b5c-a038-7da0d92af33f1539674178924-google_play.png"
                alt="Google Play"
              />
            </a>
            <a
              href="https://apps.apple.com/in/app/myntra-online-shopping-app/id907394059"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="https://constant.myntassets.com/web/assets/img/bc5e11ad-0250-420a-ac71-115a57ca35d51539674178941-apple_store.png"
                alt="Apple Store"
              />
            </a>
          </div>
          <h4 className="keep-in-touch">KEEP IN TOUCH</h4>
          <div className="social-links">
            <a href="https://facebook.com/myntra">
              <FaFacebook />
            </a>
            <a href="https://twitter.com/myntra">
              <FaTwitter />
            </a>
            <a href="https://youtube.com/myntra">
              <FaYoutube />
            </a>
            <a href="https://instagram.com/myntra">
              <FaInstagram />
            </a>
          </div>
        </div>
        <div className="footer-column">
          <div className="guarantee">
            <img
              src="https://constant.myntassets.com/web/assets/img/6c3306ca-1efa-4a27-8769-3b69d16948741574602902452-original.png"
              alt="Original"
            />
            <p>
              <strong>100% ORIGINAL</strong> guarantee for all products at
              myntra.com
            </p>
          </div>
          <div className="guarantee">
            <img
              src="https://constant.myntassets.com/web/assets/img/ef05d6ec-950a-4d01-BBfa-e8339a30dd7z1574602902427-30days.png"
              alt="Return"
            />
            <p>
              <strong>Return within 30days</strong> of receiving your order
            </p>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>
          &copy; {new Date().getFullYear()} www.myntra.com. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

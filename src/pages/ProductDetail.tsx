import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useAppContext } from "../context/AppContextHook";
import { fetchProductById } from "../utils/api";
import "../styles/ProductDetail.css";

const mockReviews = [
  {
    id: 1,
    productId: 1,
    user: "John Doe",
    rating: 5,
    comment: "Great quality and very comfortable!",
  },
  {
    id: 2,
    productId: 1,
    user: "Jane Smith",
    rating: 4,
    comment: "Nice fit, but color faded a bit after wash.",
  },
  {
    id: 3,
    productId: 2,
    user: "Alex Brown",
    rating: 5,
    comment: "Perfect jeans, love the style!",
  },
  {
    id: 4,
    productId: 3,
    user: "Sam Wilson",
    rating: 4,
    comment: "Keeps me warm, good for winter.",
  },
  {
    id: 5,
    productId: 5,
    user: "Emily Davis",
    rating: 5,
    comment: "Beautiful dress, fits perfectly!",
  },
];

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const productId = parseInt(id || "0", 10);
  const [product, setProduct] = useState<{
    id: number;
    productId: string;
    name: string;
    description: string;
    price: number;
    image: string;
    brand: string;
    gender: string;
    clothingType: string;
    stock: number;
    category: string;
    subcategory: string;
  } | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { addToCart, addToWishlist } = useAppContext();

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const fetchedProduct = await fetchProductById(productId);
        setProduct(fetchedProduct);
      } catch {
        setError("Failed to load product details.");
      } finally {
        setLoading(false);
      }
    };
    loadProduct();
  }, [productId]);

  if (loading) {
    return <div className="product-detail">Loading...</div>;
  }

  if (error || !product) {
    return <div className="product-detail">Product not found.</div>;
  }

  const reviews = mockReviews.filter((r) => r.productId === productId);

  return (
    <div className="product-detail">
      <div className="product-overview">
        <img
          src={product.image}
          alt={product.name}
          className="product-detail-image"
        />
        <div className="product-detail-info">
          <h2>{product.name}</h2>
          <p className="product-brand">Brand: {product.brand}</p>
          <p className="product-price">${product.price.toFixed(2)}</p>
          <p className="product-stock">In Stock: {product.stock}</p>
          <p className="product-category">Gender: {product.gender}</p>
          <p className="product-category">Type: {product.clothingType}</p>
          <div className="product-actions">
            <button
              className="add-to-cart"
              onClick={() =>
                addToCart({
                  id: product.id.toString(),
                  name: product.name,
                  price: product.price,
                  quantity: 1,
                })
              }
            >
              Add to Cart
            </button>
            <button
              className="add-to-wishlist"
              onClick={() =>
                addToWishlist({
                  id: product.id.toString(),
                  name: product.name,
                  price: product.price,
                })
              }
            >
              Add to Wishlist
            </button>
            <button className="try-on">Try On</button>
          </div>
        </div>
      </div>
      <div className="product-description">
        <h3>Description</h3>
        <p>{product.description}</p>
      </div>
      <div className="product-reviews">
        <h3>Customer Reviews</h3>
        {reviews.length > 0 ? (
          reviews.map((review) => (
            <div key={review.id} className="review-card">
              <h4>{review.user}</h4>
              <p className="review-rating">Rating: {review.rating}/5</p>
              <p>{review.comment}</p>
            </div>
          ))
        ) : (
          <p>No reviews yet. Be the first to review this product!</p>
        )}
        <button className="write-review">Write a Review</button>
      </div>
    </div>
  );
};

export default ProductDetail;

import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { fetchProducts } from "../utils/api";
import "../styles/Products.css";

interface Brand {
  id: number;
  brandId: string;
  name: string;
  logo: string;
  createdAt: string;
  updatedAt: string;
}

interface Product {
  id: number;
  productId: string;
  name: string;
  description: string;
  price: number;
  image: string;
  brand: Brand;
  gender: string;
  clothingType: string;
  stock: number;
  category: string;
  subcategory: string;
  color?: string;
  discount?: number;
}

interface PriceRange {
  label: string;
  min: number;
  max: number;
}

// Mock data for filters
const brandOptions = ["Roadster", "Puma", "H&M", "Mast & Harbour"];
const priceRangeOptions: PriceRange[] = [
  { label: "Rs. 169 to Rs. 1843", min: 169, max: 1843 },
  { label: "Rs. 1843 to Rs. 3517", min: 1843, max: 3517 },
  { label: "Rs. 3517 to Rs. 5191", min: 3517, max: 5191 },
  { label: "Rs. 5191 to Rs. 6865", min: 5191, max: 6865 },
];
const colorOptions = ["Blue", "White", "Black", "Red", "Green"];
const discountOptions = [
  { label: "10% and above", value: 10 },
  { label: "20% and above", value: 20 },
  { label: "30% and above", value: 30 },
  { label: "40% and above", value: 40 },
];

const Products: React.FC = () => {
  const location = useLocation();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [sortBy, setSortBy] = useState<string>("recommended");

  // Filter states
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedPriceRange, setSelectedPriceRange] =
    useState<PriceRange | null>(null);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedDiscount, setSelectedDiscount] = useState<number | null>(null);
  const [isFilterSidebarOpen, setIsFilterSidebarOpen] =
    useState<boolean>(false);

  const toggleFilterSidebar = () => {
    setIsFilterSidebarOpen(!isFilterSidebarOpen);
  };

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams(location.search);
        const category = queryParams.get("category") || "";
        const fetchedProducts: Product[] = await fetchProducts(category, ""); // Assuming fetchProducts can handle category
        setProducts(fetchedProducts);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, [location.search]);

  const handleFilterChange = (
    filterType: "category" | "brand" | "color" | "price" | "discount",
    value: string | PriceRange | number
  ) => {
    switch (filterType) {
      case "category":
      case "brand":
      case "color": {
        const setter =
          filterType === "category"
            ? setSelectedCategories
            : filterType === "brand"
            ? setSelectedBrands
            : setSelectedColors;
        const currentValues =
          filterType === "category"
            ? selectedCategories
            : filterType === "brand"
            ? selectedBrands
            : selectedColors;

        const newValues = currentValues.includes(value as string)
          ? currentValues.filter((v) => v !== value)
          : [...currentValues, value as string];
        setter(newValues);
        break;
      }
      case "price":
        setSelectedPriceRange(value as PriceRange);
        break;
      case "discount":
        setSelectedDiscount(value as number);
        break;
      default:
        break;
    }
  };

  const filteredProducts = products.filter((product) => {
    if (
      selectedBrands.length > 0 &&
      !selectedBrands.includes(product.brand.name)
    ) {
      return false;
    }
    if (
      selectedCategories.length > 0 &&
      !selectedCategories.includes(product.category)
    ) {
      return false;
    }
    if (
      selectedPriceRange &&
      (product.price < selectedPriceRange.min ||
        product.price > selectedPriceRange.max)
    ) {
      return false;
    }
    if (
      selectedColors.length > 0 &&
      (!product.color || !selectedColors.includes(product.color))
    ) {
      return false;
    }
    if (
      selectedDiscount &&
      (product.discount === undefined || product.discount < selectedDiscount)
    ) {
      return false;
    }
    return true;
  });

  return (
    <div className="products-page">
      <div className="mobile-filter-header">
        <button className="filter-toggle-btn" onClick={toggleFilterSidebar}>
          FILTERS
        </button>
      </div>
      <aside className={`filters-sidebar ${isFilterSidebarOpen ? "open" : ""}`}>
        <div className="filters-header">
          <h3>FILTERS</h3>
          <button className="close-filters-btn" onClick={toggleFilterSidebar}>
            CLOSE
          </button>
        </div>
        <div className="filter-group">
          <h4>CATEGORIES</h4>
          {["Tshirts", "Shirts", "Jeans", "Trousers"].map((cat) => (
            <label key={cat}>
              <input
                type="checkbox"
                onChange={() => handleFilterChange("category", cat)}
              />
              {cat}
            </label>
          ))}
        </div>
        <div className="filter-group">
          <h4>BRAND</h4>
          {brandOptions.map((brand) => (
            <label key={brand}>
              <input
                type="checkbox"
                onChange={() => handleFilterChange("brand", brand)}
              />
              {brand}
            </label>
          ))}
        </div>
        <div className="filter-group">
          <h4>PRICE</h4>
          {priceRangeOptions.map((range) => (
            <label key={range.label}>
              <input
                type="radio"
                name="price"
                onChange={() => handleFilterChange("price", range)}
              />
              {range.label}
            </label>
          ))}
        </div>
        <div className="filter-group">
          <h4>COLOR</h4>
          {colorOptions.map((color) => (
            <label key={color}>
              <input
                type="checkbox"
                onChange={() => handleFilterChange("color", color)}
              />
              {color}
            </label>
          ))}
        </div>
        <div className="filter-group">
          <h4>DISCOUNT RANGE</h4>
          {discountOptions.map((discount) => (
            <label key={discount.label}>
              <input
                type="radio"
                name="discount"
                onChange={() => handleFilterChange("discount", discount.value)}
              />
              {discount.label}
            </label>
          ))}
        </div>
      </aside>
      <main className="products-content">
        <div className="products-header">
          <div className="breadcrumbs">Home / Clothing / Men T-Shirts</div>
          <div className="product-count">
            <strong>Men T-Shirts</strong> - {filteredProducts.length} items
          </div>
          <div className="sort-options">
            <span>Sort by: </span>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="recommended">Recommended</option>
              <option value="popular">Popularity</option>
              <option value="rating">Better Discount</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
        </div>
        <div className="product-grid">
          {loading ? (
            <p>Loading products...</p>
          ) : filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div key={product.id} className="product-card">
                <Link to={`/product/${product.id}`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                  />
                  <div className="product-info">
                    <h4 className="product-brand">{product.brand.name}</h4>
                    <p className="product-name">{product.name}</p>
                    <div className="product-price">
                      <strong>Rs. {product.price}</strong>
                      {/* Add original price and discount if available */}
                    </div>
                  </div>
                </Link>
                <button className="wishlist-btn">WISHLIST</button>
              </div>
            ))
          ) : (
            <p>No products found.</p>
          )}
        </div>
        <div className="pagination">
          <span>Page 1 of {Math.ceil(filteredProducts.length / 50)}</span>
          {/* Add pagination buttons */}
        </div>
      </main>
    </div>
  );
};

export default Products;

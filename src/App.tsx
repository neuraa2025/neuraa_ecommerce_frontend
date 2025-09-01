// import React from "react";
import { useEffect } from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
  useNavigate,
} from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import { UserProvider } from "./context/UserContext";
import DefaultLayout from "./layout/DefaultLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Splash from "./pages/Splash";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Checkout from "./pages/Checkout";
import VirtualTryOn from "./pages/VirtualTryOn";
import "./App.css";

function RedirectOnRefresh() {
  const navigate = useNavigate();

  useEffect(() => {
    // This will run on component mount, which happens on every refresh
    navigate("/splash", { replace: true });
  }, [navigate]);

  return null;
}

function App() {
  return (
    <UserProvider>
      <AppProvider>
        <Router>
          <Routes>
            <Route path="/splash" element={<Splash />} />
            <Route path="/" element={<Navigate to="/splash" replace />} />
            <Route
              path="/home"
              element={
                <DefaultLayout>
                  <Home />
                </DefaultLayout>
              }
            />
            <Route
              path="/products"
              element={
                <DefaultLayout>
                  <Products />
                </DefaultLayout>
              }
            />
            <Route
              path="/product/:id"
              element={
                <DefaultLayout>
                  <ProductDetail />
                </DefaultLayout>
              }
            />
            <Route
              path="/cart"
              element={
                <DefaultLayout>
                  <Cart />
                </DefaultLayout>
              }
            />
            <Route
              path="/wishlist"
              element={
                <DefaultLayout>
                  <Wishlist />
                </DefaultLayout>
              }
            />
            <Route
              path="/checkout"
              element={
                <DefaultLayout>
                  <Checkout />
                </DefaultLayout>
              }
            />
            <Route
              path="/virtual-try-on"
              element={
                <DefaultLayout>
                  <VirtualTryOn />
                </DefaultLayout>
              }
            />
            <Route
              path="/about"
              element={
                <DefaultLayout>
                  <About />
                </DefaultLayout>
              }
            />
            <Route
              path="/contact"
              element={
                <DefaultLayout>
                  <Contact />
                </DefaultLayout>
              }
            />
            <Route path="*" element={<RedirectOnRefresh />} />
          </Routes>
        </Router>
      </AppProvider>
    </UserProvider>
  );
}

export default App;

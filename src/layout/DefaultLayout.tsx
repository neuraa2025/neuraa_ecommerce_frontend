import React from "react";
import NavHeader from "../components/NavHeader";
import Footer from "../components/Footer";
import "../styles/DefaultLayout.css";
import type { ReactNode } from "react";

interface DefaultLayoutProps {
  children: ReactNode;
}

const DefaultLayout: React.FC<DefaultLayoutProps> = ({ children }) => {
  return (
    <div className="default-layout">
      <NavHeader />
      <main className="main-content">{children}</main>
      <Footer />
    </div>
  );
};

export default DefaultLayout;

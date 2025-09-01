// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import { FaHome, FaBox, FaShoppingCart, FaHeart, FaUser } from "react-icons/fa";
// import { useUser } from "../context/UserContext";
// import UserAccountModal from "./UserAccountModal";
// import "../styles/Sidebar.css";

// interface SidebarProps {
//   isOpen: boolean;
// }

// const Sidebar: React.FC<SidebarProps> = ({ isOpen }) => {
//   const { isAuthenticated } = useUser();
//   const [isUserModalOpen, setIsUserModalOpen] = useState(false);

//   const toggleUserModal = () => {
//     setIsUserModalOpen(!isUserModalOpen);
//   };

//   return (
//     <aside className={`sidebar ${isOpen ? "open" : "closed"}`}>
//       <nav className="sidebar-nav">
//         <Link to="/home">
//           <FaHome className="sidebar-icon" /> Home
//         </Link>
//         <Link to="/products">
//           <FaBox className="sidebar-icon" /> Products
//         </Link>
//         <Link to="/cart">
//           <FaShoppingCart className="sidebar-icon" /> Cart
//         </Link>
//         <Link to="/wishlist">
//           <FaHeart className="sidebar-icon" /> Wishlist
//         </Link>
//         <button
//           onClick={toggleUserModal}
//           className={`sidebar-button user-account-btn ${isAuthenticated ? "authenticated" : ""}`}
//         >
//           <FaUser className="sidebar-icon" /> Account
//         </button>
//       </nav>

//       <UserAccountModal
//         isOpen={isUserModalOpen}
//         onClose={() => setIsUserModalOpen(false)}
//       />
//     </aside>
//   );
// };

// export default Sidebar;

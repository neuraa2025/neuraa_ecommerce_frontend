import React, { useState } from "react";
import { FaUser, FaSignInAlt, FaSignOutAlt, FaTimes } from "react-icons/fa";
import { useUser } from "../context/UserContext";
import UserProfileForm from "./UserProfileForm";
import "../styles/UserAccountModal.css";

interface UserAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const UserAccountModal: React.FC<UserAccountModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { user, isAuthenticated, login, logout } = useUser();
  const [showProfileForm, setShowProfileForm] = useState(false);

  if (!isOpen) return null;

  const handleLogin = () => {
    // Mock login
    login({
      id: "1",
      userId: "1",
      name: "John Doe",
      email: "john.doe@example.com",
      role: "user",
    });
  };

  const handleLogout = () => {
    logout();
    onClose();
  };

  const handleProfileClick = () => {
    setShowProfileForm(true);
  };

  const handleProfileFormClose = () => {
    setShowProfileForm(false);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="user-account-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Account</h3>
          <button className="close-button" onClick={onClose}>
            <FaTimes />
          </button>
        </div>

        <div className="modal-content">
          {!isAuthenticated ? (
            // Not logged in state
            <div className="auth-section">
              <div className="auth-message">
                <FaUser className="auth-icon" />
                <p>Please log in to access your account</p>
              </div>
              <button className="login-button" onClick={handleLogin}>
                <FaSignInAlt className="button-icon" />
                Login
              </button>
            </div>
          ) : (
            // Logged in state
            <div className="user-section">
              <div className="user-info">
                <div className="user-avatar">
                  <FaUser />
                </div>
                <div className="user-details">
                  <h4>{user?.name || "User"}</h4>
                  <p>{user?.email}</p>
                  <span className="user-role">{user?.role}</span>
                </div>
              </div>

              <div className="user-actions">
                <button className="profile-button" onClick={handleProfileClick}>
                  <FaUser className="button-icon" />
                  Profile
                </button>
                <button className="logout-button" onClick={handleLogout}>
                  <FaSignOutAlt className="button-icon" />
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>

        {showProfileForm && (
          <UserProfileForm
            isOpen={showProfileForm}
            onClose={handleProfileFormClose}
          />
        )}
      </div>
    </div>
  );
};

export default UserAccountModal;

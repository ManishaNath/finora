import React, { useState } from "react";
import "./LoginPopup.css";
import "../Popup/Popup.css";
import RegisterPopup from "../RegisterPopup/RegisterPopup";
import WalletConnector from "../WalletConnector/WalletConnector";

export default function LoginPopup({ onClose, onSuccess }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showRegister, setShowRegister] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = async () => {
    try {
      const response = await fetch("http://localhost:8000/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();
      if (response.ok && data.data && data.data.message) {
        onSuccess(data.data.message);
        setIsLoggedIn(true);
        setError("");
      } else {
        setError(data.data?.message || "Login failed");
      }
    } catch (err) {
      setError("Server error: " + err.message);
    }
  };

  if (showRegister) {
    return <RegisterPopup onClose={() => setShowRegister(false)} />;
  }

  return (
    <div className="popup-overlay">
      <div className="popup">
        <button className="close-button" onClick={onClose}>
          ×
        </button>
        {isLoggedIn ? (
          <div className="login-success">
            <h2>Welcome back!</h2>
            <p className="success-message">
              Your account is ready. Connect your wallet to continue.
            </p>
            <WalletConnector />
            <button className="btn" onClick={onClose}>
              Continue
            </button>
          </div>
        ) : (
          <>
            <h2>Login</h2>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {error && <p className="error">{error}</p>}
            <button className="btn" onClick={handleLogin}>
              Login
            </button>
            <button className="btn" onClick={() => setShowRegister(true)}>
              Register
            </button>
          </>
        )}
      </div>
    </div>
  );
}

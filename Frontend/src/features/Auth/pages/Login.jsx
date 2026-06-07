import React, { useState } from "react";
import "../style/form.scss";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../Hooks/useAuth";

const Login = () => {
  const { user, ProtectedlLoading, handleLogin } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    await handleLogin(username, password);
    navigate("/feed");
  };

  if (user) {
    navigate("/feed");
  }

  return (
    <main className="auth-page">
      {/* Left Side: Visual / Split Screen */}
      <div className="auth-visual">
        <div className="phones-container">
          <div className="screenshot">
            <img 
              src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=500&q=80" 
              alt="Instagram App Screenshot" 
            />
          </div>
        </div>
      </div>

      {/* Right Side: Form */}
      <div className="auth-content">
        <div className="form-container">
          <div className="box">
            <h1>Instagram</h1>

            <form onSubmit={handleSubmit}>
              <input
                onInput={(e) => setUsername(e.target.value)}
                type="text"
                placeholder="Phone number, username, or email"
              />

              <input
                onInput={(e) => setPassword(e.target.value)}
                type="password"
                placeholder="Password"
              />

              <button 
                className="button primary-button"
                disabled={!username || password.length < 6}
              >
                Log In
              </button>
            </form>

            <div className="divider">
              <span>OR</span>
            </div>

            <p style={{ color: "#00376b", fontSize: "14px", fontWeight: "600", cursor: "pointer", textAlign: "center" }}>
              Log in with Facebook
            </p>
            <p style={{ color: "#00376b", fontSize: "12px", marginTop: "15px", cursor: "pointer", textAlign: "center" }}>
              Forgot password?
            </p>
          </div>

          <div className="redirect-box">
            <p>
              Don't have an account? <Link to={"/register"}>Sign up</Link>
            </p>
          </div>

          <div className="get-app">
            <p>Get the app.</p>
            <div className="app-links">
              <img src="https://static.cdninstagram.com/rsrc.php/v3/yt/r/Yfc020c87j0.png" alt="Get it on Google Play" />
              <img src="https://static.cdninstagram.com/rsrc.php/v3/yz/r/c5Rp7Ym-Klz.png" alt="Get it from Microsoft" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Login;

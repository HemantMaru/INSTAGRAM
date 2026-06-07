import React, { useState } from "react";
import "../style/form.scss";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../Hooks/useAuth";

const Register = () => {
  const navigate = useNavigate();
  const { user, ProtectedLoading, handleRegister } = useAuth();
  
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await handleRegister(username, email, password);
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
              src="https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=500&q=80" 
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
            <h2>Sign up to see photos and videos from your friends.</h2>

            <button className="button primary-button" style={{ marginBottom: "15px" }}>
              Log in with Facebook
            </button>

            <div className="divider">
              <span>OR</span>
            </div>

            <form onSubmit={handleSubmit}>
              <input
                onInput={(e) => setEmail(e.target.value)}
                type="email"
                id="email"
                name="email"
                placeholder="Mobile Number or Email"
              />
              <input
                onInput={(e) => setUsername(e.target.value)}
                type="text"
                id="name"
                name="username"
                placeholder="Username"
              />
              <input
                onInput={(e) => setPassword(e.target.value)}
                type="password"
                id="password"
                name="password"
                placeholder="Password"
              />

              <p style={{ color: "#a8a8a8", fontSize: "12px", textAlign: "center", margin: "10px 0" }}>
                People who use our service may have uploaded your contact information to Instagram.
              </p>
              
              <p style={{ color: "#a8a8a8", fontSize: "12px", textAlign: "center", margin: "10px 0" }}>
                By signing up, you agree to our Terms, Privacy Policy and Cookies Policy.
              </p>

              <button 
                className="button primary-button"
                disabled={!email || !username || password.length < 6}
              >
                Sign up
              </button>
            </form>
          </div>

          <div className="redirect-box">
            <p>
              Have an account? <Link to={"/login"}>Log in</Link>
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

export default Register;

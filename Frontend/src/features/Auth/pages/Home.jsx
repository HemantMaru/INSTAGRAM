import React from "react";
import { motion } from "framer-motion";
import "../style/Home.scss";
import { Navigate, useNavigate } from "react-router";

const Home = () => {
  const navigate = useNavigate();
  // Animation Variants
  const containerVars = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  };

  const itemVars = {
    hidden: { opacity: 0, x: -50, filter: "blur(10px)" },
    visible: {
      opacity: 1,
      x: 0,
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <div className="home-root">
      {/* 1. Background Video Layer */}
      <div className="video-bg">
        <video autoPlay muted loop playsInline className="video-asset">
          <source src="/public/insta.mp4" type="video/mp4" />
        </video>
        <div className="video-overlay"></div>
      </div>

      {/* 2. Navigation Bar (Top) */}
      <motion.nav
        className="navbar"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="logo">
          DevGram<span>.</span>
        </div>
        <div className="nav-right">
          <button
            className="login-btn"
            onClick={function () {
              navigate("/login");
            }}
          >
            Log In
          </button>
          <button
            className="signup-btn"
            onClick={function () {
              navigate("/register");
            }}
          >
            Sign Up
          </button>
        </div>
      </motion.nav>

      {/* 3. Hero Content (Center-Left) */}
      <main className="hero">
        <motion.div
          className="hero-inner"
          variants={containerVars}
          initial="hidden"
          animate="visible"
        >
          <motion.h4 variants={itemVars} className="eyebrow">
            The Future of Expression
          </motion.h4>
          <motion.h1 variants={itemVars}>
            Share Your <span className="grad-text">Moments</span> <br />
            With The <span className="grad-text">World</span>
          </motion.h1>
          <motion.p variants={itemVars}>
            Experience the most fluid social interface. Connect with creators,
            explore trends, and capture what matters in high definition.
          </motion.p>
          <motion.div variants={itemVars} className="cta-group">
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="btn-primary"
              onClick={function () {
                navigate("/feed");
              }}
            >
              Get Started
            </motion.button>
            <motion.button
              whileHover={{ backgroundColor: "rgba(255,255,255,0.15)" }}
              className="btn-secondary"
              onClick={function () {
                navigate("/reels");
              }}
            >
              Explore
            </motion.button>
          </motion.div>
        </motion.div>
      </main>

      {/* 4. Footer (Bottom) */}
      <motion.footer
        className="footer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <div className="footer-line"></div>
        <div className="footer-content">
          <div className="f-left">© 2026 DevGram. Pro UI Concept</div>
          <div className="f-right">
            <span>Privacy</span>
            <span>Terms</span>
            <span>About</span>
          </div>
        </div>
      </motion.footer>
    </div>
  );
};

export default Home;

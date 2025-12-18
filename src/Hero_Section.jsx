import React, { useState, useEffect } from 'react';
import { motion } from "framer-motion";
import { IoLogoApple } from "react-icons/io";
import { IoLogoGooglePlaystore } from "react-icons/io5";
import appScreen from "./assets/gem.png";

const AnimatedCounter = ({ target, suffix = '', duration = 3000, isDecimal = false }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime = null;

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);

      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentCount = easeOutQuart * target;

      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    requestAnimationFrame(animate);
  }, [target, duration]);

  return isDecimal ? <>{count.toFixed(1)}</> : <>{Math.floor(count)}{suffix}</>;
};

const Hero_Section = () => {
  return (
    <div className="hero-container">
      <div className="hero-content">
        <div className="availability-badge">
          <span className="badge-dot"></span>
          Now Available on All Platforms
        </div>

        <h1 className="hero-title">
          <span className="white-text">Connect </span>
          <span className="gradient-text">Instantly </span>
          <span className="white-text">Anywhere</span>
        </h1>

        <p className="hero-description">
          Experience the future of communication with lightning-fast messaging,
          crystal-clear calls, and seamless collaboration.
        </p>

        <div className="cta-buttons">
          <a href="#" className="btn btn-primary">
            <IoLogoApple className="app_store_icon" />
            App Store
          </a>
          <a href="#" className="btn btn-secondary">
            <IoLogoGooglePlaystore className="playstore_icon" />
            Google Play
          </a>
        </div>

        <div className="stats">
          <div className="stat-item">
            <div className="stat-number">
              <AnimatedCounter target={10} suffix="M+" />
            </div>
            <div className="stat-label">Downloads</div>
          </div>

          <div className="stat-item">
            <div className="stat-number">
              <AnimatedCounter target={4.9} isDecimal />
            </div>
            <div className="stat-label">App Rating</div>
          </div>

          <div className="stat-item">
            <div className="stat-number">
              <AnimatedCounter target={150} suffix="+" />
            </div>
            <div className="stat-label">Countries</div>
          </div>
        </div>
      </div>

      {/* ✅ Animated Phone */}
      <div className="hero-visual">
        <div className="phone-glow"></div>

        <motion.div
          className="phone-mockup"
          animate={{
            y: [0, -12, 0],
            x: [0, 8, 0],
            rotate: [0, 2, -2, 0],
          }}
          transition={{
            duration: 4,
            ease: "easeInOut",
            repeat: Infinity,
          }}
        >
          <div className="phone-notch"></div>
          <div className="phone-screen">
            <img src={appScreen} alt="App Screen" />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero_Section;
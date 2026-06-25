import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import './HeroSection.css';

const HeroSection = ({ user }) => {
  const navigate = useNavigate();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return "Good Morning";
    if (hour >= 12 && hour < 17) return "Good Afternoon";
    if (hour >= 17 && hour < 22) return "Good Evening";
    return "Good Night";
  };

  return (
    <section className="hero">
      <div className="hero__content">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="hero__title">
            {getGreeting()}, <span className="red-animated-name">{user.name.split(" ")[0]}</span>! 👋
          </h1>
        </motion.div>

        <motion.p
          className="hero__subtitle"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Welcome to RentSphere
        </motion.p>
        
        <motion.p
          className="hero__description"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Your marketplace for renting anything, anytime. Thousands of items available with instant booking.
        </motion.p>

        <motion.div
          className="hero__cta"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <button 
            className="hero__btn hero__btn--primary"
            onClick={() => navigate('/rentals')}
          >
            Browse Rentals
          </button>
          <button 
            className="hero__btn hero__btn--secondary"
            onClick={() => navigate('/create-listing')}
          >
            List Your Item
          </button>
        </motion.div>

        <motion.div
          className="hero__stats"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="hero__stat" style={{ '--stat-color': 'var(--color-blue)' }}>
            <span className="hero__stat-number">2.5k+</span>
            <span className="hero__stat-label">Items Listed</span>
          </div>
          <div className="hero__stat" style={{ '--stat-color': 'var(--color-green)' }}>
            <span className="hero__stat-number">100%</span>
            <span className="hero__stat-label">Verified Users</span>
          </div>
          <div className="hero__stat" style={{ '--stat-color': 'var(--color-orange)' }}>
            <span className="hero__stat-number">⚡</span>
            <span className="hero__stat-label">Instant Book</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;

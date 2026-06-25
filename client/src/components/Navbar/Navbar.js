import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = ({ user }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  if (!user) {
    return null;
  }

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleLogout = () => {
    window.location.href = "/logout";
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__container">
        <Link to="/dashboard" className="navbar__logo" onClick={closeMenu}>
          <span className="navbar__logo-icon">🌐</span>
          <span className="navbar__logo-text">RENTSPHERE</span>
        </Link>

        <div className="navbar__menu">
          <Link to="/dashboard" className="navbar__link" onClick={closeMenu}>Dashboard</Link>
          <Link to="/rentals" className="navbar__link" onClick={closeMenu} style={{ '--link-color': 'var(--color-blue)' }}>Browse Rentals</Link>
          <Link to="/my-listings" className="navbar__link" onClick={closeMenu} style={{ '--link-color': 'var(--color-green)' }}>My Listings</Link>
          <Link to="/create-listing" className="navbar__link" onClick={closeMenu} style={{ '--link-color': 'var(--color-purple)' }}>List Item</Link>
          <Link to="/my-rental-requests" className="navbar__link" onClick={closeMenu} style={{ '--link-color': 'var(--color-yellow)' }}>Requests</Link>
          <Link to="/messaging" className="navbar__link" onClick={closeMenu} style={{ '--link-color': 'var(--color-pink)' }}>Messages</Link>
          
          <button className="resume-nav-btn" onClick={handleLogout}>
            <span>LOGOUT</span>
          </button>
        </div>

        <div className="navbar__mobile-actions">
          <button className="navbar__hamburger" onClick={toggleMenu} aria-label="Toggle menu">
            {isMenuOpen ? '✖' : '☰'}
          </button>
        </div>

        {isMenuOpen && (
          <div className="navbar__mobile-menu">
            <Link to="/dashboard" className="navbar__mobile-link" onClick={closeMenu}>Dashboard</Link>
            <Link to="/rentals" className="navbar__mobile-link" onClick={closeMenu} style={{ '--link-color': 'var(--color-blue)' }}>Browse Rentals</Link>
            <Link to="/my-listings" className="navbar__mobile-link" onClick={closeMenu} style={{ '--link-color': 'var(--color-green)' }}>My Listings</Link>
            <Link to="/create-listing" className="navbar__mobile-link" onClick={closeMenu} style={{ '--link-color': 'var(--color-purple)' }}>List Item</Link>
            <Link to="/my-rental-requests" className="navbar__mobile-link" onClick={closeMenu} style={{ '--link-color': 'var(--color-yellow)' }}>Requests</Link>
            <Link to="/messaging" className="navbar__mobile-link" onClick={closeMenu} style={{ '--link-color': 'var(--color-pink)' }}>Messages</Link>
            <button className="resume-nav-btn resume-nav-btn--mobile" onClick={handleLogout} style={{ marginTop: '20px' }}>
              <span>LOGOUT</span>
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
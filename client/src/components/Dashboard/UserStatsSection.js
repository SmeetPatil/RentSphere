import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './UserStatsSection.css';

const UserStatsSection = ({ user }) => {
  const [stats, setStats] = useState({
    activeListings: 0,
    unreadMessages: 0,
    totalViews: 0,
    activeRentals: 0
  });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUserStats();
  }, []);

  const fetchUserStats = async () => {
    try {
      const response = await axios.get('/api/user-stats');
      if (response.data.success) {
        setStats(response.data.stats);
      }
    } catch (error) {
      console.error('Error fetching user stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      icon: '📋',
      value: stats.activeListings,
      label: 'Active Listings',
      link: '/my-listings',
      color: 'var(--color-blue)',
      bgColor: 'var(--bg-card)'
    },
    {
      icon: '👁️',
      value: stats.totalViews,
      label: 'Total Views',
      link: null,
      color: 'var(--color-green)',
      bgColor: 'var(--bg-card)'
    },
    {
      icon: '💬',
      value: stats.unreadMessages,
      label: 'Unread Messages',
      link: '/messages',
      color: 'var(--color-orange)',
      bgColor: 'var(--bg-card)'
    },
    {
      icon: '🔄',
      value: stats.activeRentals,
      label: 'Active Requests',
      link: '/my-rental-requests',
      color: 'var(--color-pink)',
      bgColor: 'var(--bg-card)'
    }
  ];

  const hasActivity = stats.activeListings > 0 || stats.unreadMessages > 0 || stats.activeRentals > 0;

  return (
    <section className="user-stats">
      <div className="user-stats__header">
        <h2 className="user-stats__title">Your Dashboard</h2>
        <p className="user-stats__subtitle">Track your activity and manage your rentals</p>
      </div>

      {loading ? (
        <div className="stats-loading">
          <p>Loading stats...</p>
        </div>
      ) : (
        <>
          <div className="stats-grid">
            {statCards.map((stat, index) => (
              <div
                key={index}
                className={`stat-card ${stat.link ? 'stat-card--link' : ''}`}
                onClick={() => stat.link && navigate(stat.link)}
                style={{
                  '--stat-color': stat.color,
                  '--stat-bg': stat.bgColor,
                  boxShadow: `8px 8px 0 ${stat.color}`
                }}
              >
                <div className="stat-card__accent"></div>
                <div className="stat-card__icon">{stat.icon}</div>
                
                <div className="stat-card__content">
                  <div className="stat-card__value">{stat.value}</div>
                  <div className="stat-card__label">{stat.label}</div>
                </div>
                
                {stat.link && (
                  <div className="stat-card__arrow">→</div>
                )}
              </div>
            ))}
          </div>

          {!hasActivity && (
            <div className="no-activity-card">
              <span className="no-activity-icon">🚀</span>
              <h3>Get Started with RentSphere</h3>
              <p>You haven't created any listings yet. Start earning by renting out your items!</p>
              <div className="quick-actions">
                <button 
                  className="action-btn action-btn--primary"
                  onClick={() => navigate('/create-listing')}
                >
                  Create Your First Listing
                </button>
                <button 
                  className="action-btn action-btn--secondary"
                  onClick={() => navigate('/rentals')}
                >
                  Browse Rentals
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default UserStatsSection;

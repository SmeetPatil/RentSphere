import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Rentals.css';

const MyListings = () => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMyListings();
  }, []);

  const fetchMyListings = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/my-listings');
      
      if (response.data.success) {
        setListings(response.data.listings);
      } else {
        setError('Failed to load your listings');
      }
    } catch (err) {
      console.error('Error fetching listings:', err);
      setError('Failed to load your listings');
    } finally {
      setLoading(false);
    }
  };

  const toggleAvailability = async (listingId, currentStatus) => {
    try {
      const response = await axios.patch(`/api/listings/${listingId}/availability`, {
        isAvailable: !currentStatus
      });

      if (response.data.success) {
        // Update the listing in state
        setListings(prev => prev.map(listing => 
          listing.id === listingId 
            ? { ...listing, is_available: !currentStatus }
            : listing
        ));
      }
    } catch (err) {
      console.error('Error updating availability:', err);
      alert('Failed to update listing availability');
    }
  };

  const deleteListing = async (listingId, listingTitle) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${listingTitle}"?\n\nThis will permanently delete the listing and all its images from Google Drive. This action cannot be undone.`
    );

    if (!confirmDelete) return;

    try {
      setLoading(true);
      const response = await axios.delete(`/api/listings/${listingId}`);

      if (response.data.success) {
        // Remove the listing from state
        setListings(prev => prev.filter(listing => listing.id !== listingId));
        alert('Listing and images deleted successfully!');
      }
    } catch (err) {
      console.error('Error deleting listing:', err);
      alert('Failed to delete listing. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    return `₹${parseFloat(price).toFixed(0)}`;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="rentals-page">
        <div className="rentals-container">
          <div className="loading">
            <div className="loading-spinner"></div>
            <p>Loading your listings...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rentals-page">
      <div className="rentals-container">
        {/* Header */}
        <div className="rentals-header">
          <div className="header-left">
            <h1 className="rentals-title">My Listings</h1>
          </div>
          <Link to="/create-listing" className="btn-brutal new-message-btn" style={{ 
            background: 'var(--color-yellow)',
            color: '#000',
            textDecoration: 'none'
          }}>
            + New Listing
          </Link>
        </div>

        {/* Content */}
        <div className="listings-section">
          {error && (
            <div className="error">
              {error}
            </div>
          )}

          {listings.length === 0 ? (
            <div className="no-listings" style={{
              background: 'var(--bg-card)',
              border: 'var(--border-width) solid var(--border-color)',
              boxShadow: 'var(--shadow-card)',
              padding: '40px',
              textAlign: 'center',
              fontFamily: 'var(--font-mono)'
            }}>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', marginBottom: '16px' }}>No listings yet</h3>
              <p style={{ marginBottom: '24px' }}>You haven't created any rental listings yet.</p>
              <Link to="/create-listing" className="btn-brutal" style={{ 
                background: 'var(--color-blue)', 
                color: '#000',
                textDecoration: 'none',
                display: 'inline-block'
              }}>
                Create Your First Listing
              </Link>
            </div>
          ) : (
            <>
              <div className="listings-stats" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                gap: '16px',
                marginBottom: '32px'
              }}>
                <div className="stat-card" style={{
                  background: 'var(--bg-card)',
                  border: 'var(--border-width) solid var(--border-color)',
                  boxShadow: '4px 4px 0 var(--color-blue)',
                  padding: '16px',
                  textAlign: 'center'
                }}>
                  <div className="stat-number" style={{
                    fontSize: '2rem',
                    fontWeight: 700,
                    fontFamily: 'var(--font-heading)'
                  }}>{listings.length}</div>
                  <div className="stat-label" style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.9rem',
                    textTransform: 'uppercase'
                  }}>Total Listings</div>
                </div>
                <div className="stat-card" style={{
                  background: 'var(--bg-card)',
                  border: 'var(--border-width) solid var(--border-color)',
                  boxShadow: '4px 4px 0 var(--color-green)',
                  padding: '16px',
                  textAlign: 'center'
                }}>
                  <div className="stat-number" style={{
                    fontSize: '2rem',
                    fontWeight: 700,
                    fontFamily: 'var(--font-heading)'
                  }}>
                    {listings.filter(l => l.is_available).length}
                  </div>
                  <div className="stat-label" style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.9rem',
                    textTransform: 'uppercase'
                  }}>Active</div>
                </div>
                <div className="stat-card" style={{
                  background: 'var(--bg-card)',
                  border: 'var(--border-width) solid var(--border-color)',
                  boxShadow: '4px 4px 0 var(--color-pink)',
                  padding: '16px',
                  textAlign: 'center'
                }}>
                  <div className="stat-number" style={{
                    fontSize: '2rem',
                    fontWeight: 700,
                    fontFamily: 'var(--font-heading)'
                  }}>
                    {listings.filter(l => !l.is_available).length}
                  </div>
                  <div className="stat-label" style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.9rem',
                    textTransform: 'uppercase'
                  }}>Inactive</div>
                </div>
              </div>

              <div className="my-listings-grid" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '24px'
              }}>
                {listings.map(listing => (
                  <div key={listing.id} className="listing-card my-listing-card">
                    <div className="listing-image-container" style={{ position: 'relative' }}>
                      {listing.images && listing.images.length > 0 ? (
                        <img 
                          src={listing.images[0]}
                          alt={listing.title}
                          className="listing-image"
                        />
                      ) : (
                        <div className="no-image-placeholder" style={{
                          width: '100%',
                          height: '200px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background: 'var(--bg-card-hover)',
                          color: 'var(--text-secondary)',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '14px',
                          borderBottom: 'var(--border-width) solid var(--border-color)'
                        }}>
                          No image
                        </div>
                      )}
                      <div className={`availability-badge ${listing.is_available ? 'active' : 'inactive'}`} style={{
                        position: 'absolute',
                        top: '12px',
                        right: '12px',
                        background: listing.is_available ? 'var(--color-green)' : 'var(--color-pink)',
                        color: '#000',
                        padding: '4px 8px',
                        fontFamily: 'var(--font-mono)',
                        fontWeight: 700,
                        fontSize: '0.8rem',
                        border: '4px solid #000',
                        boxShadow: '2px 2px 0 var(--border-color)'
                      }}>
                        {listing.is_available ? 'ACTIVE' : 'INACTIVE'}
                      </div>
                      {listing.images && listing.images.length > 1 && (
                        <div style={{
                          position: 'absolute',
                          bottom: '12px',
                          left: '12px',
                          background: 'var(--bg-card)',
                          color: 'var(--text-primary)',
                          padding: '4px 8px',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.8rem',
                          fontWeight: 700,
                          border: '4px solid #000',
                          boxShadow: '2px 2px 0 var(--border-color)'
                        }}>
                          📸 {listing.images.length}
                        </div>
                      )}
                    </div>
                    
                    <div className="listing-content">
                      <div className="listing-header">
                        <h3 className="listing-title">{listing.title}</h3>
                        <div className="listing-price">
                          {formatPrice(listing.price_per_day)}<span className="price-period">/day</span>
                        </div>
                      </div>
                      
                      <div className="listing-category" style={{
                        display: 'inline-block',
                        background: 'var(--bg-card-hover)',
                        padding: '2px 8px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.8rem',
                        border: '4px solid #000',
                        marginBottom: '12px'
                      }}>
                        {listing.category.charAt(0).toUpperCase() + listing.category.slice(1)}
                      </div>
                      
                      <div className="listing-stats" style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.8rem',
                        borderBottom: '2px solid var(--border-color)',
                        paddingBottom: '12px',
                        marginBottom: '12px'
                      }}>
                        <div className="stat">
                          <span style={{color: 'var(--color-orange)'}}>
                            {parseFloat(listing.average_rating) > 0 
                              ? `⭐ ${parseFloat(listing.average_rating).toFixed(1)} (${listing.rating_count})`
                              : 'No ratings'
                            }
                          </span>
                        </div>
                        <div className="stat">
                          <span>{formatDate(listing.created_at)}</span>
                        </div>
                      </div>
                      
                      <div className="listing-description" style={{
                        fontSize: '0.9rem',
                        marginBottom: '16px',
                        lineHeight: 1.5,
                        color: 'var(--text-secondary)'
                      }}>
                        {listing.description.length > 80 
                          ? `${listing.description.substring(0, 80)}...`
                          : listing.description
                        }
                      </div>
                      
                      <div className="listing-actions" style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '8px'
                      }}>
                        <button
                          onClick={() => toggleAvailability(listing.id, listing.is_available)}
                          className="btn-brutal"
                          style={{
                            flex: '1',
                            background: listing.is_available ? 'var(--color-yellow)' : 'var(--color-green)',
                            color: '#000',
                            padding: '8px',
                            fontSize: '0.85rem'
                          }}
                        >
                          {listing.is_available ? 'Deactivate' : 'Activate'}
                        </button>
                        <Link 
                          to={`/rental/${listing.id}`}
                          className="btn-brutal"
                          style={{
                            flex: '1',
                            background: 'var(--color-blue)',
                            color: '#000',
                            padding: '8px',
                            fontSize: '0.85rem',
                            textAlign: 'center',
                            textDecoration: 'none'
                          }}
                        >
                          View
                        </Link>
                        <Link 
                          to={`/edit-listing/${listing.id}`}
                          className="btn-brutal"
                          style={{ 
                            flex: '1',
                            background: 'var(--color-orange)',
                            color: '#000',
                            padding: '8px',
                            fontSize: '0.85rem',
                            textAlign: 'center',
                            textDecoration: 'none'
                          }}
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => deleteListing(listing.id, listing.title)}
                          className="btn-brutal"
                          style={{ 
                            flex: '1',
                            background: 'var(--color-pink)',
                            color: '#000',
                            padding: '8px',
                            fontSize: '0.85rem'
                          }}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyListings;
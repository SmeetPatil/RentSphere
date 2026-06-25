import React from 'react';
import { Link } from 'react-router-dom';
import MapComponent from './MapComponent';

const ListingCard = ({ listing }) => {
  const formatPrice = (price) => {
    return `₹${parseFloat(price).toFixed(0)}`;
  };

  const formatDistance = (distance) => {
    if (!distance) return 'Nearby';
    if (distance < 1) {
      return `${Math.round(distance * 1000)}m away`;
    }
    return `${distance.toFixed(1)}km away`;
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push('⭐');
    }
    if (hasHalfStar) {
      stars.push('⭐');
    }
    
    return stars.join('');
  };

  if (!listing.images || listing.images.length === 0) {
    return null;
  }

  return (
    <Link to={`/rental/${listing.id}`} className="listing-card">
      <div className="listing-card__accent"></div>
      
      <div className="listing-card__image-wrapper">
        <div className="listing-card__badge">{listing.category || 'Rental'}</div>
        <img 
          src={listing.images[0]} 
          alt={listing.title}
          className="listing-card__image"
        />
        {listing.images.length > 1 && (
          <div className="listing-card__img-count">
            📸 {listing.images.length}
          </div>
        )}
      </div>
      
      <div className="listing-card__content">
        <h3 className="listing-card__title">{listing.title}</h3>
        
        {listing.description && (
          <p className="listing-card__desc">
            {listing.description.substring(0, 80)}
            {listing.description.length > 80 ? '...' : ''}
          </p>
        )}

        <div className="listing-card__location">
          📍 {formatDistance(listing.distance)}
        </div>
        
        <div className="listing-card__footer">
          <div className="listing-card__price-tag">
            <span className="listing-card__price">{formatPrice(listing.price_per_day)}</span>
            <span className="listing-card__period">/day</span>
          </div>
          
          <div className="listing-card__owner">
            <img 
              src={listing.owner_profile_picture || 'https://img.icons8.com/?size=100&id=7819&format=png&color=000000'} 
              alt={listing.owner_name}
              className="listing-card__owner-avatar"
            />
            <div className="listing-card__owner-info">
              <span className="listing-card__owner-name">
                {listing.owner_name}
                {listing.owner_kyc_verified && (
                  <span className="verified-icon" title="Verified User">✓</span>
                )}
              </span>
              <span className="listing-card__owner-rating">
                {parseFloat(listing.owner_rating) > 0 
                  ? `${parseFloat(listing.owner_rating).toFixed(1)} ⭐`
                  : 'New'}
              </span>
            </div>
          </div>
        </div>

        {/* Delivery Rating Badge */}
        {listing.delivery_rating_count > 0 && (
          <div className="delivery-rating-badge">
            <span className="delivery-icon">🚚</span>
            <span className="rating-stars">
              {renderStars(Math.round((parseFloat(listing.avg_delivery_rating) + parseFloat(listing.avg_item_condition_rating) + parseFloat(listing.avg_communication_rating)) / 3))}
            </span>
            <span className="rating-value">
              {((parseFloat(listing.avg_delivery_rating) + parseFloat(listing.avg_item_condition_rating) + parseFloat(listing.avg_communication_rating)) / 3).toFixed(1)}
            </span>
            <span className="rating-count">
              ({listing.delivery_rating_count})
            </span>
          </div>
        )}
      </div>
    </Link>
  );
};

export default ListingCard;
import React, { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './FeaturedRentalsCarousel.css';

const FeaturedRentalsCarousel = () => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchFeaturedListings();
  }, []);

  const fetchFeaturedListings = async () => {
    try {
      const response = await axios.get('/api/featured-rentals?limit=12');
      if (response.data.success) {
        setListings(response.data.listings);
      }
    } catch (error) {
      console.error('Error fetching featured rentals:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCardClick = (listingId) => {
    navigate(`/rental/${listingId}`);
  };

  if (loading) {
    return (
      <section className="featured-rentals">
        <div className="featured-rentals__header">
          <h2 className="featured-rentals__title">Featured Rentals</h2>
        </div>
        <div className="carousel-loading">
          <p>Loading amazing rentals...</p>
        </div>
      </section>
    );
  }

  if (listings.length === 0) {
    return (
      <section className="featured-rentals">
        <div className="featured-rentals__header">
          <h2 className="featured-rentals__title">Featured Rentals</h2>
        </div>
        <div className="carousel-empty">
          <p>No listings available yet. Be the first to list an item!</p>
        </div>
      </section>
    );
  }

  return (
    <section className="featured-rentals">
      <div className="featured-rentals__header">
        <h2 className="featured-rentals__title">Featured Rentals</h2>
        <p className="featured-rentals__subtitle">Discover the latest items available for rent</p>
      </div>
      
      <div className="featured-rentals__carousel-wrapper">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={40}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: true,
            pauseOnMouseEnter: true
          }}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 30
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 40
            }
          }}
          className="featured-rentals__swiper"
        >
          {listings.map((listing) => (
            <SwiperSlide key={listing.id}>
              <div 
                className="rental-card"
                onClick={() => handleCardClick(listing.id)}
              >
                <div className="rental-card__accent"></div>
                
                <div className="rental-card__image-wrapper">
                  <div className="rental-card__badge">{listing.category}</div>
                  {listing.images && listing.images.length > 0 ? (
                    <img 
                      src={listing.images[0]} 
                      alt={listing.title}
                      className="rental-card__image"
                    />
                  ) : (
                    <div className="rental-card__placeholder">📷</div>
                  )}
                </div>
                
                <div className="rental-card__content">
                  <h3 className="rental-card__title">{listing.title}</h3>
                  <p className="rental-card__desc">
                    {listing.description?.substring(0, 80)}
                    {listing.description?.length > 80 ? '...' : ''}
                  </p>
                  
                  <div className="rental-card__footer">
                    <div className="rental-card__price-tag">
                      <span className="rental-card__price">₹{listing.price_per_day}</span>
                      <span className="rental-card__period">/day</span>
                    </div>
                    <div className="rental-card__owner">
                      <img 
                        src={listing.user_profile_picture || 'https://img.icons8.com/?size=100&id=7819&format=png&color=000000'} 
                        alt={listing.user_name}
                        className="rental-card__owner-avatar"
                      />
                      <span className="rental-card__owner-name">{listing.user_name}</span>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default FeaturedRentalsCarousel;

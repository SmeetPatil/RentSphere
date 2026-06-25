import React from 'react';

const CategoryGrid = ({ categories, onCategorySelect }) => {
  // Category icons mapping
  const categoryIcons = {
    cameras: '📷',
    drones: '🚁',
    headphones: '🎧',
    laptops: '💻',
    phones: '📱',
    smartwatches: '⌚',
    tablets: '📱',
    tv: '📺',
    projectors: '📽️',
    speakers: '🔊',
    'gaming consoles': '🎮',
    controllers: '🎮'
  };

  const colors = [
    'var(--color-orange)',
    'var(--color-blue)',
    'var(--color-green)',
    'var(--color-yellow)',
    'var(--color-pink)',
    'var(--color-purple)'
  ];

  const getCategoryIcon = (categoryName) => {
    return categoryIcons[categoryName.toLowerCase()] || '📦';
  };

  const getCategoryCount = (category) => {
    if (category.subcategories) {
      return `${category.subcategories.length} types`;
    }
    return 'Available';
  };

  return (
    <div className="categories-grid">
      {categories.map((category, idx) => (
        <div
          key={category.name}
          className="category-card"
          onClick={() => onCategorySelect(category.name)}
          style={{ '--card-color': colors[idx % colors.length] }}
        >
          <div className="category-card__icon">
            {getCategoryIcon(category.name)}
          </div>
          <div className="category-card__content">
            <div className="category-name">
              {category.displayName}
            </div>
            <div className="category-count">
              {getCategoryCount(category)}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CategoryGrid;
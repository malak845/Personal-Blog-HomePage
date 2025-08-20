import React from 'react';

const categories = [
  { name: 'All', emoji: '🌟', color: '#FF6F91' },
  { name: 'Tech', emoji: '💻', color: '#6C5CE7' },
  { name: 'Travel', emoji: '✈️', color: '#00B894' },
  { name: 'Food', emoji: '🍰', color: '#FF9F43' },
];

const CategoryFilter = ({ selectedCategory, setCategory }) => {
  return (
    <div style={{ textAlign: 'center', margin: '1.5rem 0' }}>
      {categories.map(({ name, emoji, color }) => {
        const isSelected = selectedCategory === name;

        return (
          <button
            key={name}
            onClick={() => setCategory(name)}
            style={{
              margin: '0 0.5rem',
              padding: '0.7rem 1.5rem',
              borderRadius: '30px',
              border: 'none',
              cursor: 'pointer',
              fontWeight: '700',
              fontSize: '1.1rem',
              color: isSelected ? '#fff' : color,
              backgroundColor: isSelected ? color : 'transparent',
              boxShadow: isSelected
                ? `0 4px 10px ${color}88`
                : `0 2px 6px ${color}33`,
              transition: 'all 0.3s ease',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              userSelect: 'none',
            }}
            onMouseEnter={e => {
              if (!isSelected) {
                e.target.style.backgroundColor = color + '22';
                e.target.style.color = color;
                e.target.style.boxShadow = `0 4px 10px ${color}55`;
              }
            }}
            onMouseLeave={e => {
              if (!isSelected) {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.color = color;
                e.target.style.boxShadow = `0 2px 6px ${color}33`;
              }
            }}
          >
            <span>{emoji}</span> {name}
          </button>
        );
      })}
    </div>
  );
};

export default CategoryFilter;

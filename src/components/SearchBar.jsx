import React from 'react';

const SearchBar = ({ keyword, setKeyword }) => {
  return (
    <div style={{ textAlign: 'center', margin: '1rem' }}>
      <input
        type="text"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="Search posts by title..."
        style={{
          padding: '0.75rem',
          width: '300px',
          border: '2px solid #f8c0d8',
          borderRadius: '25px',
          fontFamily: 'Poppins, sans-serif',
          outline: 'none',
          boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
        }}
      />
    </div>
  );
};

export default SearchBar;  

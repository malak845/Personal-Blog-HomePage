import React from 'react';

const Pagination = ({ postsPerPage, totalPosts, currentPage, setCurrentPage }) => {
  const pages = [];
  const totalPages = Math.ceil(totalPosts / postsPerPage);

  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div style={{ textAlign: 'center', margin: '1rem' }}>
      {pages.map(number => (
        <button
          key={number}
          onClick={() => setCurrentPage(number)}
          style={{
            margin: '0.25rem',
            padding: '0.5rem 0.75rem',
            background: number === currentPage ? '#444' : '#eee',
            color: number === currentPage ? '#fff' : '#000',
            border: 'none'
          }}
        >
          {number}
        </button>
      ))}
    </div>
  );
};

export default Pagination;

import React from 'react';

const Header = () => {
  return (
    <header
      style={{
        background: 'linear-gradient(90deg, #ffafbd, #ffc3a0)', 
        padding: '1.5rem 3rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 4px 10px rgba(255, 175, 189, 0.4)',
        borderRadius: '0 0 20px 20px',
        fontFamily: "'Poppins', sans-serif",
        color: '#4a2c2a',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        userSelect: 'none',
      }}
    >
      
      <div
        style={{
          fontWeight: '900',
          fontSize: '2.4rem',
          letterSpacing: '3px',
          cursor: 'default',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          textShadow: '1px 1px 3px rgba(255, 255, 255, 0.6)',
          color: '#7a3f3f',
        }}
      >
        <span
          role="img"
          aria-label="heart"
          style={{ fontSize: '2.6rem', lineHeight: 1 }}
        >
          💖
        </span>
        My Blog
      </div>

      
      <nav>
        <ul
          style={{
            listStyle: 'none',
            display: 'flex',
            gap: '2rem',
            margin: 0,
            padding: 0,
            fontSize: '1.1rem',
            fontWeight: '600',
            textTransform: 'uppercase',
            letterSpacing: '1.5px',
          }}
        >
          {['Home', 'About', 'Contact'].map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                style={{
                  color: '#7a3f3f',
                  textDecoration: 'none',
                  padding: '0.5rem 1.2rem',
                  borderRadius: '25px',
                  backgroundColor: 'rgba(255, 175, 189, 0.25)',
                  boxShadow:
                    '0 3px 6px rgba(255, 175, 189, 0.4), inset 0 0 5px rgba(255, 255, 255, 0.7)',
                  transition: 'all 0.25s ease-in-out',
                  display: 'inline-block',
                  fontWeight: '700',
                  cursor: 'pointer',
                  userSelect: 'none',
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#ff6f91';
                  e.target.style.color = '#fff';
                  e.target.style.boxShadow =
                    '0 6px 12px rgba(255, 111, 145, 0.7), inset 0 0 10px rgba(255, 255, 255, 0.9)';
                  e.target.style.transform = 'scale(1.05)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'rgba(255, 175, 189, 0.25)';
                  e.target.style.color = '#7a3f3f';
                  e.target.style.boxShadow =
                    '0 3px 6px rgba(255, 175, 189, 0.4), inset 0 0 5px rgba(255, 255, 255, 0.7)';
                  e.target.style.transform = 'scale(1)';
                }}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;

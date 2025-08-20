const PostCard = ({ post }) => (
  <div
    style={{
      borderRadius: '12px',
      color: '#fff',                  
      boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
      margin: '1rem',
      width: '320px',
      height: '400px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-end',      
      padding: '1.5rem',
      backgroundImage: `url(${post.image})`, 
      backgroundSize: 'cover',       
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      cursor: 'pointer',
      position: 'relative',
      overflow: 'hidden',
      boxSizing: 'border-box',
      
    }}
  >
   
    <div style={{
      position: 'absolute',
      top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.4)',
      borderRadius: '12px',
      zIndex: 0,
    }} />

   
    <div style={{ position: 'relative', zIndex: 1 }}>
      <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.5rem' }}>{post.title}</h3>
      <p style={{ margin: '0 0 1rem 0', fontSize: '1rem', lineHeight: '1.3' }}>
        {post.description}
      </p>
      <small style={{ fontSize: '0.85rem' }}>{post.date}</small>
    </div>
  </div>
);


export default PostCard;

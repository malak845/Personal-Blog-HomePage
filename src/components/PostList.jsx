import React from 'react';
import PostCard from './PostCard';

const PostList = ({ posts }) => {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
      {posts.map(post => <PostCard key={post.id} post={post} />)}
    </div>
  );
};

export default PostList;

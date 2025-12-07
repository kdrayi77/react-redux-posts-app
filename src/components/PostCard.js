import React from 'react';
import { useNavigate } from 'react-router-dom';

function PostCard({ post }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/item/${post.id}`);
  };

  return (
    <div className="post-card" onClick={handleClick}>
      <img
        src={`https://picsum.photos/200?random=${post.id}`}
        alt={post.title}
      />
      <h3>{post.title.length > 30 ? post.title.slice(0, 30) + '...' : post.title}</h3>
      <p>{post.body.length > 50 ? post.body.slice(0, 50) + ' Read More...' : post.body}</p>
    </div>
  );
}

export default PostCard;
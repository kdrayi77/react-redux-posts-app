import React from 'react';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';

function PostDetail() {
  const { id } = useParams();
  const post = useSelector((state) =>
    state.posts.items.find((p) => p.id === parseInt(id))
  );

  if (!post) return <div className="loading">Post not found</div>;

  return (
    <div className="post-detail">
      <h2>{post.title}</h2>
      <p>{post.body}</p>
      <p>User ID: {post.userId}</p>
      <img
        src={`https://picsum.photos/400?random=${post.id}`}
        alt={post.title}
      />
    </div>
  );
}

export default PostDetail;
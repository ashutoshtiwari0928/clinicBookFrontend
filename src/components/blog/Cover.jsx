import React from 'react';

export default function Cover({ post, className = '' }) {
  return (
    <div
      className={`cover cover-${post.color || 'peach'} ${className}`}
      style={{ backgroundImage: `linear-gradient(180deg, transparent 50%, rgba(23,25,24,.32)), url(https://images.unsplash.com/${post.image || 'photo-1470770841072-f978cf4d019e'}?auto=format&fit=crop&w=1200&q=85)` }}
    >
      <span className="cover-label"><span /> {post.category}</span>
    </div>
  );
}

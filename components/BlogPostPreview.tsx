
import React from 'react';
import { Link } from 'react-router-dom';
import type { BlogPost } from '../types';

interface BlogPostPreviewProps {
  post: BlogPost;
}

const BlogPostPreview: React.FC<BlogPostPreviewProps> = ({ post }) => {
  return (
    <Link to={`/blog/${post.id}`} className="group block bg-white border rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300">
      <img src={post.imageUrl} alt={post.title} className="w-full h-48 object-cover" />
      <div className="p-6">
        <p className="text-sm text-gray-500 mb-1">{post.date} &bull; {post.category}</p>
        <h3 className="text-xl font-bold mb-2 text-dark-gray group-hover:text-primary transition-colors">{post.title}</h3>
        <p className="text-gray-600 line-clamp-2">{post.summary}</p>
        <span className="inline-block mt-4 text-primary font-semibold group-hover:underline">
          Devamını Oku &rarr;
        </span>
      </div>
    </Link>
  );
};

export default BlogPostPreview;

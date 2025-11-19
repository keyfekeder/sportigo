
import React from 'react';
import { useData } from '../context/DataContext';
import { Link } from 'react-router-dom';

const BlogPage: React.FC = () => {
  const { blogPosts } = useData();

  return (
    <div className="bg-light-gray">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold tracking-tight text-dark-gray sm:text-5xl">Spor Köşesi</h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">Takım sporları, malzeme bakımı ve antrenmanlar hakkında en güncel ipuçları.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map(post => (
            <Link to={`/blog/${post.id}`} key={post.id} className="group block bg-white border rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300">
              <img src={post.imageUrl} alt={post.title} className="w-full h-56 object-cover" />
              <div className="p-6">
                <p className="text-sm text-gray-500 mb-1">{post.date} &bull; {post.category}</p>
                <h3 className="text-xl font-bold mb-2 text-dark-gray group-hover:text-primary transition-colors">{post.title}</h3>
                <p className="text-gray-600 line-clamp-3">{post.summary}</p>
                <span className="inline-block mt-4 text-primary font-semibold group-hover:underline">
                  Devamını Oku &rarr;
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogPage;


import React, { createContext, useState, useContext, ReactNode } from 'react';
import { products as initialProducts, blogPosts as initialBlogPosts } from '../data';
import type { Product, BlogPost } from '../types';

interface DataContextType {
  products: Product[];
  blogPosts: BlogPost[];
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  addBlogPost: (post: BlogPost) => void;
  updateBlogPost: (post: BlogPost) => void;
  deleteBlogPost: (id: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(initialBlogPosts);

  // Product Actions
  const addProduct = (product: Product) => {
    setProducts([...products, product]);
  };

  const updateProduct = (updatedProduct: Product) => {
    setProducts(products.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  const deleteProduct = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
  };

  // Blog Actions
  const addBlogPost = (post: BlogPost) => {
    setBlogPosts([...blogPosts, post]);
  };

  const updateBlogPost = (updatedPost: BlogPost) => {
    setBlogPosts(blogPosts.map(p => p.id === updatedPost.id ? updatedPost : p));
  };

  const deleteBlogPost = (id: string) => {
    setBlogPosts(blogPosts.filter(p => p.id !== id));
  };

  return (
    <DataContext.Provider value={{ 
      products, blogPosts, 
      addProduct, updateProduct, deleteProduct,
      addBlogPost, updateBlogPost, deleteBlogPost 
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};


import React from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import ProductCard from '../components/ProductCard';
import BlogPostPreview from '../components/BlogPostPreview';

const HomePage: React.FC = () => {
  const { products, blogPosts } = useData();
  const featuredProducts = products.slice(0, 4);
  const recentPosts = blogPosts.slice(0, 2);

  const categories = [
    { name: 'Futbol', icon: 'fa-futbol', color: 'bg-green-500' },
    { name: 'Basketbol', icon: 'fa-basketball', color: 'bg-orange-500' },
    { name: 'Voleybol', icon: 'fa-volleyball', color: 'bg-yellow-500' },
    { name: 'Antrenman Giyimi', icon: 'fa-person-running', color: 'bg-blue-500' },
  ];

  return (
    <div className="bg-light-gray">
      {/* Hero Section */}
      <section className="relative bg-cover bg-center h-[60vh] text-white" style={{ backgroundImage: "url('https://picsum.photos/id/122/1600/900')" }}>
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 animate-fade-in-down">Kaliteyi Uygun Fiyata Yaşa</h1>
          <p className="text-lg md:text-2xl mb-8 max-w-2xl animate-fade-in-up">Amatör ruhla, profesyonel kalitede ekipmanlar. Sahadaki en iyi dostunuz.</p>
          <Link to="/urunler" className="bg-primary hover:bg-blue-800 text-white font-bold py-3 px-8 rounded-full transition-transform transform hover:scale-105 duration-300">
            Kataloğu İncele
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-10">Kategoriler</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {categories.map((cat) => (
              <Link to="/urunler" key={cat.name} className="group flex flex-col items-center p-6 bg-light-gray rounded-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                <div className={`w-24 h-24 rounded-full ${cat.color} flex items-center justify-center mb-4 text-white text-4xl group-hover:scale-110 transition-transform duration-300`}>
                  <i className={`fas ${cat.icon}`}></i>
                </div>
                <h3 className="text-xl font-semibold text-dark-gray">{cat.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-light-gray">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-10">Öne Çıkan Ürünler</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-10">Spor Köşesi'nden Son Yazılar</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {recentPosts.map(post => (
              <BlogPostPreview key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Bizimle Kalın!</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">En yeni ürünler, kampanyalar ve spor ipuçları için bizi sosyal medyada takip edin veya mağazamızı ziyaret edin.</p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="bg-white text-primary font-bold py-3 px-8 rounded-full transition-transform transform hover:scale-105 duration-300 flex items-center gap-2">
              <i className="fab fa-instagram"></i> Instagram'da Takip Et
            </a>
            <Link to="/hakkimizda#map" className="border-2 border-white text-white font-bold py-3 px-8 rounded-full transition-colors hover:bg-white hover:text-primary duration-300 flex items-center gap-2">
              <i className="fas fa-map-marker-alt"></i> Mağazamızı Görün
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

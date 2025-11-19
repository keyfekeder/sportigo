
import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `py-2 px-4 rounded-md text-sm font-medium transition-colors ${
      isActive ? 'bg-primary text-white' : 'text-gray-600 hover:bg-gray-100 hover:text-primary'
    }`;

  const mobileNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    `block py-2 px-4 text-base font-medium transition-colors ${
      isActive ? 'bg-primary text-white' : 'text-gray-600 hover:bg-gray-100'
    }`;

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-bold text-primary">
              Sporcu Dostu
            </Link>
          </div>
          <nav className="hidden md:flex items-center space-x-4">
            <NavLink to="/" className={navLinkClass}>Ana Sayfa</NavLink>
            <NavLink to="/urunler" className={navLinkClass}>Ürünler</NavLink>
            <NavLink to="/blog" className={navLinkClass}>Spor Köşesi</NavLink>
            <NavLink to="/hakkimizda" className={navLinkClass}>Hakkımızda & İletişim</NavLink>
            <Link to="/admin" className="text-gray-400 hover:text-primary ml-4" title="Yönetici Girişi">
               <i className="fas fa-lock text-xs"></i>
            </Link>
          </nav>
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-primary focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
            >
              <span className="sr-only">Menüyü aç</span>
              {isMenuOpen ? (
                <i className="fa-solid fa-xmark h-6 w-6"></i>
              ) : (
                <i className="fa-solid fa-bars h-6 w-6"></i>
              )}
            </button>
          </div>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <NavLink to="/" className={mobileNavLinkClass} onClick={() => setIsMenuOpen(false)}>Ana Sayfa</NavLink>
            <NavLink to="/urunler" className={mobileNavLinkClass} onClick={() => setIsMenuOpen(false)}>Ürünler</NavLink>
            <NavLink to="/blog" className={mobileNavLinkClass} onClick={() => setIsMenuOpen(false)}>Spor Köşesi</NavLink>
            <NavLink to="/hakkimizda" className={mobileNavLinkClass} onClick={() => setIsMenuOpen(false)}>Hakkımızda & İletişim</NavLink>
            <Link to="/admin" className="block py-2 px-4 text-sm text-gray-400" onClick={() => setIsMenuOpen(false)}>Yönetici Girişi</Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;

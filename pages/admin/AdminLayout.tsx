
import React from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const AdminLayout: React.FC = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const menuItems = [
    { path: '/admin/dashboard', label: 'Panel Özeti', icon: 'fa-chart-line' },
    { path: '/admin/products', label: 'Ürün Yönetimi', icon: 'fa-box' },
    { path: '/admin/blog', label: 'Blog Yönetimi', icon: 'fa-newspaper' },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="bg-dark-gray text-white w-full md:w-64 flex-shrink-0">
        <div className="p-6 border-b border-gray-700 flex justify-between items-center">
          <span className="text-xl font-bold">SporcuAdmin</span>
          <Link to="/" className="md:hidden text-gray-400 hover:text-white"><i className="fas fa-home"></i></Link>
        </div>
        <nav className="mt-6 px-4 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center space-x-3 py-3 px-4 rounded transition-colors ${
                location.pathname === item.path ? 'bg-primary text-white' : 'text-gray-400 hover:bg-gray-700 hover:text-white'
              }`}
            >
              <i className={`fas ${item.icon} w-5`}></i>
              <span>{item.label}</span>
            </Link>
          ))}
           <button
              onClick={handleLogout}
              className="w-full flex items-center space-x-3 py-3 px-4 rounded text-red-400 hover:bg-gray-700 hover:text-red-300 transition-colors mt-8"
            >
              <i className="fas fa-sign-out-alt w-5"></i>
              <span>Çıkış Yap</span>
            </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;

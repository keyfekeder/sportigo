
import React, { useState, useMemo } from 'react';
import { useData } from '../context/DataContext';
import ProductCard from '../components/ProductCard';

const ProductsPage: React.FC = () => {
  const { products } = useData();
  const [filters, setFilters] = useState({
    category: 'Tümü',
    type: 'Tümü',
    gender: 'Tümü',
  });

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const categoryMatch = filters.category === 'Tümü' || product.category === filters.category;
      const typeMatch = filters.type === 'Tümü' || product.type === filters.type;
      const genderMatch = filters.gender === 'Tümü' || product.gender === filters.gender;
      return categoryMatch && typeMatch && genderMatch;
    });
  }, [filters, products]);

  const uniqueCategories = ['Tümü', ...Array.from(new Set(products.map(p => p.category)))];
  const uniqueTypes = ['Tümü', ...Array.from(new Set(products.map(p => p.type)))];
  const uniqueGenders = ['Tümü', ...Array.from(new Set(products.map(p => p.gender)))];
  
  const FilterSelect: React.FC<{name: string, label: string, options: string[], value: string}> = ({name, label, options, value}) => (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-gray-700">{label}</label>
      <select
        id={name}
        name={name}
        value={value}
        onChange={handleFilterChange}
        className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md"
      >
        {options.map(opt => <option key={opt}>{opt}</option>)}
      </select>
    </div>
  );

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight text-dark-gray sm:text-5xl">Ürün Kataloğumuz</h1>
        <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">Takımınız için en iyi ekipmanları burada bulabilirsiniz.</p>
      </div>

      <div className="sticky top-16 bg-white py-4 mb-8 z-10 shadow-sm rounded-lg border">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 px-4">
            <FilterSelect name="category" label="Spor Dalı" options={uniqueCategories} value={filters.category} />
            <FilterSelect name="type" label="Ürün Tipi" options={uniqueTypes} value={filters.type} />
            <FilterSelect name="gender" label="Cinsiyet" options={uniqueGenders} value={filters.gender} />
        </div>
      </div>
      
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
            <i className="fas fa-box-open text-6xl text-gray-300 mb-4"></i>
            <h3 className="text-2xl font-semibold text-gray-700">Aradığınız Kriterlere Uygun Ürün Bulunamadı</h3>
            <p className="text-gray-500 mt-2">Lütfen filtrelerinizi değiştirerek tekrar deneyin.</p>
        </div>
      )}
    </div>
  );
};

export default ProductsPage;


import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import type { Product } from '../../types';

const AdminProducts: React.FC = () => {
  const { products, addProduct, updateProduct, deleteProduct } = useData();
  const [isEditing, setIsEditing] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<Partial<Product>>({});

  const initialProductState: Partial<Product> = {
    id: '',
    name: '',
    price: 0,
    category: 'Futbol',
    type: 'Forma',
    gender: 'Unisex',
    images: ['https://picsum.photos/800/800'],
    description: '',
    material: '',
    careInstructions: '',
    sizeChart: '',
  };

  const handleAddNew = () => {
    setCurrentProduct({ ...initialProductState, id: Date.now().toString() });
    setIsEditing(true);
  };

  const handleEdit = (product: Product) => {
    setCurrentProduct(product);
    setIsEditing(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Bu ürünü silmek istediğinize emin misiniz?')) {
      deleteProduct(id);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (products.some(p => p.id === currentProduct.id)) {
      updateProduct(currentProduct as Product);
    } else {
      addProduct(currentProduct as Product);
    }
    setIsEditing(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setCurrentProduct(prev => ({ ...prev, [name]: value }));
  };

  if (isEditing) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">{products.some(p => p.id === currentProduct.id) ? 'Ürünü Düzenle' : 'Yeni Ürün Ekle'}</h2>
          <button onClick={() => setIsEditing(false)} className="text-gray-500 hover:text-gray-700">
            <i className="fas fa-times fa-lg"></i>
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">Ürün Adı</label>
              <input required type="text" name="name" value={currentProduct.name} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Fiyat (₺)</label>
              <input required type="number" name="price" value={currentProduct.price} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Kategori</label>
              <select name="category" value={currentProduct.category} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2">
                <option>Futbol</option>
                <option>Basketbol</option>
                <option>Voleybol</option>
                <option>Antrenman Giyimi</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Tip</label>
              <select name="type" value={currentProduct.type} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2">
                <option>Forma</option>
                <option>Şort</option>
                <option>Top</option>
                <option>Ayakkabı</option>
                <option>Çorap</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Cinsiyet</label>
              <select name="gender" value={currentProduct.gender} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2">
                <option>Erkek</option>
                <option>Kadın</option>
                <option>Unisex</option>
              </select>
            </div>
             <div>
              <label className="block text-sm font-medium text-gray-700">Görsel URL (Demo)</label>
              <input type="text" name="images" value={currentProduct.images?.[0]} onChange={(e) => setCurrentProduct(prev => ({...prev, images: [e.target.value]}))} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Açıklama</label>
              <textarea required rows={3} name="description" value={currentProduct.description} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
            </div>
            <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Malzeme Bilgisi</label>
                <input type="text" name="material" value={currentProduct.material} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
            </div>
          </div>
          <div className="flex justify-end space-x-3 pt-4 border-t">
            <button type="button" onClick={() => setIsEditing(false)} className="py-2 px-4 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">İptal</button>
            <button type="submit" className="py-2 px-4 bg-primary text-white rounded-md hover:bg-blue-800">Kaydet</button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-dark-gray">Ürün Yönetimi</h1>
        <button onClick={handleAddNew} className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded flex items-center">
          <i className="fas fa-plus mr-2"></i> Yeni Ürün
        </button>
      </div>

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
                <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Görsel</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ürün Adı</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kategori</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fiyat</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">İşlemler</th>
                </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
                {products.map(product => (
                <tr key={product.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                    <img src={product.images[0]} alt="" className="h-10 w-10 rounded-full object-cover" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{product.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-500">{product.category}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-900 font-semibold">₺{product.price}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button onClick={() => handleEdit(product)} className="text-indigo-600 hover:text-indigo-900 mr-4">Düzenle</button>
                    <button onClick={() => handleDelete(product.id)} className="text-red-600 hover:text-red-900">Sil</button>
                    </td>
                </tr>
                ))}
            </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};

export default AdminProducts;

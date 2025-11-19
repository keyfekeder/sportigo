
import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import type { BlogPost } from '../../types';

const AdminBlog: React.FC = () => {
  const { blogPosts, addBlogPost, updateBlogPost, deleteBlogPost } = useData();
  const [isEditing, setIsEditing] = useState(false);
  const [currentPost, setCurrentPost] = useState<Partial<BlogPost>>({});

  const initialPostState: Partial<BlogPost> = {
    id: '',
    title: '',
    summary: '',
    content: '',
    imageUrl: 'https://picsum.photos/1200/600',
    category: 'Takım Sporları İpuçları',
    date: new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }),
  };

  const handleAddNew = () => {
    setCurrentPost({ ...initialPostState, id: Date.now().toString() });
    setIsEditing(true);
  };

  const handleEdit = (post: BlogPost) => {
    setCurrentPost(post);
    setIsEditing(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Bu yazıyı silmek istediğinize emin misiniz?')) {
      deleteBlogPost(id);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (blogPosts.some(p => p.id === currentPost.id)) {
      updateBlogPost(currentPost as BlogPost);
    } else {
      addBlogPost(currentPost as BlogPost);
    }
    setIsEditing(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setCurrentPost(prev => ({ ...prev, [name]: value }));
  };

  if (isEditing) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">{blogPosts.some(p => p.id === currentPost.id) ? 'Yazıyı Düzenle' : 'Yeni Yazı Ekle'}</h2>
          <button onClick={() => setIsEditing(false)} className="text-gray-500 hover:text-gray-700">
            <i className="fas fa-times fa-lg"></i>
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">Başlık</label>
              <input required type="text" name="title" value={currentPost.title} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Kategori</label>
              <select name="category" value={currentPost.category} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2">
                <option>Takım Sporları İpuçları</option>
                <option>Malzeme Bakımı</option>
                <option>Antrenman Önerileri</option>
              </select>
            </div>
             <div>
              <label className="block text-sm font-medium text-gray-700">Görsel URL</label>
              <input type="text" name="imageUrl" value={currentPost.imageUrl} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Özet (Kısa Açıklama)</label>
              <textarea required rows={2} name="summary" value={currentPost.summary} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">İçerik (HTML destekler)</label>
              <textarea required rows={10} name="content" value={currentPost.content} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 font-mono text-sm" placeholder="<p>Yazı içeriği buraya...</p>" />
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
        <h1 className="text-3xl font-bold text-dark-gray">Blog Yönetimi</h1>
        <button onClick={handleAddNew} className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded flex items-center">
          <i className="fas fa-plus mr-2"></i> Yeni Yazı
        </button>
      </div>

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Başlık</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kategori</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tarih</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">İşlemler</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {blogPosts.map(post => (
              <tr key={post.id}>
                <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{post.title}</td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-500">{post.category}</td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-500">{post.date}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button onClick={() => handleEdit(post)} className="text-indigo-600 hover:text-indigo-900 mr-4">Düzenle</button>
                  <button onClick={() => handleDelete(post.id)} className="text-red-600 hover:text-red-900">Sil</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminBlog;

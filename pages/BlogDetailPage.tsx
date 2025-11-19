
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useData } from '../context/DataContext';

const BlogDetailPage: React.FC = () => {
  const { postId } = useParams<{ postId: string }>();
  const { blogPosts } = useData();
  const post = blogPosts.find(p => p.id === postId);
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormStatus('success');
    }, 1500);
  };

  if (!post) {
    return (
      <div className="container mx-auto text-center py-20">
        <h1 className="text-4xl font-bold">Yazı Bulunamadı</h1>
        <p className="mt-4 text-gray-600">Aradığınız yazı mevcut değil veya kaldırılmış olabilir.</p>
        <Link to="/blog" className="mt-8 inline-block bg-primary text-white font-bold py-3 px-6 rounded hover:bg-blue-800 transition-colors">
            Tüm Yazılara Göz At
        </Link>
      </div>
    );
  }

  const whatsappMessage = encodeURIComponent(`Merhaba, "${post.title}" başlıklı yazınız hakkında bir sorum var.`);
  const whatsappUrl = `https://wa.me/905551234567?text=${whatsappMessage}`;

  return (
    <div className="bg-white py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <header className="mb-8">
            <p className="text-base text-primary font-semibold tracking-wide uppercase">{post.category}</p>
            <h1 className="mt-2 block text-3xl text-center leading-8 font-extrabold tracking-tight text-dark-gray sm:text-4xl">{post.title}</h1>
            <p className="mt-4 text-center text-sm text-gray-500">{post.date}</p>
          </header>
          
          <img src={post.imageUrl} alt={post.title} className="w-full h-auto max-h-96 object-cover rounded-lg shadow-lg mb-8" />
          
          <div 
            className="prose prose-lg max-w-none text-gray-700"
            dangerouslySetInnerHTML={{ __html: post.content }} 
          />

          <hr className="my-12 border-gray-200" />

          <section className="bg-gray-50 rounded-xl p-8 border border-gray-100 shadow-sm">
            <h2 className="text-2xl font-bold text-dark-gray mb-4">Soru ve Yorumlarınız</h2>
            <p className="text-gray-600 mb-6">
              Bu konu hakkında daha fazla bilgiye mi ihtiyacınız var? Veya kendi deneyimlerinizi mi paylaşmak istersiniz? 
              Aşağıdaki formu doldurun veya bizimle WhatsApp üzerinden iletişime geçin.
            </p>

            {formStatus === 'success' ? (
              <div className="bg-green-50 border border-green-200 text-green-700 px-6 py-4 rounded-lg text-center">
                <i className="fas fa-check-circle text-3xl mb-2"></i>
                <h3 className="text-lg font-bold">Mesajınız Alındı!</h3>
                <p>İlginiz için teşekkür ederiz. Uzman ekibimiz en kısa sürede size dönüş yapacaktır.</p>
                <button 
                  onClick={() => setFormStatus('idle')}
                  className="mt-4 text-sm font-semibold underline hover:text-green-800"
                >
                  Yeni bir mesaj gönder
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Adınız Soyadınız</label>
                  <input 
                    type="text" 
                    id="name" 
                    required 
                    className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary sm:text-sm p-3 border"
                    placeholder="Örn: Ali Veli"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Mesajınız</label>
                  <textarea 
                    id="message" 
                    rows={4} 
                    required 
                    className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary sm:text-sm p-3 border"
                    placeholder="Sorunuz veya yorumunuz..."
                  ></textarea>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <button 
                    type="submit" 
                    disabled={formStatus === 'submitting'}
                    className="w-full sm:w-auto inline-flex justify-center items-center py-3 px-6 border border-transparent shadow-sm text-base font-medium rounded-md text-white bg-primary hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-70 disabled:cursor-not-allowed transition-colors"
                  >
                    {formStatus === 'submitting' ? (
                      <>
                        <i className="fas fa-spinner fa-spin mr-2"></i> Gönderiliyor...
                      </>
                    ) : (
                      'Gönder'
                    )}
                  </button>
                  
                  <div className="text-center sm:text-right">
                    <span className="text-gray-500 text-sm mr-2">veya doğrudan</span>
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-green-600 font-bold hover:text-green-700 transition-colors">
                      <i className="fab fa-whatsapp text-xl mr-1"></i> WhatsApp'tan Sorun
                    </a>
                  </div>
                </div>
              </form>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

export default BlogDetailPage;

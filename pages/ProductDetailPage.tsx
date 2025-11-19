
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { Link } from 'react-router-dom';

const ProductDetailPage: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const { products } = useData();
  const product = products.find(p => p.id === productId);
  
  // Eğer product değişirse state'i güncellemek için key kullanılır veya effect
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  
  // Reset image when product changes
  React.useEffect(() => {
    setSelectedImageIndex(0);
  }, [productId]);

  if (!product) {
    return (
      <div className="container mx-auto text-center py-20">
        <h1 className="text-4xl font-bold">Ürün Bulunamadı</h1>
        <p className="mt-4 text-gray-600">Aradığınız ürün mevcut değil veya kaldırılmış olabilir.</p>
        <Link to="/urunler" className="mt-8 inline-block bg-primary text-white font-bold py-3 px-6 rounded hover:bg-blue-800 transition-colors">
            Tüm Ürünlere Göz At
        </Link>
      </div>
    );
  }

  const mainImage = product.images && product.images.length > 0 ? product.images[selectedImageIndex] : 'https://via.placeholder.com/800';

  const phoneNumber = "905551234567"; // Mağaza WhatsApp numarası
  const message = encodeURIComponent(`Merhaba, "${product.name}" isimli ürün hakkında bilgi almak istiyorum.`);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Image Gallery */}
        <div>
          <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden rounded-lg bg-gray-100 mb-4">
            <img src={mainImage} alt={product.name} className="w-full h-full object-center object-cover" />
          </div>
          <div className="flex space-x-2">
            {product.images.map((img, index) => (
              <button
                key={index}
                onClick={() => setSelectedImageIndex(index)}
                className={`w-20 h-20 rounded-md overflow-hidden border-2 ${selectedImageIndex === index ? 'border-primary' : 'border-transparent'}`}
              >
                <img src={img} alt={`${product.name} - ${index + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-dark-gray mb-2">{product.name}</h1>
          <p className="text-3xl font-bold text-primary mb-6">₺{product.price}</p>
          
          <div className="prose max-w-none text-gray-700 mb-6">
            <p>{product.description}</p>
          </div>

          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold mb-4">Ürün Detayları</h3>
            <ul className="space-y-2 text-gray-600">
                <li><strong>Malzeme:</strong> {product.material}</li>
                <li><strong>Bakım Talimatları:</strong> {product.careInstructions}</li>
                <li><strong>Beden Bilgisi:</strong> {product.sizeChart}</li>
            </ul>
          </div>
          
          <div className="mt-8">
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-green-500 text-white font-bold py-4 px-6 rounded-lg flex items-center justify-center text-lg hover:bg-green-600 transition-colors duration-300"
            >
              <i className="fab fa-whatsapp mr-3 text-2xl"></i>
              Stok Durumunu Sorun (WhatsApp)
            </a>
            <p className="text-sm text-gray-500 mt-3 text-center">Satın alma işlemi için sizinle iletişime geçelim.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;

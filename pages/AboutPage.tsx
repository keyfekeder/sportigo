
import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-4xl mx-auto">
        {/* Hakkımızda Section */}
        <section className="mb-16 text-center">
          <h1 className="text-4xl font-extrabold text-dark-gray mb-4">Bizim Hikayemiz</h1>
          <div className="prose prose-lg max-w-none mx-auto text-gray-600">
            <p>
              Biz, spor tutkunu bir ekibiz. Yıllarca amatör olarak takım sporlarıyla ilgilendik ve bu süreçte kaliteli ekipmana uygun fiyata ulaşmanın ne kadar zor olduğunu bizzat deneyimledik. Profesyonel ürünlerin yüksek fiyatları ile kalitesiz ürünler arasında sıkışıp kalan amatör sporcuların, öğrencilerin ve spora yeni başlayanların bu zorluğunu gördük ve 'Sporcu Dostu'nu kurduk.
            </p>
            <p>
              Amacımız, satış yapma baskısı yaratmadan, sadece ihtiyacınız olan doğru ürünü en uygun fiyata bulmanıza yardımcı olmak. Mağazamız bir satış noktasından çok, bir bilgi ve paylaşım merkezi. Sizi dinliyor, anlıyor ve sahadaki performansınızı artıracak en iyi dostunuzu bulmanıza rehberlik ediyoruz.
            </p>
          </div>
        </section>

        {/* İletişim Section */}
        <section>
          <h2 className="text-3xl font-bold text-center text-dark-gray mb-10">İletişim Bilgileri</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-light-gray p-8 rounded-lg shadow-md">
            <div>
              <h3 className="text-xl font-semibold mb-4 text-primary">Bize Ulaşın</h3>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start">
                  <i className="fas fa-map-marker-alt w-6 text-primary mt-1"></i>
                  <span>Örnek Mah. Sporcu Sok. No:12/A, Kadıköy/İstanbul</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-phone w-6 text-primary mt-1"></i>
                  <a href="tel:+902161234567" className="hover:underline">+90 (216) 123 45 67</a>
                </li>
                <li className="flex items-start">
                  <i className="fab fa-whatsapp w-6 text-primary mt-1"></i>
                  <a href="https://wa.me/905551234567" target="_blank" rel="noopener noreferrer" className="hover:underline">+90 (555) 123 45 67</a>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-clock w-6 text-primary mt-1"></i>
                  <span>Hafta içi: 09:00 - 19:00<br/>Cumartesi: 10:00 - 18:00</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4 text-primary">Sosyal Medya</h3>
                <div className="flex space-x-4">
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary transition-colors text-3xl">
                    <i className="fab fa-instagram"></i>
                  </a>
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary transition-colors text-3xl">
                    <i className="fab fa-facebook"></i>
                  </a>
                </div>
            </div>
          </div>
        </section>
        
        {/* Map Section */}
        <section id="map" className="mt-16">
           <h2 className="text-3xl font-bold text-center text-dark-gray mb-10">Mağazamızın Konumu</h2>
           <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden shadow-lg border">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3010.741829285097!2d29.02345881540788!3d40.98725897930298!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cac6e2054a5a51%3A0x4a736a50f7c11d7!2sKad%C4%B1k%C3%B6y%20Bo%C4%9Fa%20Heykeli!5e0!3m2!1str!2str!4v1678886543210!5m2!1str!2str"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mağaza Konumu"
            ></iframe>
           </div>
        </section>

      </div>
    </div>
  );
};

export default AboutPage;

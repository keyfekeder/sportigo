
import type { Product, BlogPost } from './types';

export const products: Product[] = [
  {
    id: 'pro-team-forma',
    name: 'Pro-Team Futbol Forması',
    price: 150,
    category: 'Futbol',
    type: 'Forma',
    gender: 'Unisex',
    images: ['https://picsum.photos/id/101/800/800', 'https://picsum.photos/id/102/800/800', 'https://picsum.photos/id/103/800/800'],
    description: 'Nefes alabilen kumaşı ile maç ve antrenmanlarda maksimum konfor sağlar. Ter tutmaz ve hızlı kurur.',
    material: '%100 Geri dönüştürülmüş polyester',
    careInstructions: '30 derecede makinede yıkayınız. Ağartıcı kullanmayınız.',
    sizeChart: 'S, M, L, XL bedenleri mevcuttur. Detaylı beden tablosu için WhatsApp üzerinden bilgi alabilirsiniz.'
  },
  {
    id: 'saha-krali-basketbol-topu',
    name: 'Saha Kralı Basketbol Topu',
    price: 250,
    category: 'Basketbol',
    type: 'Top',
    gender: 'Unisex',
    images: ['https://picsum.photos/id/201/800/800', 'https://picsum.photos/id/202/800/800'],
    description: 'İç ve dış mekan kullanımına uygun, yüksek dayanıklılığa sahip kauçuk malzemeden üretilmiştir.',
    material: 'Kauçuk ve sentetik deri',
    careInstructions: 'Nemli bir bezle siliniz. Şişirirken top iğnesini ıslatınız.',
    sizeChart: 'Standart 7 numara.'
  },
  {
    id: 'file-sultani-voleybol-dizlik',
    name: 'File Sultanı Voleybol Dizlik',
    price: 90,
    category: 'Voleybol',
    type: 'Çorap',
    gender: 'Unisex',
    images: ['https://picsum.photos/id/301/800/800', 'https://picsum.photos/id/302/800/800'],
    description: 'Darbe emici pedi sayesinde dizleri korur ve esnek yapısı ile hareket özgürlüğü sunar.',
    material: 'Elastan, Pamuk, Polyester',
    careInstructions: 'Elde yıkama önerilir.',
    sizeChart: 'Standart beden.'
  },
  {
    id: 'antrenman-sortu-performans',
    name: 'Performans Antrenman Şortu',
    price: 120,
    category: 'Antrenman Giyimi',
    type: 'Şort',
    gender: 'Erkek',
    images: ['https://picsum.photos/id/401/800/800', 'https://picsum.photos/id/402/800/800'],
    description: 'Hafif ve esnek kumaşı ile her türlü antrenmanda rahatlık sağlar. Yan cepleri bulunmaktadır.',
    material: '%95 Polyester, %5 Elastan',
    careInstructions: '30 derecede makinede yıkayınız.',
    sizeChart: 'S, M, L, XL bedenleri mevcuttur.'
  },
  {
    id: 'hucum-yildizi-basketbol-ayakkabisi',
    name: 'Hücum Yıldızı Basketbol Ayakkabısı',
    price: 450,
    category: 'Basketbol',
    type: 'Ayakkabı',
    gender: 'Unisex',
    images: ['https://picsum.photos/id/501/800/800', 'https://picsum.photos/id/502/800/800'],
    description: 'Bilek desteği ve zemin tutuşu yüksek tabanı ile ani hareketlerde güven verir.',
    material: 'Sentetik üst yüzey, kauçuk taban',
    careInstructions: 'Nemli bezle siliniz.',
    sizeChart: '40-45 numara aralığı.'
  },
  {
    id: 'gol-krali-futbol-topu',
    name: 'Gol Kralı Futbol Topu',
    price: 220,
    category: 'Futbol',
    type: 'Top',
    gender: 'Unisex',
    images: ['https://picsum.photos/id/601/800/800'],
    description: 'El dikişli panelleri ile uzun ömürlü ve dayanıklıdır. Halı saha ve çim zemin için idealdir.',
    material: 'Poliüretan',
    careInstructions: 'Kullanım sonrası temizleyiniz.',
    sizeChart: 'Standart 5 numara.'
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: 'futbol-formasi-bakimi',
    title: 'Futbol Formanızı Daha Uzun Ömürlü Kullanmanın 5 Yolu',
    summary: 'Severek giydiğiniz formaların renklerini ve kumaşını korumak için basit ama etkili bakım ipuçları...',
    content: `
      <p class="mb-4">Futbol formaları, bir takıma olan bağlılığın simgesidir. Onları uzun yıllar ilk günkü gibi korumak için doğru bakım çok önemlidir. İşte formanızı korumanıza yardımcı olacak 5 ipucu:</p>
      <ol class="list-decimal list-inside space-y-2">
        <li><strong>Ters Çevirerek Yıkayın:</strong> Yıkama sırasında baskıların (numara, isim, logo) birbirine sürtünüp zarar görmesini engellemek için formayı mutlaka ters çevirin.</li>
        <li><strong>Soğuk Su Tercih Edin:</strong> Yüksek sıcaklık, hem kumaşın yapısını bozabilir hem de baskıların çatlamasına neden olabilir. 30 derece idealdir.</li>
        <li><strong>Ağır Kimyasallardan Kaçının:</strong> Ağartıcı veya yumuşatıcı gibi ürünler, kumaşın teknik özelliklerini (ter emme gibi) kaybetmesine yol açabilir. Sade ve spor giysilere özel deterjanlar kullanın.</li>
        <li><strong>Kurutma Makinesi Kullanmayın:</strong> Kurutma makinesinin yüksek ısısı, formanızın çekmesine ve baskıların erimesine neden olabilir. En sağlıklısı, formayı asarak doğal yollarla kurutmaktır.</li>
        <li><strong>Ütülemeyin (veya Düşük Isıda Ütüleyin):</strong> Ütülemekten kaçının. Eğer mutlaka gerekiyorsa, formayı yine ters çevirerek ve baskıların üzerine gelmeyecek şekilde en düşük ısıda ütüleyin.</li>
      </ol>
    `,
    imageUrl: 'https://picsum.photos/id/701/1200/600',
    category: 'Malzeme Bakımı',
    date: '15 Temmuz 2024'
  },
  {
    id: 'dogru-voleybol-topu-secimi',
    title: 'Doğru Voleybol Topu Nasıl Seçilir?',
    summary: 'Salon, plaj, amatör veya profesyonel... Hangi voleybol topunun sizin için uygun olduğunu öğrenin.',
    content: `
      <p class="mb-4">Voleybol topu seçimi, oyun kalitenizi doğrudan etkileyen önemli bir faktördür. İşte seçim yaparken dikkat etmeniz gerekenler:</p>
      <h3 class="text-xl font-semibold mb-2">1. Kullanım Alanı:</h3>
      <p class="mb-4"><strong>Salon Voleybolu:</strong> Genellikle daha yumuşak, sentetik deri kaplamalı ve daha hafiftir. Panelleri dikişlidir.<br><strong>Plaj Voleybolu:</strong> Daha büyük, daha ağır ve basınca daha dayanıklıdır. Genellikle dikişsiz ve suya dayanıklı malzemeden yapılır.</p>
      <h3 class="text-xl font-semibold mb-2">2. Malzeme:</h3>
      <p class="mb-4"><strong>Hakiki Deri:</strong> Profesyonel maçlarda kullanılır, zamanla ele daha iyi oturur ama bakımı zordur.<br><strong>Sentetik Deri (Poliüretan):</strong> En yaygın türdür. Hem dayanıklı hem de yumuşaktır. Amatör ve okul takımları için idealdir.<br><strong>Kauçuk:</strong> Genellikle dış mekan ve hobi amaçlı toplarda kullanılır, çok dayanıklıdır ama oyun hissi diğerlerine göre daha düşüktür.</p>
      <p>Unutmayın, doğru top seçimi hem sakatlanma riskini azaltır hem de oyun keyfinizi artırır!</p>
    `,
    imageUrl: 'https://picsum.photos/id/702/1200/600',
    category: 'Takım Sporları İpuçları',
    date: '10 Temmuz 2024'
  },
  {
    id: 'temel-basketbol-ekipmanlari',
    title: 'Basketbol Antrenmanı İçin Temel Ekipmanlar',
    summary: 'Basketbola yeni başlıyorsanız veya antrenman kalitenizi artırmak istiyorsanız ihtiyacınız olan temel ekipmanlar listesi.',
    content: `
      <p class="mb-4">Basketbol, dinamik ve heyecan verici bir spordur. Sahaya çıkmadan önce doğru ekipmanlara sahip olmak, performansınızı ve güvenliğinizi artırır. İşte olmazsa olmazlar:</p>
      <ul class="list-disc list-inside space-y-2">
        <li><strong>İyi Bir Basketbol Topu:</strong> Yaşınıza ve oynadığınız zemine (iç/dış saha) uygun bir top seçimi ilk adımdır.</li>
        <li><strong>Basketbol Ayakkabısı:</strong> En önemli ekipmandır. Bileği iyi saran, zemin tutuşu yüksek ve darbe emici özelliği olan bir ayakkabı, sakatlıkları önler.</li>
        <li><strong>Rahat Spor Giyim:</strong> Terletmeyen, esnek ve hareketlerinizi kısıtlamayan bir şort ve forma veya tişört.</li>
        <li><strong>Antrenman Hunileri:</strong> Drilleri ve yön değiştirme çalışmalarını daha verimli hale getirmek için kullanılır.</li>
        <li><strong>Atlama İpi:</strong> Kondisyonu, ayak hızını ve koordinasyonu geliştirmek için harika bir yardımcıdır.</li>
      </ul>
    `,
    imageUrl: 'https://picsum.photos/id/703/1200/600',
    category: 'Antrenman Önerileri',
    date: '5 Temmuz 2024'
  }
];


export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Futbol' | 'Basketbol' | 'Voleybol' | 'Antrenman Giyimi';
  type: 'Forma' | 'Şort' | 'Top' | 'Ayakkabı' | 'Çorap';
  gender: 'Erkek' | 'Kadın' | 'Unisex';
  images: string[];
  description: string;
  material: string;
  careInstructions: string;
  sizeChart: string;
}

export interface BlogPost {
  id: string;
  title: string;
  summary: string;
  content: string;
  imageUrl: string;
  category: 'Takım Sporları İpuçları' | 'Malzeme Bakımı' | 'Antrenman Önerileri';
  date: string;
}

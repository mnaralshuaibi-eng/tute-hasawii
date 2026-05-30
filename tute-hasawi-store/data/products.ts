import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'توت حساوي طازج (عضوي)',
    description: 'توت حساوي طازج ومقطوف بعناية من مزارع الأحساء العضوية. يتميز بحلاوته الطبيعية وجودته العالية.',
    price: 45,
    originalPrice: 55,
    image: 'https://images.unsplash.com/photo-1590005354167-6da97ce23110?auto=format&fit=crop&q=80',
    category: 'fresh',
    isOrganic: true,
    rating: 4.9,
    reviewsCount: 128,
    badges: ['الأكثر مبيعاً', 'عضوي 100%']
  },
  {
    id: '2',
    name: 'مربى التوت الحساوي الطبيعي',
    description: 'مربى محضر منزلياً بوصفة تقليدية من أفضل حبات التوت الحساوي، خالي من المواد الحافظة.',
    price: 35,
    image: 'https://images.unsplash.com/photo-1582293041079-7814c27a2bb6?auto=format&fit=crop&q=80',
    category: 'other',
    isOrganic: true,
    rating: 4.7,
    reviewsCount: 85,
    badges: ['عضوي']
  },
  {
    id: '3',
    name: 'سيروم التوت لتغذية البشرة',
    description: 'سيروم غني بمستخلصات التوت الحساوي، يغذي البشرة ويمنحها نضارة وإشراقة طبيعية.',
    price: 120,
    originalPrice: 150,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80',
    category: 'skincare',
    isOrganic: false,
    rating: 4.8,
    reviewsCount: 240,
    badges: ['خصم 20%']
  },
  {
    id: '4',
    name: 'عصير توت طبيعي 100%',
    description: 'عصير منعش محضر من التوت الحساوي الطازج، بدون سكر مضاف.',
    price: 18,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80',
    category: 'drinks',
    isOrganic: true,
    rating: 4.6,
    reviewsCount: 56,
    badges: ['منعش']
  },
  {
    id: '5',
    name: 'صابون التوت العضوي',
    description: 'صابون طبيعي غني بمضادات الأكسدة وزيت بذور التوت لتنظيف وترطيب البشرة بلطف.',
    price: 25,
    image: 'https://images.unsplash.com/photo-1600857062241-98e5dba7f214?auto=format&fit=crop&q=80',
    category: 'skincare',
    isOrganic: true,
    rating: 4.5,
    reviewsCount: 92,
    badges: ['جديد', 'عضوي']
  },
  {
    id: '6',
    name: 'شاي التوت الأحمر',
    description: 'أوراق شاي طبيعية ممزوجة بالتوت الحساوي المجفف، لتجربة استرخاء لا مثيل لها.',
    price: 40,
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80',
    category: 'drinks',
    isOrganic: true,
    rating: 4.9,
    reviewsCount: 112,
    badges: ['منتج مميز']
  }
];

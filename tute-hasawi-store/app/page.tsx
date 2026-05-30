import Link from 'next/link';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1590005354167-6da97ce23110?auto=format&fit=crop&q=80" 
            alt="التوت الحساوي" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-berry-900/80 via-berry-900/40 to-transparent"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg">
            سر الطبيعة من قلب الأحساء
          </h1>
          <p className="text-xl text-cream mb-10 max-w-2xl mx-auto drop-shadow-md">
            نقدم لك أجود أنواع التوت العضوي والمنتجات الطبيعية المستخلصة بعناية لتمنحك الصحة والجمال.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products" className="bg-berry-500 hover:bg-berry-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-lg">
              تسوق المنتجات الآن
            </Link>
            <Link href="/about" className="bg-white/20 hover:bg-white/30 backdrop-blur-md text-white border border-white/50 px-8 py-4 rounded-full font-bold text-lg transition-all">
              اكتشف قصتنا
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6 rounded-2xl bg-white shadow-sm border border-leaf">
              <div className="w-16 h-16 bg-leaf text-berry-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">🌱</div>
              <h3 className="text-xl font-bold text-berry-900 mb-2">عضوي 100%</h3>
              <p className="text-gray-600">منتجاتنا مزروعة ومجهزة بدون أي مواد كيميائية.</p>
            </div>
            <div className="p-6 rounded-2xl bg-white shadow-sm border border-leaf">
              <div className="w-16 h-16 bg-leaf text-berry-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">🚚</div>
              <h3 className="text-xl font-bold text-berry-900 mb-2">توصيل سريع</h3>
              <p className="text-gray-600">نصلك أينما كنت في المملكة بأسرع وقت.</p>
            </div>
            <div className="p-6 rounded-2xl bg-white shadow-sm border border-leaf">
              <div className="w-16 h-16 bg-leaf text-berry-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">✨</div>
              <h3 className="text-xl font-bold text-berry-900 mb-2">جودة فاخرة</h3>
              <p className="text-gray-600">نختار أفضل حبات التوت بعناية فائقة لضمان الجودة.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-berry-900 mb-4">الأكثر مبيعاً</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">تشكيلة مختارة من أفضل منتجاتنا التي حازت على إعجاب عملائنا.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link href="/products" className="inline-block border-2 border-berry-500 text-berry-600 hover:bg-berry-50 px-8 py-3 rounded-full font-bold transition-all">
              عرض جميع المنتجات
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

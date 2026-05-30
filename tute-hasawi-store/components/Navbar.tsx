import Link from 'next/link';
import { ShoppingCart, Search, User, Menu } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const items = useCartStore((state) => state.items);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 glass-panel shadow-sm border-b border-berry-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-4">
            <button className="p-2 md:hidden">
              <Menu className="w-6 h-6 text-berry-900" />
            </button>
            <Link href="/" className="text-2xl font-bold text-berry-900 flex items-center gap-2">
              <span className="text-3xl">🍒</span> التوت الحساوي
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8 space-x-reverse">
            <Link href="/" className="text-gray-700 hover:text-berry-600 transition">الرئيسية</Link>
            <Link href="/products" className="text-gray-700 hover:text-berry-600 transition">جميع المنتجات</Link>
            <Link href="/products?category=skincare" className="text-gray-700 hover:text-berry-600 transition">عناية بالبشرة</Link>
            <Link href="/about" className="text-gray-700 hover:text-berry-600 transition">قصتنا</Link>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-700 hover:text-berry-600 transition hidden sm:block">
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-700 hover:text-berry-600 transition hidden sm:block">
              <User className="w-5 h-5" />
            </button>
            <Link href="/cart" className="p-2 text-gray-700 hover:text-berry-600 transition relative">
              <ShoppingCart className="w-6 h-6" />
              {mounted && cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-berry-500 rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

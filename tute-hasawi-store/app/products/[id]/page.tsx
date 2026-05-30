'use client';

import { useParams } from 'next/navigation';
import { products } from '../../../data/products';
import { useCartStore } from '../../../store/useCartStore';
import { Star, ShoppingCart, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { useState } from 'react';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const product = products.find(p => p.id === id);
  const addItem = useCartStore(state => state.addItem);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return <div className="text-center py-20 text-xl font-bold">المنتج غير موجود</div>;
  }

  const handleAddToCart = () => {
    addItem(product, quantity);
    alert('تم إضافة المنتج للسلة');
  };

  return (
    <div className="bg-cream min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-sm border border-leaf overflow-hidden flex flex-col md:flex-row">
          
          {/* Image Gallery */}
          <div className="w-full md:w-1/2 relative bg-gray-50">
            <div className="absolute top-4 right-4 z-10 flex gap-2">
              {product.isOrganic && (
                <span className="bg-leaf text-berry-900 text-sm font-bold px-4 py-1 rounded-full shadow-sm">
                  عضوي 100%
                </span>
              )}
            </div>
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-full object-cover min-h-[400px]"
            />
          </div>

          {/* Product Info */}
          <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col">
            <h1 className="text-3xl md:text-4xl font-bold text-berry-900 mb-4">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center text-yellow-400">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current opacity-50" />
              </div>
              <span className="text-gray-500 font-medium">{product.rating} ({product.reviewsCount} تقييم)</span>
            </div>

            <div className="mb-8">
              <span className="text-4xl font-black text-berry-600">{product.price} ر.س</span>
              {product.originalPrice && (
                <span className="text-xl text-gray-400 line-through mr-4">{product.originalPrice} ر.س</span>
              )}
            </div>

            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              {product.description}
            </p>

            <div className="flex items-center gap-6 mb-8 border-y border-gray-100 py-6">
              <div className="flex items-center border-2 border-gray-200 rounded-full">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 text-xl font-bold hover:text-berry-600 transition"
                >-</button>
                <span className="px-4 font-bold text-lg">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 text-xl font-bold hover:text-berry-600 transition"
                >+</button>
              </div>
              <button 
                onClick={handleAddToCart}
                className="flex-grow bg-berry-600 hover:bg-berry-700 text-white flex items-center justify-center gap-3 py-4 rounded-full font-bold text-lg transition-all shadow-md hover:shadow-lg transform hover:-translate-y-1"
              >
                <ShoppingCart className="w-6 h-6" />
                إضافة للسلة
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-auto">
              <div className="flex flex-col items-center text-center p-4 bg-leaf/30 rounded-xl">
                <ShieldCheck className="w-8 h-8 text-berry-600 mb-2" />
                <span className="text-sm font-bold text-gray-800">جودة مضمونة</span>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-leaf/30 rounded-xl">
                <Truck className="w-8 h-8 text-berry-600 mb-2" />
                <span className="text-sm font-bold text-gray-800">شحن سريع</span>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-leaf/30 rounded-xl">
                <RefreshCw className="w-8 h-8 text-berry-600 mb-2" />
                <span className="text-sm font-bold text-gray-800">استرجاع مجاني</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

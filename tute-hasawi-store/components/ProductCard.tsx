'use client';

import Link from 'next/link';
import { ShoppingCart, Heart, Star } from 'lucide-react';
import { Product } from '../types';
import { useCartStore } from '../store/useCartStore';

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product);
    // Add toast notification logic here in a real app
    alert('تم إضافة المنتج للسلة');
  };

  return (
    <Link href={`/products/${product.id}`} className="group bg-white rounded-2xl overflow-hidden border border-leaf shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 block relative">
      {/* Badges */}
      <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
        {product.isOrganic && (
          <span className="bg-leaf text-berry-900 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
            عضوي
          </span>
        )}
        {product.badges.map((badge, idx) => (
          <span key={idx} className="bg-berry-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
            {badge}
          </span>
        ))}
      </div>

      <div className="absolute top-4 left-4 z-10">
        <button 
          onClick={(e) => { e.preventDefault(); /* toggle fav */ }}
          className="w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-white shadow-sm transition"
        >
          <Heart className="w-5 h-5" />
        </button>
      </div>

      <div className="relative aspect-square overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition"></div>
      </div>
      
      <div className="p-5">
        <div className="flex items-center gap-1 mb-2 text-yellow-400">
          <Star className="w-4 h-4 fill-current" />
          <span className="text-sm font-bold text-gray-700">{product.rating}</span>
          <span className="text-xs text-gray-400">({product.reviewsCount})</span>
        </div>
        
        <h3 className="text-lg font-bold text-berry-900 mb-2 line-clamp-1 group-hover:text-berry-600 transition">
          {product.name}
        </h3>
        
        <p className="text-gray-500 text-sm mb-4 line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xl font-black text-berry-600">{product.price} ر.س</span>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through">{product.originalPrice} ر.س</span>
            )}
          </div>
          <button 
            onClick={handleAddToCart}
            className="w-10 h-10 rounded-full bg-berry-50 hover:bg-berry-500 text-berry-600 hover:text-white flex items-center justify-center transition-colors shadow-sm"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </Link>
  );
}

'use client';

import { useState } from 'react';
import { products } from '../../data/products';
import ProductCard from '../../components/ProductCard';

export default function ProductsPage() {
  const [filter, setFilter] = useState('all');

  const filteredProducts = filter === 'all' 
    ? products 
    : products.filter(p => p.category === filter);

  return (
    <div className="bg-cream min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-berry-900 mb-4">جميع المنتجات</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">تصفح مجموعتنا الفاخرة من التوت الحساوي العضوي والمنتجات الطبيعية.</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {[
            { id: 'all', label: 'الكل' },
            { id: 'fresh', label: 'طازج' },
            { id: 'skincare', label: 'عناية بالبشرة' },
            { id: 'drinks', label: 'مشروبات' },
            { id: 'other', label: 'أخرى' }
          ].map(category => (
            <button
              key={category.id}
              onClick={() => setFilter(category.id)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                filter === category.id 
                  ? 'bg-berry-600 text-white shadow-md' 
                  : 'bg-white text-gray-600 hover:bg-berry-50 border border-gray-200'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            <p className="text-xl">لا توجد منتجات في هذا التصنيف حالياً.</p>
          </div>
        )}
      </div>
    </div>
  );
}

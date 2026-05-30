'use client';

import { useCartStore } from '../../store/useCartStore';
import Link from 'next/link';
import { Trash2, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function CartPage() {
  const { items, updateQuantity, removeItem, getCartTotal } = useCartStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] bg-cream flex flex-col items-center justify-center">
        <h2 className="text-3xl font-bold text-berry-900 mb-4">سلة المشتريات فارغة</h2>
        <p className="text-gray-500 mb-8">لم تقم بإضافة أي منتجات إلى سلتك بعد.</p>
        <Link href="/products" className="bg-berry-600 text-white px-8 py-3 rounded-full font-bold hover:bg-berry-700 transition">
          تسوق الآن
        </Link>
      </div>
    );
  }

  const subtotal = getCartTotal();
  const tax = subtotal * 0.15;
  const total = subtotal + tax;

  return (
    <div className="bg-cream min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-berry-900 mb-8">سلة المشتريات</h1>
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items */}
          <div className="w-full lg:w-2/3 space-y-4">
            {items.map((item) => (
              <div key={item.product.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                <img src={item.product.image} alt={item.product.name} className="w-24 h-24 object-cover rounded-xl" />
                
                <div className="flex-grow">
                  <h3 className="text-lg font-bold text-berry-900">{item.product.name}</h3>
                  <p className="text-berry-600 font-bold">{item.product.price} ر.س</p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-gray-200 rounded-lg">
                    <button 
                      onClick={() => updateQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                      className="px-3 py-1 hover:bg-gray-50 transition"
                    >-</button>
                    <span className="px-3 font-medium">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      className="px-3 py-1 hover:bg-gray-50 transition"
                    >+</button>
                  </div>
                  
                  <button 
                    onClick={() => removeItem(item.product.id)}
                    className="text-red-500 hover:bg-red-50 p-2 rounded-full transition"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="w-full lg:w-1/3">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
              <h3 className="text-xl font-bold text-berry-900 mb-6">ملخص الطلب</h3>
              
              <div className="space-y-4 mb-6 text-gray-600">
                <div className="flex justify-between">
                  <span>المجموع الفرعي</span>
                  <span className="font-bold">{subtotal.toFixed(2)} ر.س</span>
                </div>
                <div className="flex justify-between">
                  <span>الضريبة (15%)</span>
                  <span className="font-bold">{tax.toFixed(2)} ر.س</span>
                </div>
                <div className="flex justify-between">
                  <span>الشحن</span>
                  <span className="font-bold text-leaf">مجاني</span>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-4 mb-8">
                <div className="flex justify-between text-xl text-berry-900 font-black">
                  <span>الإجمالي</span>
                  <span>{total.toFixed(2)} ر.س</span>
                </div>
              </div>

              <Link href="/checkout" className="w-full bg-berry-600 hover:bg-berry-700 text-white flex items-center justify-center gap-2 py-4 rounded-xl font-bold text-lg transition-all shadow-md">
                إتمام الطلب
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

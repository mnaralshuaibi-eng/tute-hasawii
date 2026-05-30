'use client';

import { useCartStore } from '../../store/useCartStore';
import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function CheckoutPage() {
  const { items, getCartTotal, clearCart } = useCartStore();
  const [isSuccess, setIsSuccess] = useState(false);

  const subtotal = getCartTotal();
  const tax = subtotal * 0.15;
  const total = subtotal + tax;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Fake checkout process
    setTimeout(() => {
      clearCart();
      setIsSuccess(true);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="min-h-[70vh] bg-cream flex flex-col items-center justify-center px-4 text-center">
        <CheckCircle2 className="w-24 h-24 text-leaf mb-6" />
        <h2 className="text-4xl font-bold text-berry-900 mb-4">تم تأكيد طلبك بنجاح!</h2>
        <p className="text-xl text-gray-600 mb-8 max-w-lg">
          شكراً لتسوقك من التوت الحساوي. سنقوم بتجهيز طلبك بأسرع وقت ممكن. رقم الطلب الخاص بك هو #{Math.floor(Math.random() * 100000)}
        </p>
        <Link href="/" className="bg-berry-600 text-white px-8 py-4 rounded-full font-bold hover:bg-berry-700 transition shadow-lg">
          العودة للرئيسية
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-cream min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-berry-900 mb-8">إتمام الطلب</h1>
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Checkout Form */}
          <div className="w-full lg:w-2/3 bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-berry-900 mb-6">بيانات التوصيل</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">الاسم الأول</label>
                  <input required type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-berry-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">الاسم الأخير</label>
                  <input required type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-berry-500 outline-none" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">رقم الجوال</label>
                <input required type="tel" dir="ltr" placeholder="+966" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-berry-500 outline-none" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">المدينة</label>
                <select required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-berry-500 outline-none">
                  <option value="">اختر المدينة</option>
                  <option value="alhasa">الأحساء</option>
                  <option value="riyadh">الرياض</option>
                  <option value="jeddah">جدة</option>
                  <option value="dammam">الدمام</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">العنوان بالتفصيل</label>
                <textarea required rows={3} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-berry-500 outline-none"></textarea>
              </div>

              <h2 className="text-2xl font-bold text-berry-900 mt-10 mb-6 border-t pt-8">طريقة الدفع</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="border border-gray-200 p-4 rounded-xl flex items-center gap-3 cursor-pointer hover:border-berry-500 transition">
                  <input type="radio" name="payment" required className="text-berry-600 focus:ring-berry-500" />
                  <span className="font-medium">البطاقة الائتمانية / مدى</span>
                </label>
                <label className="border border-gray-200 p-4 rounded-xl flex items-center gap-3 cursor-pointer hover:border-berry-500 transition">
                  <input type="radio" name="payment" required className="text-berry-600 focus:ring-berry-500" />
                  <span className="font-medium">الدفع عند الاستلام</span>
                </label>
              </div>

              <div className="pt-8 mt-8 border-t">
                <button type="submit" className="w-full bg-berry-600 hover:bg-berry-700 text-white py-4 rounded-xl font-bold text-xl transition-all shadow-md transform hover:-translate-y-1">
                  تأكيد الطلب ودفع {total.toFixed(2)} ر.س
                </button>
              </div>
            </form>
          </div>

          {/* Order Summary Summary */}
          <div className="w-full lg:w-1/3">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 sticky top-24">
              <h3 className="text-xl font-bold text-berry-900 mb-6">المنتجات</h3>
              
              <div className="space-y-4 mb-6">
                {items.map(item => (
                  <div key={item.product.id} className="flex gap-4">
                    <img src={item.product.image} className="w-16 h-16 rounded-lg object-cover" />
                    <div className="flex-grow text-sm">
                      <p className="font-bold text-berry-900 line-clamp-1">{item.product.name}</p>
                      <p className="text-gray-500">الكمية: {item.quantity}</p>
                    </div>
                    <p className="font-bold text-berry-600">{item.product.price * item.quantity} ر.س</p>
                  </div>
                ))}
              </div>

              <div className="space-y-4 border-t pt-6 text-gray-600">
                <div className="flex justify-between">
                  <span>المجموع</span>
                  <span className="font-bold">{subtotal.toFixed(2)} ر.س</span>
                </div>
                <div className="flex justify-between">
                  <span>الضريبة (15%)</span>
                  <span className="font-bold">{tax.toFixed(2)} ر.س</span>
                </div>
                <div className="flex justify-between text-xl text-berry-900 font-black border-t pt-4">
                  <span>الإجمالي</span>
                  <span>{total.toFixed(2)} ر.س</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-berry-900 text-cream pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="text-3xl">🍒</span> التوت الحساوي
            </h3>
            <p className="text-berry-100 text-sm leading-relaxed">
              نقدم لكم أجود أنواع التوت الحساوي العضوي والمنتجات الطبيعية المشتقة منه، من مزارع الأحساء مباشرة إليكم.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">روابط سريعة</h4>
            <ul className="space-y-2 text-berry-100 text-sm">
              <li><a href="/" className="hover:text-white transition">الرئيسية</a></li>
              <li><a href="/products" className="hover:text-white transition">تسوق الآن</a></li>
              <li><a href="/about" className="hover:text-white transition">عن الأحساء</a></li>
              <li><a href="/faq" className="hover:text-white transition">الأسئلة الشائعة</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">المنتجات</h4>
            <ul className="space-y-2 text-berry-100 text-sm">
              <li><a href="/products?category=fresh" className="hover:text-white transition">توت طازج</a></li>
              <li><a href="/products?category=skincare" className="hover:text-white transition">عناية بالبشرة</a></li>
              <li><a href="/products?category=drinks" className="hover:text-white transition">مشروبات عضوية</a></li>
              <li><a href="/products?category=other" className="hover:text-white transition">مربى ومنتجات أخرى</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">تواصل معنا</h4>
            <ul className="space-y-2 text-berry-100 text-sm">
              <li>info@tute-hasawi.com</li>
              <li>+966 50 123 4567</li>
              <li>الأحساء، المملكة العربية السعودية</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-berry-600 pt-8 text-center text-berry-100 text-sm flex flex-col md:flex-row justify-between items-center">
          <p>© {new Date().getFullYear()} التوت الحساوي. جميع الحقوق محفوظة.</p>
          <div className="mt-4 md:mt-0 flex gap-4">
            <span className="opacity-50 hover:opacity-100 cursor-pointer">Instagram</span>
            <span className="opacity-50 hover:opacity-100 cursor-pointer">Twitter</span>
            <span className="opacity-50 hover:opacity-100 cursor-pointer">TikTok</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

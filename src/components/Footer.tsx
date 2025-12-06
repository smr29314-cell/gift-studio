import { Link } from "react-router-dom";
import { Gift, Phone, Mail, MapPin, Instagram, Send } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background mt-20">
      <div className="container mx-auto py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-gold-light flex items-center justify-center">
                <Gift className="w-6 h-6 text-foreground" />
              </div>
              <span className="text-xl font-bold">هدایای سازمانی</span>
            </div>
            <p className="text-background/70 leading-relaxed">
              ارائه دهنده بهترین هدایای تبلیغاتی و سازمانی با کیفیت بالا و قیمت مناسب برای کسب‌وکارهای ایرانی
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">دسترسی سریع</h4>
            <nav className="flex flex-col gap-3">
              <Link to="/products" className="text-background/70 hover:text-primary transition-colors">
                محصولات
              </Link>
              <Link to="/bulk-order" className="text-background/70 hover:text-primary transition-colors">
                سفارش سازمانی
              </Link>
              <Link to="/customizer" className="text-background/70 hover:text-primary transition-colors">
                طراحی محصول
              </Link>
              <Link to="/account" className="text-background/70 hover:text-primary transition-colors">
                حساب کاربری
              </Link>
            </nav>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-lg font-bold mb-6">دسته‌بندی‌ها</h4>
            <nav className="flex flex-col gap-3">
              <Link to="/products?category=corporate" className="text-background/70 hover:text-primary transition-colors">
                هدایای سازمانی
              </Link>
              <Link to="/products?category=promotional" className="text-background/70 hover:text-primary transition-colors">
                هدایای تبلیغاتی
              </Link>
              <Link to="/products?category=office" className="text-background/70 hover:text-primary transition-colors">
                پکیج‌های اداری
              </Link>
              <Link to="/products?category=seasonal" className="text-background/70 hover:text-primary transition-colors">
                هدایای فصلی
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-6">تماس با ما</h4>
            <div className="flex flex-col gap-4">
              <a href="tel:02112345678" className="flex items-center gap-3 text-background/70 hover:text-primary transition-colors">
                <Phone className="w-5 h-5" />
                ۰۲۱-۱۲۳۴۵۶۷۸
              </a>
              <a href="mailto:info@gifts.ir" className="flex items-center gap-3 text-background/70 hover:text-primary transition-colors">
                <Mail className="w-5 h-5" />
                info@gifts.ir
              </a>
              <div className="flex items-center gap-3 text-background/70">
                <MapPin className="w-5 h-5 flex-shrink-0" />
                تهران، خیابان ولیعصر
              </div>
              <div className="flex items-center gap-4 mt-4">
                <a href="#" className="w-10 h-10 rounded-xl bg-background/10 flex items-center justify-center hover:bg-primary transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-xl bg-background/10 flex items-center justify-center hover:bg-primary transition-colors">
                  <Send className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-8 text-center text-background/50">
          <p>تمامی حقوق این وبسایت محفوظ است © ۱۴۰۳</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

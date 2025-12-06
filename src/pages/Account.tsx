import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Package, MapPin, Heart, Settings, LogOut, ChevronLeft, User } from "lucide-react";

const tabs = [
  { id: "orders", label: "سفارش‌ها", icon: Package },
  { id: "addresses", label: "آدرس‌ها", icon: MapPin },
  { id: "wishlist", label: "علاقه‌مندی‌ها", icon: Heart },
  { id: "settings", label: "تنظیمات", icon: Settings },
];

const sampleOrders = [
  {
    id: "ORD-001",
    date: "۱۴۰۳/۰۹/۱۵",
    status: "تحویل داده شده",
    total: 1450000,
    items: [
      { name: "خودکار فلزی لوکس", quantity: 2, price: 450000 },
      { name: "دفترچه یادداشت چرمی", quantity: 1, price: 320000 },
    ],
  },
  {
    id: "ORD-002",
    date: "۱۴۰۳/۰۹/۱۰",
    status: "در حال ارسال",
    total: 850000,
    items: [{ name: "تندیس کریستال", quantity: 1, price: 850000 }],
  },
];

const sampleAddresses = [
  {
    id: "1",
    title: "منزل",
    address: "تهران، خیابان ولیعصر، پلاک ۱۲۳، واحد ۴",
    phone: "۰۹۱۲۳۴۵۶۷۸۹",
    isDefault: true,
  },
  {
    id: "2",
    title: "محل کار",
    address: "تهران، خیابان آفریقا، ساختمان پارسیان، طبقه ۵",
    phone: "۰۲۱۱۲۳۴۵۶۷۸",
    isDefault: false,
  },
];

const sampleWishlist = [
  { id: "1", name: "خودکار فلزی لوکس", price: 450000, image: "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=300" },
  { id: "4", name: "کیف اداری چرم", price: 2500000, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300" },
];

const Account = () => {
  const [activeTab, setActiveTab] = useState("orders");

  const formatPrice = (price: number) => new Intl.NumberFormat("fa-IR").format(price);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="py-8">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <aside className="lg:col-span-1">
              <div className="card-glass">
                {/* User Info */}
                <div className="flex items-center gap-4 mb-6 pb-6 border-b border-border">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">کاربر مهمان</h3>
                    <p className="text-sm text-muted-foreground">user@example.com</p>
                  </div>
                </div>

                {/* Navigation */}
                <nav className="space-y-2">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center justify-between p-3 rounded-xl transition-colors ${
                        activeTab === tab.id
                          ? "bg-primary text-primary-foreground"
                          : "hover:bg-muted"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <tab.icon className="w-5 h-5" />
                        {tab.label}
                      </div>
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                  ))}
                  <button className="w-full flex items-center gap-3 p-3 rounded-xl text-destructive hover:bg-destructive/10 transition-colors">
                    <LogOut className="w-5 h-5" />
                    خروج از حساب
                  </button>
                </nav>
              </div>
            </aside>

            {/* Content */}
            <div className="lg:col-span-3">
              {/* Orders */}
              {activeTab === "orders" && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-foreground">سفارش‌های من</h2>
                  {sampleOrders.map((order) => (
                    <div key={order.id} className="card-glass">
                      <div className="flex items-center justify-between mb-4 pb-4 border-b border-border">
                        <div>
                          <span className="text-sm text-muted-foreground">شماره سفارش:</span>
                          <span className="font-medium text-foreground mr-2">{order.id}</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-sm text-muted-foreground">{order.date}</span>
                          <span className={`px-3 py-1 rounded-full text-sm ${
                            order.status === "تحویل داده شده"
                              ? "bg-green-100 text-green-700"
                              : "bg-blue-100 text-blue-700"
                          }`}>
                            {order.status}
                          </span>
                        </div>
                      </div>
                      <div className="space-y-3">
                        {order.items.map((item, index) => (
                          <div key={index} className="flex justify-between text-sm">
                            <span className="text-muted-foreground">
                              {item.name} × {item.quantity}
                            </span>
                            <span className="text-foreground">{formatPrice(item.price)} تومان</span>
                          </div>
                        ))}
                      </div>
                      <div className="flex justify-between items-center mt-4 pt-4 border-t border-border">
                        <span className="font-semibold text-foreground">جمع کل:</span>
                        <span className="text-lg font-bold text-primary">
                          {formatPrice(order.total)} تومان
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Addresses */}
              {activeTab === "addresses" && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-foreground">آدرس‌های من</h2>
                    <Button className="btn-gold">افزودن آدرس جدید</Button>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    {sampleAddresses.map((address) => (
                      <div key={address.id} className="card-glass relative">
                        {address.isDefault && (
                          <span className="absolute top-4 left-4 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
                            پیش‌فرض
                          </span>
                        )}
                        <h3 className="font-semibold text-foreground mb-2">{address.title}</h3>
                        <p className="text-muted-foreground mb-2">{address.address}</p>
                        <p className="text-sm text-muted-foreground">{address.phone}</p>
                        <div className="flex gap-2 mt-4">
                          <Button variant="outline" size="sm">ویرایش</Button>
                          <Button variant="ghost" size="sm" className="text-destructive">حذف</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Wishlist */}
              {activeTab === "wishlist" && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-foreground">علاقه‌مندی‌ها</h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    {sampleWishlist.map((item) => (
                      <div key={item.id} className="card-glass flex gap-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-24 h-24 rounded-xl object-cover"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-foreground mb-2">{item.name}</h3>
                          <p className="text-primary font-medium">{formatPrice(item.price)} تومان</p>
                          <div className="flex gap-2 mt-3">
                            <Button size="sm" className="btn-gold">افزودن به سبد</Button>
                            <Button variant="ghost" size="sm" className="text-destructive">حذف</Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Settings */}
              {activeTab === "settings" && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-foreground">تنظیمات حساب</h2>
                  <div className="card-glass max-w-lg space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        نام و نام خانوادگی
                      </label>
                      <Input className="input-glass" defaultValue="کاربر مهمان" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        ایمیل
                      </label>
                      <Input className="input-glass" type="email" defaultValue="user@example.com" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        شماره موبایل
                      </label>
                      <Input className="input-glass" type="tel" defaultValue="۰۹۱۲۳۴۵۶۷۸۹" />
                    </div>
                    <Button className="btn-gold">ذخیره تغییرات</Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Account;

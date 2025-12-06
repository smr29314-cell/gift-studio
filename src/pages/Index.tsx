import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import CategoryCard from "@/components/CategoryCard";
import ProductCard from "@/components/ProductCard";
import { ArrowLeft, Truck, Shield, Headphones, Palette } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const categories = [
  {
    name: "هدایای سازمانی",
    description: "هدایای لوکس برای مدیران و همکاران",
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800",
    href: "/products?category=corporate",
    productCount: 120,
  },
  {
    name: "هدایای تبلیغاتی",
    description: "محصولات تبلیغاتی با لوگوی شما",
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800",
    href: "/products?category=promotional",
    productCount: 85,
  },
  {
    name: "پکیج‌های اداری",
    description: "ست‌های کامل برای محیط کار",
    image: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=800",
    href: "/products?category=office",
    productCount: 45,
  },
  {
    name: "هدایای فصلی",
    description: "هدایای ویژه مناسبت‌ها",
    image: "https://images.unsplash.com/photo-1512909006721-3d6018887383?w=800",
    href: "/products?category=seasonal",
    productCount: 60,
  },
];

const featuredProducts = [
  {
    id: "1",
    name: "خودکار فلزی لوکس با جعبه چرمی",
    price: 450000,
    originalPrice: 520000,
    image: "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=600",
    category: "هدایای سازمانی",
    isCustomizable: true,
  },
  {
    id: "2",
    name: "دفترچه یادداشت چرمی A5",
    price: 320000,
    image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=600",
    category: "لوازم تحریر",
    isCustomizable: true,
  },
  {
    id: "3",
    name: "ماگ سرامیکی با چاپ لوگو",
    price: 180000,
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600",
    category: "هدایای تبلیغاتی",
    isCustomizable: true,
  },
  {
    id: "4",
    name: "کیف اداری چرم طبیعی",
    price: 2500000,
    originalPrice: 2800000,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600",
    category: "هدایای سازمانی",
    isCustomizable: false,
  },
  {
    id: "5",
    name: "تندیس کریستال با حکاکی لیزری",
    price: 850000,
    image: "https://images.unsplash.com/photo-1578269174936-2709b6aeb913?w=600",
    category: "جوایز",
    isCustomizable: true,
  },
  {
    id: "6",
    name: "ساعت رومیزی کلاسیک",
    price: 680000,
    image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=600",
    category: "لوازم اداری",
    isCustomizable: false,
  },
  {
    id: "7",
    name: "پاوربانک ۱۰۰۰۰ با لوگو",
    price: 420000,
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600",
    category: "هدایای تبلیغاتی",
    isCustomizable: true,
  },
  {
    id: "8",
    name: "ست مدیریتی سه تکه",
    price: 1200000,
    image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600",
    category: "پکیج‌های اداری",
    isCustomizable: true,
  },
];

const features = [
  {
    icon: Truck,
    title: "ارسال سریع",
    description: "ارسال به سراسر کشور در کمترین زمان",
  },
  {
    icon: Shield,
    title: "ضمانت کیفیت",
    description: "تضمین کیفیت تمامی محصولات",
  },
  {
    icon: Headphones,
    title: "پشتیبانی ۲۴/۷",
    description: "پاسخگویی به سوالات شما در هر زمان",
  },
  {
    icon: Palette,
    title: "سفارشی‌سازی",
    description: "امکان حکاکی لوگو روی محصولات",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        <HeroSection />

        {/* Features */}
        <section className="py-16 border-b border-border/50">
          <div className="container mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="text-center p-6 rounded-2xl hover:bg-muted/50 transition-colors">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center">
                    <feature.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-20">
          <div className="container mx-auto">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-2">دسته‌بندی محصولات</h2>
                <p className="text-muted-foreground">بهترین هدایا را برای هر مناسبتی پیدا کنید</p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((category, index) => (
                <CategoryCard key={index} {...category} />
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-2">پرفروش‌ترین محصولات</h2>
                <p className="text-muted-foreground">محبوب‌ترین هدایای ما در میان مشتریان</p>
              </div>
              <Link to="/products">
                <Button variant="ghost" className="gap-2 text-primary">
                  مشاهده همه
                  <ArrowLeft className="w-4 h-4" />
                </Button>
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-foreground to-foreground/90 p-12 md:p-20">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(var(--gold)/0.2),transparent_50%)]" />
              <div className="relative z-10 max-w-2xl">
                <h2 className="text-3xl md:text-4xl font-bold text-background mb-6">
                  سفارش سازمانی با تخفیف ویژه
                </h2>
                <p className="text-background/70 text-lg mb-8">
                  برای سفارش‌های بیش از ۱۰۰ عدد، تخفیف‌های ویژه دریافت کنید. 
                  تیم ما آماده مشاوره و کمک به شما برای انتخاب بهترین هدایا است.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link to="/bulk-order">
                    <Button className="btn-gold h-14 px-8 text-lg rounded-xl">
                      ثبت سفارش سازمانی
                    </Button>
                  </Link>
                  <Link to="/customizer">
                    <Button variant="outline" className="h-14 px-8 text-lg rounded-xl border-background/30 text-background hover:bg-background/10">
                      طراحی محصول
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;

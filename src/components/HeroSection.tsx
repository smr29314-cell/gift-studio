import { Link } from "react-router-dom";
import { ArrowLeft, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="relative min-h-[80vh] flex items-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-muted via-background to-turquoise-light opacity-50" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(var(--gold)/0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,hsl(var(--turquoise)/0.1),transparent_50%)]" />

      {/* Decorative Elements */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "-3s" }} />

      <div className="container mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 animate-fade-up">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              هدایای خاص برای لحظات خاص
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              هدایای سازمانی
              <span className="text-gradient-gold block mt-2">با کیفیت برتر</span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
              مجموعه‌ای بی‌نظیر از هدایای تبلیغاتی و سازمانی برای تقویت برند شما. 
              از خودکار تا جوایز لوکس، همه با امکان حکاکی لوگو
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/products">
                <Button className="btn-gold h-14 px-8 text-lg rounded-xl gap-2">
                  مشاهده محصولات
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/bulk-order">
                <Button variant="outline" className="btn-outline-gold h-14 px-8 text-lg rounded-xl">
                  سفارش سازمانی
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-8 border-t border-border/50">
              <div>
                <div className="text-3xl font-bold text-foreground">+۵۰۰</div>
                <div className="text-sm text-muted-foreground">محصول متنوع</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-foreground">+۱۰۰۰</div>
                <div className="text-sm text-muted-foreground">مشتری راضی</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-foreground">۲۴h</div>
                <div className="text-sm text-muted-foreground">تحویل سریع</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative hidden lg:block">
            <div className="relative w-full aspect-square">
              {/* Glass Cards */}
              <div className="absolute top-0 right-0 w-64 h-64 card-glass animate-float p-4">
                <img 
                  src="https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=400"
                  alt="هدیه سازمانی"
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
              <div className="absolute bottom-0 left-0 w-72 h-72 card-glass animate-float p-4" style={{ animationDelay: "-2s" }}>
                <img 
                  src="https://images.unsplash.com/photo-1589118949245-7d38baf380d6?w=400"
                  alt="خودکار تبلیغاتی"
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
              <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-48 h-48 card-glass animate-float p-4" style={{ animationDelay: "-4s" }}>
                <img 
                  src="https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=400"
                  alt="جعبه هدیه"
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

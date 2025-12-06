import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Heart, Share2, Truck, Shield, Star, Minus, Plus, Check } from "lucide-react";
import { toast } from "sonner";

const productData = {
  id: "1",
  name: "خودکار فلزی لوکس با جعبه چرمی",
  price: 450000,
  originalPrice: 520000,
  images: [
    "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=800",
    "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800",
    "https://images.unsplash.com/photo-1589118949245-7d38baf380d6?w=800",
  ],
  category: "هدایای سازمانی",
  description: "خودکار فلزی لوکس با بدنه آلومینیومی و روکش نیکل. این خودکار با جعبه چرمی شیک عرضه می‌شود و گزینه‌ای عالی برای هدیه‌دهی به مدیران و همکاران است. امکان حکاکی لوگوی شرکت شما روی بدنه خودکار وجود دارد.",
  features: [
    "بدنه فلزی آلومینیومی",
    "روکش نیکل براق",
    "جعبه چرمی شیک",
    "امکان حکاکی لوگو",
    "جوهر آبی با کیفیت بالا",
  ],
  isCustomizable: true,
  rating: 4.8,
  reviewCount: 124,
  inStock: true,
  deliveryTime: "۳ تا ۵ روز کاری",
};

const relatedProducts = [
  { id: "2", name: "دفترچه یادداشت چرمی A5", price: 320000, image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=600", category: "لوازم تحریر", isCustomizable: true },
  { id: "8", name: "ست مدیریتی سه تکه", price: 1200000, image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600", category: "پکیج‌های اداری", isCustomizable: true },
  { id: "11", name: "کیف پول مردانه چرم", price: 750000, image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600", category: "هدایای سازمانی", isCustomizable: false },
  { id: "5", name: "تندیس کریستال با حکاکی لیزری", price: 850000, image: "https://images.unsplash.com/photo-1578269174936-2709b6aeb913?w=600", category: "جوایز", isCustomizable: true },
];

const ProductDetail = () => {
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const formatPrice = (price: number) => new Intl.NumberFormat("fa-IR").format(price);

  const handleAddToCart = () => {
    toast.success("محصول به سبد خرید اضافه شد");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="py-8">
        <div className="container mx-auto">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
            <Link to="/" className="hover:text-primary">خانه</Link>
            <span>/</span>
            <Link to="/products" className="hover:text-primary">محصولات</Link>
            <span>/</span>
            <span className="text-foreground">{productData.name}</span>
          </nav>

          {/* Product Main */}
          <div className="grid lg:grid-cols-2 gap-12 mb-20">
            {/* Images */}
            <div className="space-y-4">
              <div className="aspect-square rounded-2xl overflow-hidden bg-muted">
                <img
                  src={productData.images[selectedImage]}
                  alt={productData.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid grid-cols-4 gap-4">
                {productData.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square rounded-xl overflow-hidden border-2 transition-colors ${
                      selectedImage === index ? "border-primary" : "border-transparent"
                    }`}
                  >
                    <img src={image} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Info */}
            <div className="space-y-6">
              <div>
                <span className="text-sm text-primary font-medium">{productData.category}</span>
                <h1 className="text-3xl font-bold text-foreground mt-2">{productData.name}</h1>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(productData.rating)
                          ? "fill-primary text-primary"
                          : "text-muted"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {productData.rating} ({productData.reviewCount} نظر)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-4">
                <span className="text-3xl font-bold text-primary">
                  {formatPrice(productData.price)} تومان
                </span>
                {productData.originalPrice && (
                  <span className="text-xl text-muted-foreground line-through">
                    {formatPrice(productData.originalPrice)} تومان
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-muted-foreground leading-relaxed">{productData.description}</p>

              {/* Features */}
              <div className="space-y-3">
                <h3 className="font-semibold text-foreground">ویژگی‌ها:</h3>
                <ul className="space-y-2">
                  {productData.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2 text-muted-foreground">
                      <Check className="w-4 h-4 text-secondary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quantity & Add to Cart */}
              <div className="flex items-center gap-4 pt-4">
                <div className="flex items-center gap-3 bg-muted rounded-xl p-2">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-lg bg-background flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 rounded-lg bg-background flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <Button className="btn-gold flex-1 h-14 text-lg rounded-xl gap-2" onClick={handleAddToCart}>
                  <ShoppingCart className="w-5 h-5" />
                  افزودن به سبد خرید
                </Button>

                <Button variant="outline" size="icon" className="h-14 w-14 rounded-xl">
                  <Heart className="w-5 h-5" />
                </Button>

                <Button variant="outline" size="icon" className="h-14 w-14 rounded-xl">
                  <Share2 className="w-5 h-5" />
                </Button>
              </div>

              {/* Customization CTA */}
              {productData.isCustomizable && (
                <Link to="/customizer" className="block">
                  <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 hover:bg-primary/20 transition-colors">
                    <p className="text-primary font-medium">
                      این محصول قابل سفارشی‌سازی است! برای افزودن لوگو کلیک کنید
                    </p>
                  </div>
                </Link>
              )}

              {/* Delivery Info */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center">
                    <Truck className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">ارسال سریع</p>
                    <p className="text-sm text-muted-foreground">{productData.deliveryTime}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center">
                    <Shield className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">ضمانت کیفیت</p>
                    <p className="text-sm text-muted-foreground">۷ روز ضمانت بازگشت</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-8">محصولات مرتبط</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductDetail;

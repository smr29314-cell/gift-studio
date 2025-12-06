import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Filter, Grid3X3, LayoutList, X } from "lucide-react";

const allProducts = [
  { id: "1", name: "خودکار فلزی لوکس با جعبه چرمی", price: 450000, originalPrice: 520000, image: "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=600", category: "هدایای سازمانی", isCustomizable: true },
  { id: "2", name: "دفترچه یادداشت چرمی A5", price: 320000, image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=600", category: "لوازم تحریر", isCustomizable: true },
  { id: "3", name: "ماگ سرامیکی با چاپ لوگو", price: 180000, image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600", category: "هدایای تبلیغاتی", isCustomizable: true },
  { id: "4", name: "کیف اداری چرم طبیعی", price: 2500000, originalPrice: 2800000, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600", category: "هدایای سازمانی", isCustomizable: false },
  { id: "5", name: "تندیس کریستال با حکاکی لیزری", price: 850000, image: "https://images.unsplash.com/photo-1578269174936-2709b6aeb913?w=600", category: "جوایز", isCustomizable: true },
  { id: "6", name: "ساعت رومیزی کلاسیک", price: 680000, image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=600", category: "لوازم اداری", isCustomizable: false },
  { id: "7", name: "پاوربانک ۱۰۰۰۰ با لوگو", price: 420000, image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600", category: "هدایای تبلیغاتی", isCustomizable: true },
  { id: "8", name: "ست مدیریتی سه تکه", price: 1200000, image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600", category: "پکیج‌های اداری", isCustomizable: true },
  { id: "9", name: "فلش مموری چوبی ۳۲GB", price: 280000, image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600", category: "هدایای تبلیغاتی", isCustomizable: true },
  { id: "10", name: "جاکلیدی چرمی", price: 95000, image: "https://images.unsplash.com/photo-1622434641406-a158123450f9?w=600", category: "هدایای تبلیغاتی", isCustomizable: true },
  { id: "11", name: "کیف پول مردانه چرم", price: 750000, image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600", category: "هدایای سازمانی", isCustomizable: false },
  { id: "12", name: "آباژور رومیزی مدرن", price: 920000, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600", category: "لوازم اداری", isCustomizable: false },
];

const categories = ["همه", "هدایای سازمانی", "هدایای تبلیغاتی", "لوازم تحریر", "لوازم اداری", "پکیج‌های اداری", "جوایز"];
const sortOptions = [
  { value: "newest", label: "جدیدترین" },
  { value: "price-asc", label: "ارزان‌ترین" },
  { value: "price-desc", label: "گران‌ترین" },
  { value: "popular", label: "پرفروش‌ترین" },
];

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState("همه");
  const [priceRange, setPriceRange] = useState([0, 3000000]);
  const [sortBy, setSortBy] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);
  const [gridView, setGridView] = useState(true);

  const filteredProducts = allProducts.filter((product) => {
    const categoryMatch = selectedCategory === "همه" || product.category === selectedCategory;
    const priceMatch = product.price >= priceRange[0] && product.price <= priceRange[1];
    return categoryMatch && priceMatch;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-asc":
        return a.price - b.price;
      case "price-desc":
        return b.price - a.price;
      default:
        return 0;
    }
  });

  const formatPrice = (price: number) => new Intl.NumberFormat("fa-IR").format(price);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="py-8">
        <div className="container mx-auto">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">محصولات</h1>
            <p className="text-muted-foreground">مجموعه کامل هدایای سازمانی و تبلیغاتی</p>
          </div>

          <div className="flex gap-8">
            {/* Filters Sidebar - Desktop */}
            <aside className="hidden lg:block w-72 flex-shrink-0">
              <div className="card-glass sticky top-24">
                <h3 className="font-semibold text-foreground mb-6">فیلترها</h3>

                {/* Categories */}
                <div className="mb-8">
                  <h4 className="text-sm font-medium text-foreground mb-3">دسته‌بندی</h4>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                          selectedCategory === cat
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground hover:bg-muted/80"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="mb-8">
                  <h4 className="text-sm font-medium text-foreground mb-3">محدوده قیمت</h4>
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    max={3000000}
                    min={0}
                    step={50000}
                    className="mb-4"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>{formatPrice(priceRange[0])} تومان</span>
                    <span>{formatPrice(priceRange[1])} تومان</span>
                  </div>
                </div>

                {/* Customizable Filter */}
                <div>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" className="w-5 h-5 rounded border-border accent-primary" />
                    <span className="text-sm text-foreground">فقط قابل سفارشی‌سازی</span>
                  </label>
                </div>
              </div>
            </aside>

            {/* Products Grid */}
            <div className="flex-1">
              {/* Toolbar */}
              <div className="flex items-center justify-between mb-6 gap-4">
                <div className="flex items-center gap-4">
                  <Button
                    variant="outline"
                    className="lg:hidden gap-2"
                    onClick={() => setShowFilters(true)}
                  >
                    <Filter className="w-4 h-4" />
                    فیلترها
                  </Button>
                  <span className="text-sm text-muted-foreground">
                    {sortedProducts.length} محصول
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  {/* Sort */}
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="input-glass text-sm"
                  >
                    {sortOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>

                  {/* View Toggle */}
                  <div className="hidden sm:flex items-center gap-1 p-1 bg-muted rounded-lg">
                    <button
                      onClick={() => setGridView(true)}
                      className={`p-2 rounded-md transition-colors ${
                        gridView ? "bg-background shadow-sm" : ""
                      }`}
                    >
                      <Grid3X3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setGridView(false)}
                      className={`p-2 rounded-md transition-colors ${
                        !gridView ? "bg-background shadow-sm" : ""
                      }`}
                    >
                      <LayoutList className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Products */}
              <div
                className={`grid gap-6 ${
                  gridView
                    ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"
                    : "grid-cols-1"
                }`}
              >
                {sortedProducts.map((product) => (
                  <ProductCard key={product.id} {...product} />
                ))}
              </div>

              {sortedProducts.length === 0 && (
                <div className="text-center py-20">
                  <p className="text-muted-foreground">محصولی با این فیلترها یافت نشد</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Filters Modal */}
      {showFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-foreground/50" onClick={() => setShowFilters(false)} />
          <div className="absolute inset-y-0 right-0 w-full max-w-sm bg-background p-6 overflow-y-auto animate-slide-in-right">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold">فیلترها</h3>
              <Button variant="ghost" size="icon" onClick={() => setShowFilters(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Categories */}
            <div className="mb-8">
              <h4 className="text-sm font-medium text-foreground mb-3">دسته‌بندی</h4>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                      selectedCategory === cat
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="mb-8">
              <h4 className="text-sm font-medium text-foreground mb-3">محدوده قیمت</h4>
              <Slider
                value={priceRange}
                onValueChange={setPriceRange}
                max={3000000}
                min={0}
                step={50000}
                className="mb-4"
              />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>{formatPrice(priceRange[0])} تومان</span>
                <span>{formatPrice(priceRange[1])} تومان</span>
              </div>
            </div>

            <Button className="w-full btn-gold" onClick={() => setShowFilters(false)}>
              اعمال فیلترها
            </Button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Products;

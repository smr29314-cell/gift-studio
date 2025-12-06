import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Upload, Building2, Package, Users, CheckCircle } from "lucide-react";
import { toast } from "sonner";

const benefits = [
  {
    icon: Package,
    title: "تخفیف ویژه",
    description: "تخفیف‌های ۱۰ تا ۳۰ درصدی برای سفارش‌های عمده",
  },
  {
    icon: Building2,
    title: "سفارشی‌سازی کامل",
    description: "حکاکی لوگو و بسته‌بندی اختصاصی",
  },
  {
    icon: Users,
    title: "مشاوره رایگان",
    description: "کمک در انتخاب بهترین هدایا برای سازمان شما",
  },
];

const BulkOrder = () => {
  const [formData, setFormData] = useState({
    companyName: "",
    contactName: "",
    email: "",
    phone: "",
    quantity: "",
    productType: "",
    description: "",
    logoFile: null as File | null,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData((prev) => ({ ...prev, logoFile: e.target.files![0] }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("درخواست شما با موفقیت ثبت شد. به زودی با شما تماس می‌گیریم.");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="py-12">
        <div className="container mx-auto">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h1 className="text-4xl font-bold text-foreground mb-4">سفارش سازمانی</h1>
            <p className="text-lg text-muted-foreground">
              برای سفارش‌های بیش از ۱۰۰ عدد، تخفیف‌های ویژه دریافت کنید. 
              فرم زیر را تکمیل کنید تا کارشناسان ما با شما تماس بگیرند.
            </p>
          </div>

          {/* Benefits */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {benefits.map((benefit, index) => (
              <div key={index} className="card-glass text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <benefit.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="max-w-2xl mx-auto">
            <form onSubmit={handleSubmit} className="card-glass space-y-6">
              <h2 className="text-2xl font-bold text-foreground mb-6">فرم درخواست سفارش</h2>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    نام شرکت / سازمان *
                  </label>
                  <Input
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    className="input-glass"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    نام و نام خانوادگی *
                  </label>
                  <Input
                    name="contactName"
                    value={formData.contactName}
                    onChange={handleInputChange}
                    className="input-glass"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    ایمیل *
                  </label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="input-glass"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    شماره تماس *
                  </label>
                  <Input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="input-glass"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    تعداد تقریبی *
                  </label>
                  <select
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleInputChange}
                    className="w-full input-glass"
                    required
                  >
                    <option value="">انتخاب کنید</option>
                    <option value="100-500">۱۰۰ تا ۵۰۰ عدد</option>
                    <option value="500-1000">۵۰۰ تا ۱۰۰۰ عدد</option>
                    <option value="1000-5000">۱۰۰۰ تا ۵۰۰۰ عدد</option>
                    <option value="5000+">بیش از ۵۰۰۰ عدد</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    نوع محصول
                  </label>
                  <select
                    name="productType"
                    value={formData.productType}
                    onChange={handleInputChange}
                    className="w-full input-glass"
                  >
                    <option value="">انتخاب کنید</option>
                    <option value="pen">خودکار و لوازم تحریر</option>
                    <option value="notebook">دفترچه و سررسید</option>
                    <option value="mug">ماگ و لیوان</option>
                    <option value="bag">کیف و ساک</option>
                    <option value="tech">گجت‌های تکنولوژی</option>
                    <option value="award">تندیس و جایزه</option>
                    <option value="other">سایر</option>
                  </select>
                </div>
              </div>

              {/* Logo Upload */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  آپلود لوگو (اختیاری)
                </label>
                <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/50 transition-colors">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                    id="logo-upload"
                  />
                  <label htmlFor="logo-upload" className="cursor-pointer">
                    {formData.logoFile ? (
                      <div className="flex items-center justify-center gap-2 text-primary">
                        <CheckCircle className="w-5 h-5" />
                        <span>{formData.logoFile.name}</span>
                      </div>
                    ) : (
                      <>
                        <Upload className="w-10 h-10 mx-auto mb-3 text-muted-foreground" />
                        <p className="text-muted-foreground">
                          برای آپلود کلیک کنید یا فایل را بکشید
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          PNG، JPG یا SVG (حداکثر ۵MB)
                        </p>
                      </>
                    )}
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  توضیحات تکمیلی
                </label>
                <Textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  className="input-glass min-h-[120px]"
                  placeholder="نیازمندی‌ها و توضیحات بیشتر..."
                />
              </div>

              <Button type="submit" className="w-full btn-gold h-14 text-lg rounded-xl">
                ثبت درخواست
              </Button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BulkOrder;

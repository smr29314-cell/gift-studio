import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Check, CreditCard, Truck, MapPin } from "lucide-react";
import { toast } from "sonner";

const steps = [
  { id: 1, name: "آدرس", icon: MapPin },
  { id: 2, name: "ارسال", icon: Truck },
  { id: 3, name: "پرداخت", icon: CreditCard },
];

const shippingMethods = [
  { id: "standard", name: "ارسال معمولی", price: 50000, time: "۵ تا ۷ روز کاری" },
  { id: "express", name: "ارسال سریع", price: 100000, time: "۲ تا ۳ روز کاری" },
  { id: "same-day", name: "تحویل همان روز", price: 200000, time: "تهران - همان روز" },
];

const Checkout = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    province: "",
    city: "",
    address: "",
    postalCode: "",
    notes: "",
    shippingMethod: "standard",
  });

  const formatPrice = (price: number) => new Intl.NumberFormat("fa-IR").format(price);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    toast.success("سفارش شما با موفقیت ثبت شد!");
  };

  const subtotal = 1220000;
  const selectedShipping = shippingMethods.find((m) => m.id === formData.shippingMethod);
  const total = subtotal + (selectedShipping?.price || 0);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="py-8">
        <div className="container mx-auto">
          {/* Steps */}
          <div className="flex items-center justify-center mb-12">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                      currentStep >= step.id
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {currentStep > step.id ? (
                      <Check className="w-6 h-6" />
                    ) : (
                      <step.icon className="w-5 h-5" />
                    )}
                  </div>
                  <span
                    className={`mt-2 text-sm ${
                      currentStep >= step.id ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {step.name}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`w-24 h-1 mx-4 rounded ${
                      currentStep > step.id ? "bg-primary" : "bg-muted"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2">
              {/* Step 1: Address */}
              {currentStep === 1 && (
                <div className="card-glass space-y-6">
                  <h2 className="text-xl font-bold text-foreground">اطلاعات گیرنده</h2>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        نام و نام خانوادگی *
                      </label>
                      <Input
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        className="input-glass"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        شماره موبایل *
                      </label>
                      <Input
                        name="phone"
                        type="tel"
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
                        استان *
                      </label>
                      <select
                        name="province"
                        value={formData.province}
                        onChange={handleInputChange}
                        className="w-full input-glass"
                        required
                      >
                        <option value="">انتخاب کنید</option>
                        <option value="tehran">تهران</option>
                        <option value="isfahan">اصفهان</option>
                        <option value="shiraz">فارس</option>
                        <option value="mashhad">خراسان رضوی</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        شهر *
                      </label>
                      <Input
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className="input-glass"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      آدرس کامل *
                    </label>
                    <Textarea
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="input-glass"
                      required
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        کد پستی
                      </label>
                      <Input
                        name="postalCode"
                        value={formData.postalCode}
                        onChange={handleInputChange}
                        className="input-glass"
                      />
                    </div>
                  </div>

                  <Button
                    onClick={() => setCurrentStep(2)}
                    className="w-full btn-gold h-12 rounded-xl"
                  >
                    ادامه
                  </Button>
                </div>
              )}

              {/* Step 2: Shipping */}
              {currentStep === 2 && (
                <div className="card-glass space-y-6">
                  <h2 className="text-xl font-bold text-foreground">روش ارسال</h2>

                  <div className="space-y-4">
                    {shippingMethods.map((method) => (
                      <label
                        key={method.id}
                        className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-colors ${
                          formData.shippingMethod === method.id
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <input
                            type="radio"
                            name="shippingMethod"
                            value={method.id}
                            checked={formData.shippingMethod === method.id}
                            onChange={handleInputChange}
                            className="w-5 h-5 accent-primary"
                          />
                          <div>
                            <p className="font-medium text-foreground">{method.name}</p>
                            <p className="text-sm text-muted-foreground">{method.time}</p>
                          </div>
                        </div>
                        <span className="font-semibold text-foreground">
                          {formatPrice(method.price)} تومان
                        </span>
                      </label>
                    ))}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      توضیحات سفارش (اختیاری)
                    </label>
                    <Textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      className="input-glass"
                      placeholder="توضیحات خاصی برای ارسال..."
                    />
                  </div>

                  <div className="flex gap-4">
                    <Button variant="outline" onClick={() => setCurrentStep(1)} className="flex-1 h-12 rounded-xl">
                      بازگشت
                    </Button>
                    <Button onClick={() => setCurrentStep(3)} className="flex-1 btn-gold h-12 rounded-xl">
                      ادامه
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 3: Payment */}
              {currentStep === 3 && (
                <div className="card-glass space-y-6">
                  <h2 className="text-xl font-bold text-foreground">پرداخت</h2>

                  <div className="p-6 rounded-xl bg-muted/50 text-center">
                    <CreditCard className="w-16 h-16 mx-auto mb-4 text-primary" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      درگاه پرداخت امن
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      با کلیک روی دکمه پرداخت به درگاه بانکی منتقل می‌شوید
                    </p>
                    <p className="text-2xl font-bold text-primary">
                      {formatPrice(total)} تومان
                    </p>
                  </div>

                  <div className="flex gap-4">
                    <Button variant="outline" onClick={() => setCurrentStep(2)} className="flex-1 h-12 rounded-xl">
                      بازگشت
                    </Button>
                    <Button onClick={handleSubmit} className="flex-1 btn-gold h-14 text-lg rounded-xl">
                      پرداخت و ثبت سفارش
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="card-glass sticky top-24">
                <h3 className="text-lg font-semibold text-foreground mb-6">خلاصه سفارش</h3>

                <div className="space-y-4 pb-6 border-b border-border">
                  <div className="flex justify-between text-muted-foreground">
                    <span>جمع محصولات (۳ کالا)</span>
                    <span>{formatPrice(subtotal)} تومان</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>هزینه ارسال</span>
                    <span>{formatPrice(selectedShipping?.price || 0)} تومان</span>
                  </div>
                </div>

                <div className="flex justify-between items-center py-6">
                  <span className="font-semibold text-foreground">مبلغ قابل پرداخت</span>
                  <span className="text-xl font-bold text-primary">{formatPrice(total)} تومان</span>
                </div>

                <Link to="/cart" className="block text-center text-sm text-primary hover:underline">
                  ویرایش سبد خرید
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Checkout;

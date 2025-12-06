import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from "lucide-react";

interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

const initialCartItems: CartItem[] = [
  {
    id: "1",
    name: "خودکار فلزی لوکس با جعبه چرمی",
    price: 450000,
    image: "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=300",
    quantity: 2,
  },
  {
    id: "2",
    name: "دفترچه یادداشت چرمی A5",
    price: 320000,
    image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=300",
    quantity: 1,
  },
];

const Cart = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>(initialCartItems);
  const [discountCode, setDiscountCode] = useState("");

  const formatPrice = (price: number) => new Intl.NumberFormat("fa-IR").format(price);

  const updateQuantity = (id: string, delta: number) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const removeItem = (id: string) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 1000000 ? 0 : 50000;
  const total = subtotal + shipping;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="py-20">
          <div className="container mx-auto text-center">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
              <ShoppingBag className="w-12 h-12 text-muted-foreground" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-4">سبد خرید شما خالی است</h1>
            <p className="text-muted-foreground mb-8">محصولات مورد علاقه خود را به سبد اضافه کنید</p>
            <Link to="/products">
              <Button className="btn-gold gap-2">
                مشاهده محصولات
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="py-8">
        <div className="container mx-auto">
          <h1 className="text-3xl font-bold text-foreground mb-8">سبد خرید</h1>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="card-glass flex gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 rounded-xl object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <Link to={`/product/${item.id}`}>
                        <h3 className="font-semibold text-foreground hover:text-primary transition-colors">
                          {item.name}
                        </h3>
                      </Link>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-muted-foreground hover:text-destructive transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                    <p className="text-primary font-medium mt-1">
                      {formatPrice(item.price)} تومان
                    </p>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-2 bg-muted rounded-lg p-1">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-8 h-8 rounded-md bg-background flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-8 h-8 rounded-md bg-background flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <span className="font-semibold text-foreground">
                        {formatPrice(item.price * item.quantity)} تومان
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="card-glass sticky top-24">
                <h3 className="text-lg font-semibold text-foreground mb-6">خلاصه سفارش</h3>

                {/* Discount Code */}
                <div className="flex gap-2 mb-6">
                  <Input
                    placeholder="کد تخفیف"
                    value={discountCode}
                    onChange={(e) => setDiscountCode(e.target.value)}
                    className="input-glass"
                  />
                  <Button variant="outline">اعمال</Button>
                </div>

                <div className="space-y-4 pb-6 border-b border-border">
                  <div className="flex justify-between text-muted-foreground">
                    <span>جمع محصولات ({cartItems.length} کالا)</span>
                    <span>{formatPrice(subtotal)} تومان</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>هزینه ارسال</span>
                    <span>{shipping === 0 ? "رایگان" : `${formatPrice(shipping)} تومان`}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center py-6">
                  <span className="font-semibold text-foreground">مبلغ قابل پرداخت</span>
                  <span className="text-xl font-bold text-primary">{formatPrice(total)} تومان</span>
                </div>

                <Link to="/checkout">
                  <Button className="w-full btn-gold h-14 text-lg rounded-xl gap-2">
                    ادامه خرید
                    <ArrowLeft className="w-5 h-5" />
                  </Button>
                </Link>

                {subtotal < 1000000 && (
                  <p className="text-sm text-center text-muted-foreground mt-4">
                    با خرید بیش از ۱٬۰۰۰٬۰۰۰ تومان ارسال رایگان است
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Cart;

import { useState, useRef, useCallback } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Upload, Type, Palette, Move, Download, Send, RotateCcw, Trash2 } from "lucide-react";
import { toast } from "sonner";

const productTemplates = [
  { id: "pen", name: "خودکار", image: "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=600" },
  { id: "notebook", name: "دفترچه", image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=600" },
  { id: "mug", name: "ماگ", image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600" },
  { id: "trophy", name: "تندیس", image: "https://images.unsplash.com/photo-1578269174936-2709b6aeb913?w=600" },
  { id: "bag", name: "کیف پارچه‌ای", image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=600" },
];

const colorOptions = [
  { name: "مشکی", value: "#000000" },
  { name: "طلایی", value: "#C9A962" },
  { name: "سفید", value: "#FFFFFF" },
  { name: "آبی", value: "#2DD4BF" },
  { name: "قرمز", value: "#EF4444" },
  { name: "سبز", value: "#22C55E" },
];

interface DesignElement {
  id: string;
  type: "logo" | "text";
  content: string;
  x: number;
  y: number;
  width: number;
  height: number;
  color?: string;
  fontSize?: number;
}

const ProductCustomizer = () => {
  const [selectedProduct, setSelectedProduct] = useState(productTemplates[0]);
  const [elements, setElements] = useState<DesignElement[]>([]);
  const [customText, setCustomText] = useState("");
  const [textColor, setTextColor] = useState("#000000");
  const [activeElement, setActiveElement] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const canvasRef = useRef<HTMLDivElement>(null);

  // Handle logo upload
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        const newElement: DesignElement = {
          id: `logo-${Date.now()}`,
          type: "logo",
          content: event.target?.result as string,
          x: 50,
          y: 50,
          width: 100,
          height: 100,
        };
        setElements([...elements, newElement]);
        toast.success("لوگو اضافه شد");
      };
      reader.readAsDataURL(file);
    }
  };

  // Add text
  const handleAddText = () => {
    if (!customText.trim()) {
      toast.error("لطفاً متن را وارد کنید");
      return;
    }
    const newElement: DesignElement = {
      id: `text-${Date.now()}`,
      type: "text",
      content: customText,
      x: 50,
      y: 150,
      width: 150,
      height: 40,
      color: textColor,
      fontSize: 24,
    };
    setElements([...elements, newElement]);
    setCustomText("");
    toast.success("متن اضافه شد");
  };

  // Mouse event handlers for dragging
  const handleMouseDown = (e: React.MouseEvent, elementId: string) => {
    e.preventDefault();
    const element = elements.find((el) => el.id === elementId);
    if (!element) return;

    const canvasRect = canvasRef.current?.getBoundingClientRect();
    if (!canvasRect) return;

    setActiveElement(elementId);
    setIsDragging(true);
    setDragOffset({
      x: e.clientX - canvasRect.left - element.x,
      y: e.clientY - canvasRect.top - element.y,
    });
  };

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!isDragging || !activeElement || !canvasRef.current) return;

      const canvasRect = canvasRef.current.getBoundingClientRect();
      const newX = Math.max(0, Math.min(e.clientX - canvasRect.left - dragOffset.x, canvasRect.width - 50));
      const newY = Math.max(0, Math.min(e.clientY - canvasRect.top - dragOffset.y, canvasRect.height - 50));

      setElements((prev) =>
        prev.map((el) => (el.id === activeElement ? { ...el, x: newX, y: newY } : el))
      );
    },
    [isDragging, activeElement, dragOffset]
  );

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Delete element
  const handleDeleteElement = (elementId: string) => {
    setElements(elements.filter((el) => el.id !== elementId));
    setActiveElement(null);
    toast.success("عنصر حذف شد");
  };

  // Reset design
  const handleReset = () => {
    setElements([]);
    setActiveElement(null);
    toast.success("طراحی پاک شد");
  };

  // Send design
  const handleSendDesign = () => {
    const designData = {
      product: selectedProduct.id,
      elements: elements.map((el) => ({
        type: el.type,
        content: el.type === "text" ? el.content : "logo-file",
        x: el.x,
        y: el.y,
        color: el.color,
      })),
    };
    console.log("Design Data:", designData);
    toast.success("طراحی شما ثبت شد! به زودی با شما تماس می‌گیریم.");
  };

  // Resize element
  const handleResize = (elementId: string, delta: number) => {
    setElements((prev) =>
      prev.map((el) => {
        if (el.id === elementId) {
          const newWidth = Math.max(50, Math.min(el.width + delta, 300));
          const newHeight = el.type === "logo" ? newWidth : el.height;
          return { ...el, width: newWidth, height: newHeight };
        }
        return el;
      })
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="py-8">
        <div className="container mx-auto">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h1 className="text-3xl font-bold text-foreground mb-4">طراحی محصول</h1>
            <p className="text-muted-foreground">
              محصول مورد نظر را انتخاب کنید و لوگو یا متن دلخواه خود را روی آن قرار دهید.
              این یک پیش‌نمایش ساده است و طرح نهایی ممکن است متفاوت باشد.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Product Selection */}
            <div className="lg:col-span-1">
              <div className="card-glass space-y-6">
                <h3 className="font-semibold text-foreground">انتخاب محصول</h3>
                <div className="grid grid-cols-3 lg:grid-cols-2 gap-3">
                  {productTemplates.map((product) => (
                    <button
                      key={product.id}
                      onClick={() => setSelectedProduct(product)}
                      className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                        selectedProduct.id === product.id
                          ? "border-primary ring-2 ring-primary/20"
                          : "border-transparent hover:border-border"
                      }`}
                    >
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
                <p className="text-sm text-center text-muted-foreground">{selectedProduct.name}</p>

                {/* Logo Upload */}
                <div>
                  <h4 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
                    <Upload className="w-4 h-4" />
                    آپلود لوگو
                  </h4>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="hidden"
                    id="logo-input"
                  />
                  <label htmlFor="logo-input">
                    <div className="border-2 border-dashed border-border rounded-xl p-4 text-center cursor-pointer hover:border-primary/50 transition-colors">
                      <Upload className="w-6 h-6 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">کلیک کنید یا فایل را بکشید</p>
                    </div>
                  </label>
                </div>

                {/* Add Text */}
                <div>
                  <h4 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
                    <Type className="w-4 h-4" />
                    افزودن متن
                  </h4>
                  <Input
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                    placeholder="متن دلخواه..."
                    className="input-glass mb-3"
                  />
                  <div className="flex items-center gap-2 mb-3">
                    <Palette className="w-4 h-4 text-muted-foreground" />
                    <div className="flex gap-2">
                      {colorOptions.map((color) => (
                        <button
                          key={color.value}
                          onClick={() => setTextColor(color.value)}
                          className={`w-6 h-6 rounded-full border-2 transition-all ${
                            textColor === color.value ? "border-primary scale-110" : "border-border"
                          }`}
                          style={{ backgroundColor: color.value }}
                          title={color.name}
                        />
                      ))}
                    </div>
                  </div>
                  <Button onClick={handleAddText} variant="outline" className="w-full">
                    افزودن متن
                  </Button>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-4 border-t border-border">
                  <Button variant="outline" className="flex-1 gap-2" onClick={handleReset}>
                    <RotateCcw className="w-4 h-4" />
                    پاک کردن
                  </Button>
                </div>
              </div>
            </div>

            {/* Canvas */}
            <div className="lg:col-span-2">
              <div className="card-glass p-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Move className="w-4 h-4" />
                    برای جابجایی، عناصر را بکشید
                  </div>
                  {activeElement && (
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleResize(activeElement, -20)}
                      >
                        کوچک‌تر
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleResize(activeElement, 20)}
                      >
                        بزرگ‌تر
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleDeleteElement(activeElement)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                </div>

                <div
                  ref={canvasRef}
                  className="relative aspect-square bg-muted rounded-xl overflow-hidden cursor-crosshair"
                  onMouseMove={handleMouseMove}
                  onMouseUp={handleMouseUp}
                  onMouseLeave={handleMouseUp}
                >
                  {/* Product Image */}
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                  />

                  {/* Design Elements */}
                  {elements.map((element) => (
                    <div
                      key={element.id}
                      className={`absolute cursor-move select-none transition-shadow ${
                        activeElement === element.id
                          ? "ring-2 ring-primary shadow-lg"
                          : "hover:ring-2 hover:ring-primary/50"
                      }`}
                      style={{
                        left: element.x,
                        top: element.y,
                        width: element.width,
                        height: element.type === "text" ? "auto" : element.height,
                      }}
                      onMouseDown={(e) => handleMouseDown(e, element.id)}
                      onClick={() => setActiveElement(element.id)}
                    >
                      {element.type === "logo" ? (
                        <img
                          src={element.content}
                          alt="Logo"
                          className="w-full h-full object-contain pointer-events-none"
                          draggable={false}
                        />
                      ) : (
                        <div
                          className="font-bold whitespace-nowrap pointer-events-none"
                          style={{
                            color: element.color,
                            fontSize: element.fontSize,
                            textShadow: element.color === "#FFFFFF" ? "0 1px 3px rgba(0,0,0,0.5)" : "none",
                          }}
                        >
                          {element.content}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Send Button */}
                <div className="mt-6">
                  <Button
                    onClick={handleSendDesign}
                    className="w-full btn-gold h-14 text-lg rounded-xl gap-2"
                    disabled={elements.length === 0}
                  >
                    <Send className="w-5 h-5" />
                    ارسال طراحی
                  </Button>
                  <p className="text-xs text-center text-muted-foreground mt-3">
                    این یک پیش‌نمایش ساده است. تیم ما طرح نهایی را با دقت بالا برای شما آماده خواهد کرد.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductCustomizer;

import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

interface CategoryCardProps {
  name: string;
  description: string;
  image: string;
  href: string;
  productCount: number;
}

const CategoryCard = ({ name, description, image, href, productCount }: CategoryCardProps) => {
  return (
    <Link to={href} className="group relative overflow-hidden rounded-2xl aspect-[4/3]">
      <img
        src={image}
        alt={name}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-transparent" />
      
      <div className="absolute inset-0 p-6 flex flex-col justify-end">
        <div className="glass rounded-xl p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform">
          <h3 className="text-xl font-bold text-foreground mb-1">{name}</h3>
          <p className="text-sm text-muted-foreground mb-3">{description}</p>
          <div className="flex items-center justify-between">
            <span className="text-xs text-primary font-medium">{productCount} محصول</span>
            <ArrowLeft className="w-5 h-5 text-primary transform group-hover:-translate-x-2 transition-transform" />
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CategoryCard;

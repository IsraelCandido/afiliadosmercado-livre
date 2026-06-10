import { Product } from "@shared/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heart, Zap } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
  featured?: boolean;
  isFlashOffer?: boolean;
  onFavorite?: (id: number) => void;
}

export default function ProductCard({
  product,
  featured,
  isFlashOffer,
  onFavorite,
}: ProductCardProps) {
  const [isFavorited, setIsFavorited] = useState(false);
  const originalPrice = parseFloat(product.originalPrice as any);
  const promotionalPrice = parseFloat(product.promotionalPrice as any);
  const discount = Math.round(((originalPrice - promotionalPrice) / originalPrice) * 100);

  const handleFavorite = () => {
    setIsFavorited(!isFavorited);
    if (onFavorite) {
      onFavorite(product.id);
    }
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col h-full">
      {/* Image Container */}
      <div className="relative bg-gray-100 dark:bg-slate-800 aspect-square overflow-hidden">
        {product.imageUrl && (
          <img
            src={product.imageUrl}
            alt={product.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {isFlashOffer && (
            <Badge className="bg-red-500 text-white flex items-center gap-1">
              <Zap size={14} />
              Relâmpago
            </Badge>
          )}
          {featured && (
            <Badge className="bg-secondary text-secondary-foreground">
              Destaque
            </Badge>
          )}
          {discount > 0 && (
            <Badge className="bg-primary text-primary-foreground">
              -{discount}%
            </Badge>
          )}
        </div>

        {/* Favorite Button */}
        <button
          onClick={handleFavorite}
          className="absolute top-3 right-3 bg-white dark:bg-slate-900 rounded-full p-2 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
        >
          <Heart
            size={18}
            className={isFavorited ? "fill-red-500 text-red-500" : "text-gray-400"}
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        {/* Title */}
        <Link href={`/produto/${product.id}`}>
          <a className="font-semibold text-sm text-foreground hover:text-primary transition-colors line-clamp-2 mb-2">
            {product.title}
          </a>
        </Link>

        {/* Subtitle */}
        {product.subtitle && (
          <p className="text-xs text-muted-foreground line-clamp-1 mb-2">
            {product.subtitle}
          </p>
        )}

        {/* Rating */}
        {product.rating && (
          <div className="flex items-center gap-1 mb-3">
            <div className="flex text-yellow-400">
              {"★".repeat(Math.floor(parseFloat(product.rating as any)))}
              {"☆".repeat(5 - Math.floor(parseFloat(product.rating as any)))}
            </div>
            <span className="text-xs text-muted-foreground">
              ({product.rating})
            </span>
          </div>
        )}

        {/* Prices */}
        <div className="mb-4 flex-1">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-primary">
              R$ {promotionalPrice.toFixed(2)}
            </span>
            {originalPrice > promotionalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                R$ {originalPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>

        {/* Button */}
        <Link href={`/produto/${product.id}`}>
          <Button className="w-full" size="sm">
            Ver Oferta
          </Button>
        </Link>
      </div>
    </Card>
  );
}

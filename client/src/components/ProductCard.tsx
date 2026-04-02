// ProductCard - Card de produto com avaliações e seleção de sabor
// Design: "Urgência Vibrante" - hover effect, badges, social proof

import { useState } from "react";
import { Star, ShoppingCart, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Product } from "@/lib/data";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [selectedFlavor, setSelectedFlavor] = useState(product.flavors[0]);
  const [adding, setAdding] = useState(false);
  const { addItem } = useCart();

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    setAdding(true);
    addItem(product, selectedFlavor);
    toast.success(`${product.name} adicionado ao carrinho!`, {
      description: `Sabor: ${selectedFlavor}`,
      duration: 2000,
    });
    setTimeout(() => setAdding(false), 600);
  };

  return (
    <div className="product-card bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden flex flex-col">
      {/* Image container */}
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-52 object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&q=80";
          }}
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.badge && (
            <span className={`${product.badgeColor} text-white text-xs font-black px-2.5 py-1 rounded-lg shadow-md`}>
              {product.badge}
            </span>
          )}
          {discount > 0 && (
            <span className="bg-red-500 text-white text-xs font-black px-2.5 py-1 rounded-lg shadow-md">
              -{discount}% OFF
            </span>
          )}
        </div>

        {/* Buyers count */}
        <div className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-2 py-1 rounded-lg flex items-center gap-1 backdrop-blur-sm">
          <Users size={11} />
          <span>{Math.floor(Math.random() * 15) + 5} comprando agora</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-2">
          <div className="flex">
            {[1,2,3,4,5].map(i => (
              <Star
                key={i}
                size={13}
                className={i <= Math.floor(product.rating) ? "fill-amber-400 text-amber-400" : "text-gray-200 fill-gray-200"}
              />
            ))}
          </div>
          <span className="text-sm font-bold text-gray-700">{product.rating}</span>
          <span className="text-xs text-gray-400">({product.reviewCount} avaliações)</span>
        </div>

        {/* Name & weight */}
        <h3 className="font-black text-gray-900 text-lg leading-tight" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          {product.name}
        </h3>
        <p className="text-gray-400 text-sm mb-2">{product.weight}</p>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-3 flex-1 line-clamp-2">{product.description}</p>

        {/* Review snippet */}
        <div className="bg-amber-50 rounded-lg p-2.5 mb-3 border-l-4 border-amber-400">
          <p className="text-xs text-gray-600 italic">
            "{product.id === 'ovo-tradicional' ? 'Perfeito para crianças!' : 
              product.id === 'ovo-premium' ? 'Chegou antes do esperado!' :
              product.id === 'ovo-deluxe' ? 'Presente incrível! Todos amaram!' :
              'Meu filho adorou o brinquedo!'}"
          </p>
        </div>

        {/* Flavor selector */}
        <div className="mb-3">
          <label className="text-xs font-bold text-gray-700 uppercase tracking-wide mb-1.5 block">
            Sabor:
          </label>
          <select
            value={selectedFlavor}
            onChange={e => setSelectedFlavor(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
          >
            {product.flavors.map(flavor => (
              <option key={flavor} value={flavor}>{flavor}</option>
            ))}
          </select>
        </div>

        {/* Price */}
        <div className="flex items-end gap-2 mb-3">
          <span className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            R$ {product.price.toFixed(2).replace('.', ',')}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through mb-0.5">
              R$ {product.originalPrice.toFixed(2).replace('.', ',')}
            </span>
          )}
        </div>

        {/* Add to cart */}
        <Button
          onClick={handleAddToCart}
          className={`w-full font-black text-base py-5 rounded-xl transition-all ${
            adding ? 'scale-95' : 'hover:scale-[1.02]'
          }`}
          style={{ background: 'linear-gradient(135deg, oklch(0.38 0.18 295), oklch(0.28 0.2 295))' }}
        >
          <ShoppingCart size={18} className="mr-2" />
          {adding ? "Adicionando..." : "ADICIONAR AO CARRINHO"}
        </Button>
      </div>
    </div>
  );
}

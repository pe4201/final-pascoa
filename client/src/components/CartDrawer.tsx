// CartDrawer - Painel lateral do carrinho
// Design: "Urgência Vibrante" - barra de progresso frete grátis, CTA forte

import { X, Trash2, Plus, Minus, Truck, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/data";
import { useLocation } from "wouter";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, removeItem, updateQuantity, total, shippingCost, itemCount } = useCart();
  const [, navigate] = useLocation();

  const toFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - total);
  const freeShippingProgress = Math.min(100, (total / FREE_SHIPPING_THRESHOLD) * 100);
  const hasFreeShipping = total >= FREE_SHIPPING_THRESHOLD;

  const handleCheckout = () => {
    onClose();
    navigate("/checkout");
  };

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed right-0 top-0 h-full w-full max-w-sm bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-purple-700" style={{ color: 'oklch(0.38 0.18 295)' }} />
            <h2 className="font-black text-lg text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Meu Carrinho
            </h2>
            {itemCount > 0 && (
              <span className="bg-purple-700 text-white text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: 'oklch(0.38 0.18 295)' }}>
                {itemCount}
              </span>
            )}
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X size={22} />
          </button>
        </div>

        {/* Free shipping progress */}
        <div className={`px-4 py-3 ${hasFreeShipping ? 'bg-green-50' : 'bg-amber-50'}`}>
          <div className="flex items-center gap-2 mb-1.5">
            <Truck size={14} className={hasFreeShipping ? 'text-green-600' : 'text-amber-600'} />
            <span className={`text-xs font-bold ${hasFreeShipping ? 'text-green-700' : 'text-amber-700'}`}>
              {hasFreeShipping
                ? "🎉 Você ganhou FRETE GRÁTIS!"
                : `Faltam R$ ${toFreeShipping.toFixed(2).replace('.', ',')} para frete grátis`}
            </span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="shipping-progress h-full rounded-full transition-all duration-500"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <ShoppingBag size={48} className="text-gray-200 mb-3" />
              <p className="text-gray-400 font-semibold">Seu carrinho está vazio</p>
              <p className="text-gray-300 text-sm mt-1">Adicione ovos deliciosos!</p>
            </div>
          ) : (
            items.map(item => (
              <div key={`${item.product.id}-${item.flavor}`} className="flex gap-3 bg-gray-50 rounded-xl p-3">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1585515320310-259814833e62?w=100&q=80";
                  }}
                />
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-gray-900 text-sm truncate">{item.product.name}</p>
                  <p className="text-xs text-gray-500 truncate">{item.flavor}</p>
                  <p className="text-sm font-black text-purple-700 mt-0.5" style={{ color: 'oklch(0.38 0.18 295)' }}>
                    R$ {(item.product.price * item.quantity).toFixed(2).replace('.', ',')}
                  </p>
                  
                  {/* Quantity controls */}
                  <div className="flex items-center gap-2 mt-1.5">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      className="w-6 h-6 bg-gray-200 hover:bg-gray-300 rounded-md flex items-center justify-center transition-colors"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      className="w-6 h-6 bg-purple-100 hover:bg-purple-200 rounded-md flex items-center justify-center transition-colors"
                    >
                      <Plus size={12} className="text-purple-700" />
                    </button>
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="ml-auto text-red-400 hover:text-red-600 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-4 border-t border-gray-100 space-y-3">
            {/* Social proof */}
            <div className="bg-green-50 rounded-lg p-2.5 text-xs text-green-700 font-semibold flex items-center gap-2">
              <span>✅</span>
              <span>12 pessoas compraram hoje — Avaliação média: 4.8/5</span>
            </div>

            {/* Totals */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Subtotal</span>
                <span>R$ {total.toFixed(2).replace('.', ',')}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className={hasFreeShipping ? 'text-green-600 font-semibold' : 'text-gray-600'}>
                  Frete {hasFreeShipping ? '(GRÁTIS!)' : ''}
                </span>
                <span className={hasFreeShipping ? 'text-green-600 font-bold' : 'text-gray-700'}>
                  {hasFreeShipping ? 'R$ 0,00' : `R$ ${shippingCost.toFixed(2).replace('.', ',')}`}
                </span>
              </div>
              <div className="flex justify-between font-black text-lg text-gray-900 pt-1 border-t border-gray-100">
                <span>Total</span>
                <span>R$ {(total + shippingCost).toFixed(2).replace('.', ',')}</span>
              </div>
              <p className="text-xs text-green-600 font-semibold text-right">
                💰 5% de desconto no Pix = R$ {((total + shippingCost) * 0.05).toFixed(2).replace('.', ',')} de economia
              </p>
            </div>

            <Button
              onClick={handleCheckout}
              className="w-full font-black text-base py-5 rounded-xl"
              style={{ background: 'linear-gradient(135deg, oklch(0.38 0.18 295), oklch(0.28 0.2 295))' }}
            >
              FINALIZAR PEDIDO →
            </Button>
          </div>
        )}
      </div>
    </>
  );
}

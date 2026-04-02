// TrustBar - Barra de confiança com selos
// Design: "Urgência Vibrante" - fundo roxo escuro, ícones de confiança

import { Lock, Star, Truck, ThumbsUp } from "lucide-react";

export default function TrustBar() {
  return (
    <div className="trust-bar text-white py-2.5 overflow-hidden">
      <div className="flex items-center justify-center gap-6 md:gap-10 flex-wrap px-4 text-xs md:text-sm font-semibold">
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <Lock size={14} className="text-yellow-300" />
          <span>COMPRA 100% SEGURA</span>
        </div>
        <div className="hidden md:block text-white/30">|</div>
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <Star size={14} className="fill-yellow-300 text-yellow-300" />
          <span>4.9/5 — 500+ AVALIAÇÕES</span>
        </div>
        <div className="hidden md:block text-white/30">|</div>
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <Truck size={14} className="text-green-300" />
          <span>ENTREGA 30 MIN GARANTIDA</span>
        </div>
        <div className="hidden md:block text-white/30">|</div>
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <ThumbsUp size={14} className="text-blue-300" />
          <span>RECOMENDADO POR 95%</span>
        </div>
      </div>
    </div>
  );
}

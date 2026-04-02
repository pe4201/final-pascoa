// LocationModal - Modal de geolocalização com busca por cookies
// Design: "Urgência Vibrante" - detecção automática de localização

import { useState } from "react";
import { MapPin, Loader2, AlertCircle, CheckCircle, Star, Clock, Truck, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useGeolocation } from "@/hooks/useGeolocation";
import { toast } from "sonner";

interface LocationModalProps {
  onClose: () => void;
}

export default function LocationModal({ onClose }: LocationModalProps) {
  const { location, loading, error } = useGeolocation();
  const [isClosing, setIsClosing] = useState(false);

  const handleAccept = () => {
    if (location) {
      toast.success(`Localização detectada: ${location.city}, ${location.state}`, {
        duration: 3000,
      });
    }
    setIsClosing(true);
    setTimeout(onClose, 500);
  };

  const handleDeny = () => {
    setIsClosing(true);
    setTimeout(onClose, 500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div
        className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
          isClosing ? "opacity-0" : "opacity-100"
        }`}
        onClick={handleDeny}
      />

      {/* Modal */}
      <div
        className={`relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden transition-all duration-300 ${
          isClosing ? "scale-95 opacity-0" : "scale-100 opacity-100 animate-bounce-in"
        }`}
      >
        {/* Header roxo */}
        <div className="bg-brand-gradient p-5 text-white" style={{ background: 'linear-gradient(135deg, oklch(0.38 0.18 295) 0%, oklch(0.28 0.2 295) 100%)' }}>
          <button
            onClick={handleDeny}
            className="absolute top-3 right-3 text-white/70 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>

          <div className="flex items-center gap-2 mb-1">
            <MapPin size={22} className="text-yellow-300" />
            <span className="text-sm font-semibold text-yellow-300 uppercase tracking-wide">
              Entrega Rápida Confirmada!
            </span>
          </div>

          {loading ? (
            <div className="flex items-center gap-2 mt-2">
              <Loader2 size={16} className="animate-spin text-white" />
              <span className="text-white/80 text-sm">Detectando sua localização...</span>
            </div>
          ) : error ? (
            <div className="mt-2">
              <h2 className="text-lg font-black text-white">Localização não detectada</h2>
              <p className="text-white/80 text-sm mt-1">
                Você pode preencher manualmente no checkout
              </p>
            </div>
          ) : location ? (
            <div>
              <h2 className="text-2xl font-black text-white mt-1">
                Você está em <span className="text-yellow-300">{location.city}, {location.state}</span>!
              </h2>
              <p className="text-white/90 text-sm mt-1">
                Estamos a apenas <strong className="text-yellow-300">{location.distance}km</strong> de você!
              </p>
            </div>
          ) : null}
        </div>

        {/* Avaliação */}
        <div className="px-5 py-4 bg-amber-50 border-b border-amber-100">
          <div className="flex items-center gap-2">
            <div className="flex">
              {[1, 2, 3, 4, 5].map(i => (
                <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="font-black text-gray-800">4.9/5</span>
            <span className="text-gray-500 text-sm">— 487 clientes satisfeitos</span>
          </div>
          <p className="text-gray-600 text-sm mt-1 italic">
            "Chegou em 25 minutos! Ovo perfeito!" — <strong>Ana P.</strong>
          </p>
        </div>

        {/* Benefícios */}
        <div className="px-5 py-4 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
              <Truck size={16} className="text-green-600" />
            </div>
            <div>
              <span className="font-bold text-green-700 text-sm">FRETE GRÁTIS</span>
              <span className="text-gray-600 text-sm"> para pedidos acima de R$ 35</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
              <Clock size={16} className="text-purple-600" />
            </div>
            <div>
              <span className="font-bold text-purple-700 text-sm">ENTREGA EM 30 MINUTOS</span>
              <span className="text-gray-600 text-sm"> — garantida ou devolvemos</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
              <CheckCircle size={16} className="text-blue-600" />
            </div>
            <div>
              <span className="font-bold text-blue-700 text-sm">COMPRA 100% SEGURA</span>
              <span className="text-gray-600 text-sm"> — pagamento via Pix</span>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="px-5 pb-5 flex gap-3">
          <Button
            onClick={handleDeny}
            variant="outline"
            className="flex-1 font-bold py-3 rounded-xl border-2 border-gray-200"
          >
            Não, obrigado
          </Button>
          <Button
            onClick={handleAccept}
            className="flex-1 font-black text-base py-3 rounded-xl text-white"
            style={{ background: 'linear-gradient(135deg, oklch(0.38 0.18 295), oklch(0.28 0.2 295))' }}
          >
            ✓ Confirmar
          </Button>
        </div>

        {/* Privacy note */}
        <p className="text-center text-xs text-gray-400 pb-3">
          🔒 Sua localização é salva em cookies para melhor experiência
        </p>
      </div>
    </div>
  );
}

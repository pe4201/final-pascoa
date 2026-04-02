// PurchaseNotification - Notificação de compra recente (prova social)
// Design: "Urgência Vibrante" - slide-in notification

import { useEffect, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { RECENT_PURCHASES } from "@/lib/data";

export default function PurchaseNotification() {
  const [visible, setVisible] = useState(false);
  const [current, setCurrent] = useState(0);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const showNotification = () => {
      setVisible(true);
      setShown(true);
      setTimeout(() => {
        setVisible(false);
        setTimeout(() => {
          setCurrent(prev => (prev + 1) % RECENT_PURCHASES.length);
        }, 500);
      }, 4000);
    };

    // Primeira notificação após 3 segundos
    const firstTimer = setTimeout(showNotification, 3000);
    
    // Repetir a cada 8 segundos
    const interval = setInterval(() => {
      showNotification();
    }, 8000);

    return () => {
      clearTimeout(firstTimer);
      clearInterval(interval);
    };
  }, []);

  const purchase = RECENT_PURCHASES[current];

  if (!shown && !visible) return null;

  return (
    <div
      className={`fixed bottom-24 left-4 z-40 transition-all duration-500 ${
        visible ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'
      }`}
    >
      <div className="bg-white rounded-xl shadow-2xl border border-gray-100 p-3 flex items-center gap-3 max-w-xs">
        <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
          <ShoppingBag size={18} className="text-purple-700" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-bold text-gray-800 truncate">
            {purchase.name} de {purchase.location}
          </p>
          <p className="text-xs text-gray-500 truncate">
            Comprou {purchase.product}
          </p>
          <p className="text-xs text-green-600 font-semibold">{purchase.time}</p>
        </div>
      </div>
    </div>
  );
}

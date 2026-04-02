// ThankYou - Página pós-compra com solicitação de avaliação
// Design: "Urgência Vibrante" - confetti, recompensas, avaliação interativa

import { useState, useEffect } from "react";
import { Star, Upload, Send, Gift, Users, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { generateDiscountCode } from "@/lib/data";
import { useLocation } from "wouter";
import { toast } from "sonner";

// Confetti component
function Confetti() {
  const pieces = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 2}s`,
    duration: `${2 + Math.random() * 2}s`,
    color: ['#6B21A8', '#F59E0B', '#16A34A', '#DC2626', '#3B82F6', '#EC4899'][Math.floor(Math.random() * 6)],
    size: `${6 + Math.random() * 8}px`,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {pieces.map(piece => (
        <div
          key={piece.id}
          className="confetti-piece"
          style={{
            left: piece.left,
            animationDelay: piece.delay,
            animationDuration: piece.duration,
            backgroundColor: piece.color,
            width: piece.size,
            height: piece.size,
            borderRadius: Math.random() > 0.5 ? '50%' : '0',
          }}
        />
      ))}
    </div>
  );
}

export default function ThankYou() {
  const [, navigate] = useLocation();
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [discountCode] = useState(generateDiscountCode);
  const [showConfetti, setShowConfetti] = useState(true);
  const [codeCopied, setCodeCopied] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmitReview = () => {
    if (rating === 0) {
      toast.error("Por favor, selecione uma nota!");
      return;
    }
    setSubmitted(true);
    toast.success("Avaliação enviada! Obrigado! 🎉", { duration: 3000 });
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(discountCode).catch(() => {});
    setCodeCopied(true);
    toast.success("Código copiado!", { duration: 2000 });
    setTimeout(() => setCodeCopied(false), 3000);
  };

  const handleShare = (platform: string) => {
    const text = "Comprei meu ovo de Páscoa no EggExpress e chegou em 30 minutos! Recomendo demais! 🐣🍫";
    const url = window.location.origin;
    
    if (platform === 'whatsapp') {
      window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`, '_blank');
    } else if (platform === 'facebook') {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
    }
    toast.success("Obrigado por compartilhar! 💜");
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      {showConfetti && <Confetti />}
      
      <div className="container max-w-lg">
        {/* Success header */}
        <div className="text-center mb-6">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce-in">
            <span className="text-4xl">✅</span>
          </div>
          <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Pedido Confirmado!
          </h1>
          <p className="text-gray-500 mt-2">
            Seu ovo de Páscoa está a caminho! 🐣
          </p>
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-bold mt-3">
            <span>⏱️</span>
            <span>Entrega estimada: 30 minutos</span>
          </div>
        </div>

        {/* Review request */}
        {!submitted ? (
          <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-5 mb-4">
            <h2 className="font-black text-gray-900 mb-1" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              ⭐ Avalie sua Experiência
            </h2>
            <p className="text-sm text-gray-500 mb-4">
              Sua avaliação nos ajuda a manter a qualidade 4.9! Clientes que avaliam ganham 10% de desconto.
            </p>

            {/* Star rating */}
            <div className="flex justify-center gap-2 mb-4">
              {[1,2,3,4,5].map(star => (
                <button
                  key={star}
                  onMouseEnter={() => setHoveredRating(star)}
                  onMouseLeave={() => setHoveredRating(0)}
                  onClick={() => setRating(star)}
                  className="transition-transform hover:scale-125"
                >
                  <Star
                    size={36}
                    className={`transition-colors ${
                      star <= (hoveredRating || rating)
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-gray-200 fill-gray-200'
                    }`}
                  />
                </button>
              ))}
            </div>

            {rating > 0 && (
              <p className="text-center text-sm font-semibold mb-3" style={{ color: 'oklch(0.38 0.18 295)' }}>
                {rating === 5 ? '😍 Incrível! Obrigado!' :
                 rating === 4 ? '😊 Ótimo! Obrigado!' :
                 rating === 3 ? '😐 Que pena! Vamos melhorar.' :
                 '😢 Lamentamos! Entraremos em contato.'}
              </p>
            )}

            {/* Comment */}
            <div className="mb-4">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wide block mb-1.5">
                💬 Deixe um comentário (opcional):
              </label>
              <textarea
                value={comment}
                onChange={e => setComment(e.target.value)}
                placeholder="Como foi sua experiência? O chocolate estava gostoso? A entrega foi rápida?"
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-700 resize-none focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                rows={3}
              />
            </div>

            {/* Photo upload */}
            <div className="mb-4">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wide block mb-1.5">
                📸 Envie uma foto do ovo (ganhe 10% de desconto):
              </label>
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center hover:border-purple-300 transition-colors cursor-pointer">
                <Upload size={20} className="mx-auto text-gray-400 mb-1" />
                <p className="text-xs text-gray-400">Clique para enviar foto</p>
              </div>
            </div>

            <Button
              onClick={handleSubmitReview}
              className="w-full font-black text-base py-5 rounded-xl"
              style={{ background: 'linear-gradient(135deg, oklch(0.38 0.18 295), oklch(0.28 0.2 295))' }}
            >
              <Send size={16} className="mr-2" />
              ENVIAR AVALIAÇÃO E GANHAR DESCONTO
            </Button>
            <button
              className="w-full text-center text-xs text-gray-400 mt-2 hover:text-gray-600 transition-colors"
              onClick={() => setSubmitted(true)}
            >
              Avaliar depois
            </button>
          </div>
        ) : (
          /* Thank you for review */
          <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-5 mb-4 text-center animate-bounce-in">
            <div className="text-4xl mb-3">🎁</div>
            <h2 className="font-black text-gray-900 text-xl mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Obrigado pela sua Avaliação!
            </h2>
            <p className="text-gray-500 text-sm mb-4">Você ganhou recompensas exclusivas!</p>

            {/* Rewards */}
            <div className="space-y-3 mb-4">
              <div className="bg-green-50 rounded-xl p-3 flex items-center gap-3">
                <Gift size={20} className="text-green-600 flex-shrink-0" />
                <div className="text-left">
                  <p className="font-bold text-green-800 text-sm">10% DE DESCONTO na próxima compra</p>
                  <div className="flex items-center gap-2 mt-1">
                    <code className="bg-green-100 text-green-800 px-2 py-0.5 rounded font-mono text-sm font-bold">
                      {discountCode}
                    </code>
                    <button
                      onClick={handleCopyCode}
                      className="text-xs text-green-600 font-semibold hover:text-green-800"
                    >
                      {codeCopied ? '✓ Copiado!' : 'Copiar'}
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-purple-50 rounded-xl p-3 flex items-center gap-3">
                <Users size={20} className="text-purple-600 flex-shrink-0" />
                <div className="text-left">
                  <p className="font-bold text-purple-800 text-sm">ENTRE VIP no grupo de ofertas</p>
                  <a
                    href="https://wa.me/5511999999999"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-purple-600 font-semibold hover:underline"
                  >
                    Entrar no grupo WhatsApp →
                  </a>
                </div>
              </div>

              <div className="bg-amber-50 rounded-xl p-3 flex items-center gap-3">
                <span className="text-xl">🎁</span>
                <div className="text-left">
                  <p className="font-bold text-amber-800 text-sm">BRINDE SURPRESA no próximo pedido</p>
                  <p className="text-xs text-amber-600">Automático na sua próxima compra!</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Share section */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-5 mb-4">
          <div className="flex items-center gap-2 mb-3">
            <Share2 size={18} className="text-gray-600" />
            <h3 className="font-bold text-gray-900">Compartilhe sua experiência:</h3>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => handleShare('whatsapp')}
              className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-2.5 rounded-xl text-sm transition-colors"
            >
              💬 WhatsApp
            </button>
            <button
              onClick={() => handleShare('facebook')}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl text-sm transition-colors"
            >
              📘 Facebook
            </button>
            <button
              onClick={() => handleShare('instagram')}
              className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90 text-white font-bold py-2.5 rounded-xl text-sm transition-colors"
            >
              📸 Instagram
            </button>
          </div>
        </div>

        {/* Back to shop */}
        <Button
          onClick={() => navigate("/")}
          variant="outline"
          className="w-full font-bold py-4 rounded-xl border-2"
          style={{ borderColor: 'oklch(0.38 0.18 295)', color: 'oklch(0.38 0.18 295)' }}
        >
          🛍️ Continuar Comprando
        </Button>
      </div>
    </div>
  );
}

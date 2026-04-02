// Checkout - Página de finalização do pedido com Pix
// Design: "Urgência Vibrante" - prova social, QR Code simulado, desconto Pix, endereço

import { useState, useEffect } from "react";
import { Star, Copy, CheckCircle, Clock, Shield, Truck, ArrowLeft, MapPin, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { useAddress } from "@/contexts/AddressContext";
import { generateOrderId, PIX_DISCOUNT } from "@/lib/data";
import { useLocation } from "wouter";
import { toast } from "sonner";
import AddressForm from "@/components/AddressForm";
import { useSigiloPay } from "@/hooks/useSigiloPay";

const PIX_KEY = "pagamentos@eggexpress.com.br";

// Simulated QR code SVG
function QRCodeSVG({ value }: { value: string }) {
  // Simple visual QR code placeholder
  return (
    <div className="qr-container inline-block">
      <div className="w-48 h-48 bg-white flex items-center justify-center relative overflow-hidden">
        <svg viewBox="0 0 100 100" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          {/* QR code pattern - decorative */}
          <rect x="5" y="5" width="30" height="30" fill="none" stroke="#1a0a00" strokeWidth="3"/>
          <rect x="10" y="10" width="20" height="20" fill="#1a0a00"/>
          <rect x="65" y="5" width="30" height="30" fill="none" stroke="#1a0a00" strokeWidth="3"/>
          <rect x="70" y="10" width="20" height="20" fill="#1a0a00"/>
          <rect x="5" y="65" width="30" height="30" fill="none" stroke="#1a0a00" strokeWidth="3"/>
          <rect x="10" y="70" width="20" height="20" fill="#1a0a00"/>
          {/* Data dots */}
          {[40,45,50,55,60].map(x => 
            [5,10,15,20,25,30,35,40,45,50,55,60,65,70,75,80,85,90].map(y => 
              Math.sin(x * y * 0.1) > 0.3 ? (
                <rect key={`${x}-${y}`} x={x} y={y} width="4" height="4" fill="#1a0a00" />
              ) : null
            )
          )}
          {[5,10,15,20,25,30,35].map(x => 
            [40,45,50,55,60,65,70,75,80,85,90].map(y => 
              Math.cos(x * y * 0.15) > 0.2 ? (
                <rect key={`${x}-${y}`} x={x} y={y} width="4" height="4" fill="#1a0a00" />
              ) : null
            )
          )}
          {/* Center logo area */}
          <rect x="42" y="42" width="16" height="16" fill="white"/>
          <text x="50" y="53" textAnchor="middle" fontSize="10" fill="#6B21A8">🥚</text>
        </svg>
      </div>
    </div>
  );
}

export default function Checkout() {
  const { items, total, pixTotal, shippingCost, clearCart } = useCart();
  const { address, isComplete } = useAddress();
  const [, navigate] = useLocation();
  const { generatePixQrCode, loading: pixLoading, paymentData, error: pixError, startPaymentVerification, stopPaymentVerification } = useSigiloPay();
  const [copied, setCopied] = useState(false);
  const [orderId] = useState(generateOrderId);
  const [timeLeft, setTimeLeft] = useState(15 * 60); // 15 minutes
  const [showAddressForm, setShowAddressForm] = useState(!isComplete);
  const [qrCodeGenerated, setQrCodeGenerated] = useState(false);

  const finalTotal = pixTotal + (total >= 35 ? 0 : shippingCost);
  const hasFreeShipping = total >= 35;

  useEffect(() => {
    if (items.length === 0) {
      navigate("/");
    }
  }, [items, navigate]);

  // Gerar QR Code quando endereço for preenchido
  useEffect(() => {
    let mounted = true;
    if (isComplete && !qrCodeGenerated && !paymentData && !pixLoading) {
      const valorSemDesconto = total + (total >= 35 ? 0 : shippingCost);
      
      console.log("🚀 Iniciando geração de QR Code para pedido:", orderId);
      
      generatePixQrCode(
        valorSemDesconto,
        orderId,
        `Pedido ${orderId} - EggExpress Delivery`
      ).then(data => {
        if (!mounted) return;
        
        if (data) {
          setQrCodeGenerated(true);
          console.log("✅ QR Code pronto no componente!");
          
          if (data.transactionId) {
            startPaymentVerification(data.transactionId, (status) => {
              if (status.status === "paid") {
                toast.success("✅ Pagamento confirmado com sucesso!");
                setTimeout(() => {
                  clearCart();
                  navigate("/obrigado");
                }, 1500);
              }
            });
          }
        } else {
          console.error("❌ Falha na geração do QR Code");
          // Tentar novamente após 3 segundos se houver erro
          setTimeout(() => {
            if (mounted) setQrCodeGenerated(false);
          }, 3000);
        }
      });
    }
    return () => {
      mounted = false;
      stopPaymentVerification();
    };
  }, [isComplete, qrCodeGenerated, paymentData, total, shippingCost, orderId, generatePixQrCode, startPaymentVerification, stopPaymentVerification, clearCart, navigate, pixLoading]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 0) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const handleCopyPix = () => {
    if (paymentData?.codigoPix) {
      navigator.clipboard.writeText(paymentData.codigoPix).catch(() => {});
    } else {
      navigator.clipboard.writeText(PIX_KEY).catch(() => {});
    }
    setCopied(true);
    toast.success("Chave Pix copiada!", { duration: 2000 });
    setTimeout(() => setCopied(false), 3000);
  };

  const handleConfirmPayment = () => {
    if (!isComplete) {
      toast.error("Preencha o endereço de entrega!");
      return;
    }
    clearCart();
    navigate("/obrigado");
  };

  if (items.length === 0) return null;

  // Show address form if not complete
  if (showAddressForm) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container max-w-2xl">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6 transition-colors font-semibold text-sm"
          >
            <ArrowLeft size={16} />
            Voltar às compras
          </button>
          <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6">
            <AddressForm onComplete={() => setShowAddressForm(false)} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container max-w-2xl">
        {/* Back button */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6 transition-colors font-semibold text-sm"
        >
          <ArrowLeft size={16} />
          Voltar às compras
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            💳 Finalizar Pedido — PIX
          </h1>
          <p className="text-gray-500 text-sm mt-1">Pedido #{orderId}</p>
        </div>

        {/* Timer urgency */}
        <div className="bg-red-50 border border-red-200 rounded-xl p-3 mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-red-700">
            <Clock size={16} />
            <span className="text-sm font-bold">Pague em até:</span>
          </div>
          <span className="font-black text-red-700 text-lg" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </span>
        </div>

        {/* Address display */}
        {address && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-4 flex items-start gap-3">
            <MapPin size={18} className="text-green-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-xs font-bold text-green-700 uppercase tracking-wide mb-1">Entregando em:</p>
              <p className="text-sm text-green-800 font-semibold">
                {address.street}, {address.number}
                {address.complement ? ` - ${address.complement}` : ""}
              </p>
              <p className="text-xs text-green-700 mt-0.5">
                {address.neighborhood} • {address.city}, {address.state}
              </p>
            </div>
            <button
              onClick={() => setShowAddressForm(true)}
              className="text-xs text-green-600 hover:text-green-800 font-bold underline flex-shrink-0"
            >
              Alterar
            </button>
          </div>
        )}

        {/* Order summary */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-5 mb-4">
          <h2 className="font-black text-gray-900 mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            📋 Resumo do Pedido
          </h2>
          <div className="space-y-3 mb-4">
            {items.map(item => (
              <div key={`${item.product.id}-${item.flavor}`} className="flex items-center gap-3">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-12 h-12 object-cover rounded-lg"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1585515320310-259814833e62?w=100&q=80";
                  }}
                />
                <div className="flex-1">
                  <p className="font-bold text-gray-900 text-sm">{item.quantity}x {item.product.name} {item.product.weight}</p>
                  <p className="text-xs text-gray-500">{item.flavor}</p>
                </div>
                <span className="font-bold text-gray-900">
                  R$ {(item.product.price * item.quantity).toFixed(2).replace('.', ',')}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-100 pt-3 space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Subtotal</span>
              <span>R$ {total.toFixed(2).replace('.', ',')}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className={hasFreeShipping ? 'text-green-600 font-semibold' : 'text-gray-600'}>
                Frete {hasFreeShipping ? '(GRÁTIS!)' : ''}
              </span>
              <span className={hasFreeShipping ? 'text-green-600 font-bold' : ''}>
                {hasFreeShipping ? 'R$ 0,00' : `R$ ${shippingCost.toFixed(2).replace('.', ',')}`}
              </span>
            </div>
            <div className="flex justify-between text-sm text-green-600 font-semibold">
              <span>Desconto Pix (5%)</span>
              <span>-R$ {(total * PIX_DISCOUNT).toFixed(2).replace('.', ',')}</span>
            </div>
            <div className="flex justify-between font-black text-xl text-gray-900 pt-2 border-t border-gray-100">
              <span>TOTAL PIX</span>
              <span style={{ color: 'oklch(0.38 0.18 295)' }}>
                R$ {finalTotal.toFixed(2).replace('.', ',')}
              </span>
            </div>
          </div>

          <div className="mt-3 bg-green-50 rounded-lg p-2.5 flex items-center gap-2">
            <Clock size={14} className="text-green-600" />
            <span className="text-xs text-green-700 font-semibold">
              Entrega estimada: 30 minutos após confirmação
            </span>
          </div>
        </div>

        {/* Social proof */}
        <div className="bg-purple-50 rounded-xl p-4 mb-4 border border-purple-100">
          <p className="text-xs font-bold text-purple-700 uppercase tracking-wide mb-2">
            🎯 Por que nossos clientes amam:
          </p>
          <div className="space-y-1.5">
            {[
              { text: '"Mais rápido que iFood!"', author: "Carlos, 5⭐" },
              { text: '"Ovo chegou intacto e lindo!"', author: "Fernanda, 5⭐" },
              { text: '"Atendimento excelente!"', author: "Roberto, 5⭐" },
            ].map(item => (
              <div key={item.author} className="flex items-center gap-2 text-sm">
                <CheckCircle size={13} className="text-green-500 flex-shrink-0" />
                <span className="text-gray-700">{item.text} — <strong>{item.author}</strong></span>
              </div>
            ))}
          </div>
        </div>

        {/* PIX payment */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-5 mb-4">
          <h2 className="font-black text-gray-900 mb-4 text-center" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            📱 Pague com PIX
          </h2>

          {/* Loading state */}
          {pixLoading && (
            <div className="flex flex-col items-center justify-center py-8">
              <Loader2 size={32} className="animate-spin text-purple-600 mb-2" />
              <p className="text-sm text-gray-600">Gerando QR Code...</p>
            </div>
          )}

          {/* Error state */}
          {pixError && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
              <p className="text-sm text-red-700 font-semibold">❌ Erro ao gerar QR Code:</p>
              <p className="text-xs text-red-600 mt-1 font-mono break-all">{pixError || 'Erro desconhecido'}</p>
            </div>
          )}

          {/* QR Code - Real from backend or fallback */}
          {!pixLoading && paymentData?.qrCode && (
            <>
              <div className="flex justify-center mb-4">
                <img
                  src={paymentData.qrCode}
                  alt="QR Code PIX"
                  className="w-48 h-48 rounded-lg shadow-md border-2 border-purple-200 object-contain"
                  onError={(e) => {
                    if (paymentData.codigoPix) {
                      (e.target as HTMLImageElement).src = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(paymentData.codigoPix)}`;
                    }
                  }}
                />
              </div>

              <p className="text-center text-sm text-gray-500 mb-3">
                Escaneie o QR Code ou copie a chave Pix abaixo
              </p>
              {paymentData.isFallback && (
                <p className="text-center text-xs text-yellow-600 mb-3 font-semibold">
                  ⚠️ QR Code gerado localmente (fallback)
                </p>
              )}
            </>
          )}

          {/* Pix key - Copia e Cola */}
          {!pixLoading && paymentData?.codigoPix && (
            <div className="bg-gray-50 rounded-xl p-3 flex items-center gap-3 mb-4">
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 mb-0.5">Chave Pix (Copia e Cola)</p>
                <p className="font-mono text-xs text-gray-900 break-all">{paymentData.codigoPix}</p>
              </div>
              <button
                onClick={handleCopyPix}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-bold transition-all flex-shrink-0 ${
                  copied
                    ? 'bg-green-100 text-green-700'
                    : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                }`}
              >
                {copied ? <CheckCircle size={14} /> : <Copy size={14} />}
                {copied ? 'Copiado!' : 'Copiar'}
              </button>
            </div>
          )}

          {/* Fallback Pix key if no payment data */}
          {!pixLoading && !paymentData?.codigoPix && (
            <div className="bg-gray-50 rounded-xl p-3 flex items-center gap-3 mb-4">
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 mb-0.5">Chave Pix (E-mail)</p>
                <p className="font-bold text-gray-900 text-sm truncate">{PIX_KEY}</p>
              </div>
              <button
                onClick={handleCopyPix}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-bold transition-all ${
                  copied
                    ? 'bg-green-100 text-green-700'
                    : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                }`}
              >
                {copied ? <CheckCircle size={14} /> : <Copy size={14} />}
                {copied ? 'Copiado!' : 'Copiar'}
              </button>
            </div>
          )}

          {/* Amount */}
          {paymentData?.valor && (
            <div className="bg-purple-50 rounded-xl p-3 text-center mb-4">
              <p className="text-sm text-gray-600">Valor a pagar:</p>
              <p className="text-3xl font-black" style={{ fontFamily: 'Montserrat, sans-serif', color: 'oklch(0.38 0.18 295)' }}>
                R$ {paymentData.valor.toFixed(2).replace('.', ',')}
              </p>
              <p className="text-xs text-green-600 mt-1 font-semibold">✅ 5% desconto Pix aplicado</p>
            </div>
          )}
          {!paymentData?.valor && (
            <div className="bg-purple-50 rounded-xl p-3 text-center mb-4">
              <p className="text-sm text-gray-600">Valor a pagar:</p>
              <p className="text-3xl font-black" style={{ fontFamily: 'Montserrat, sans-serif', color: 'oklch(0.38 0.18 295)' }}>
                R$ {finalTotal.toFixed(2).replace('.', ',')}
              </p>
            </div>
          )}

          {/* Trust badges */}
          <div className="flex justify-center gap-4 mb-4">
            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <Shield size={12} className="text-green-500" />
              Pagamento seguro
            </div>
            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <Truck size={12} className="text-purple-500" />
              Entrega garantida
            </div>
          </div>

          {/* WhatsApp button */}
          <Button
            onClick={() => {
              const valor = finalTotal.toFixed(2).replace('.', ',');
              const mensagem = `✅ PAGAMENTO CONFIRMADO!\n\nPedido: ${orderId}\nValor: R$ ${valor}\nEndereço: ${address?.street}, ${address?.number}\n\nObrigado pela compra! 🎉`;
              window.open(`https://wa.me/5511999999999?text=${encodeURIComponent(mensagem)}`, '_blank');
            }}
            disabled={!isComplete}
            className="w-full font-black text-lg py-6 rounded-xl shadow-lg hover:scale-[1.02] transition-transform disabled:opacity-50 disabled:cursor-not-allowed mb-3"
            style={{ background: isComplete ? 'linear-gradient(135deg, #25D366, #20BA5A)' : '#ccc' }}
          >
            📱 ENVIAR COMPROVANTE VIA WHATSAPP
          </Button>

          {/* Confirm button */}
          <Button
            onClick={handleConfirmPayment}
            disabled={!isComplete}
            className="w-full font-black text-lg py-6 rounded-xl shadow-lg hover:scale-[1.02] transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ background: isComplete ? 'linear-gradient(135deg, oklch(0.52 0.17 145), oklch(0.42 0.17 145))' : '#ccc' }}
          >
            ✅ JÁ PAGUEI — CONFIRMAR PEDIDO
          </Button>
          {!isComplete && (
            <p className="text-center text-xs text-red-500 mt-2 font-semibold">
              ⚠️ Preencha o endereço de entrega para continuar
            </p>
          )}
          <p className="text-center text-xs text-gray-400 mt-2">
            Clique após realizar o pagamento via Pix
          </p>
        </div>

        {/* WhatsApp support */}
        <div className="text-center">
          <a
            href="https://wa.me/5511999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gray-500 hover:text-green-600 transition-colors font-semibold"
          >
            💬 Precisa de ajuda? Fale conosco no WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

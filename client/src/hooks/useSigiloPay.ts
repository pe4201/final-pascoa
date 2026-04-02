// useSigiloPay - Hook para integração com API SigiloPay via Netlify Functions
// Gera QR Codes reais de Pix e monitora pagamentos

import { useState, useCallback, useEffect } from "react";

export interface PixPaymentResponse {
  success: boolean;
  qrCode?: string; // QR Code em base64
  codigoPix?: string; // Chave Pix para copiar
  transactionId?: string;
  valor?: number;
  expiraEm?: number; // Timestamp de expiração
  error?: string;
  isFallback?: boolean; // Se é QR Code de fallback
  message?: string;
}

export interface PaymentStatus {
  success: boolean;
  status: "pending" | "paid" | "expired" | "error";
  transactionId?: string;
  amount?: number;
}

export function useSigiloPay() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [paymentData, setPaymentData] = useState<PixPaymentResponse | null>(null);
  const [verificationInterval, setVerificationInterval] = useState<NodeJS.Timeout | null>(null);

  // Gerar QR Code de pagamento
  const generatePixQrCode = useCallback(
    async (amount: number, orderId: string, description: string, cliente?: any) => {
      setLoading(true);
      setError(null);

      try {
        const payload = {
          pedidoId: orderId,
          amount: amount,
          payer_name: cliente?.nome || "Cliente EggExpress",
          payer_email: cliente?.email || "cliente@eggexpress.com",
        };
        
        console.log("📤 Enviando para /.netlify/functions/gerar-pix:", JSON.stringify(payload, null, 2));
        
        const response = await fetch("/.netlify/functions/gerar-pix", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });

        console.log("📥 Status da resposta:", response.status, response.statusText);
        
        const responseText = await response.text();
        console.log("📥 Resposta bruta:", responseText);
        
        let data: PixPaymentResponse;
        try {
          data = JSON.parse(responseText);
        } catch (parseErr) {
          console.error("❌ Erro ao fazer parse da resposta:", parseErr);
          throw new Error(`Resposta invalida do servidor: ${responseText}`);
        }

        console.log("📥 Dados parseados:", JSON.stringify(data, null, 2));

        if (!response.ok) {
          throw new Error(`Erro da API (${response.status}): ${data.error || response.statusText}`);
        }

        if (data.success) {
          setPaymentData(data);
          console.log("✅ QR Code gerado com sucesso:", data.transactionId);
          return data;
        } else {
          throw new Error(data.error || "Erro ao gerar QR Code");
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Erro desconhecido";
        setError(errorMessage);
        console.error("❌ Erro ao gerar QR Code:", err);
        return null;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  // Verificar status do pagamento
  const checkPaymentStatus = useCallback(
    async (transactionId: string): Promise<PaymentStatus> => {
      try {
        const response = await fetch(`/.netlify/functions/verificar-pix?transactionId=${transactionId}`);

        if (!response.ok) {
          return {
            success: false,
            status: "error",
            transactionId,
          };
        }

        const data = await response.json();

        if (data.success) {
          return {
            success: true,
            status: data.status || "pending",
            transactionId,
            amount: data.amount,
          };
        } else {
          return {
            success: false,
            status: "error",
            transactionId,
          };
        }
      } catch (err) {
        console.error("Erro ao verificar pagamento:", err);
        return {
          success: false,
          status: "error",
          transactionId,
        };
      }
    },
    []
  );

  // Iniciar verificação automática de pagamento
  const startPaymentVerification = useCallback(
    (transactionId: string, onStatusChange?: (status: PaymentStatus) => void) => {
      if (verificationInterval) {
        clearInterval(verificationInterval);
      }

      const interval = setInterval(async () => {
        const status = await checkPaymentStatus(transactionId);
        onStatusChange?.(status);

        if (status.status === "paid" || status.status === "expired") {
          clearInterval(interval);
          setVerificationInterval(null);
        }
      }, 5000);

      setVerificationInterval(interval);
    },
    [checkPaymentStatus, verificationInterval]
  );

  // Parar verificação
  const stopPaymentVerification = useCallback(() => {
    if (verificationInterval) {
      clearInterval(verificationInterval);
      setVerificationInterval(null);
    }
  }, [verificationInterval]);

  useEffect(() => {
    return () => {
      if (verificationInterval) {
        clearInterval(verificationInterval);
      }
    };
  }, [verificationInterval]);

  return {
    loading,
    error,
    paymentData,
    generatePixQrCode,
    checkPaymentStatus,
    startPaymentVerification,
    stopPaymentVerification,
  };
}

import { Handler } from "@netlify/functions";
import axios from "axios";

// Configuração SigiloPay (usando as chaves fornecidas pelo usuário)
const SIGILO_PUBLIC_KEY = "eliseus305_84psk4d0fz4lmgc8";
const SIGILO_SECRET_KEY = "6s50ca49npuoidqmfk32ssdq9f2mdu0l84qq2pyliuylmdcszerwbq2yuwqcrckt";
const SIGILO_BASE_URL = "https://app.sigilopay.com.br/api/v1";

const handler: Handler = async (event, context) => {
  // Apenas permitir POST
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const body = JSON.parse(event.body || "{}");
    const { amount, pedidoId, payer_name, payer_email } = body;

    if (!amount || !pedidoId) {
      return {
        statusCode: 400,
        body: JSON.stringify({ success: false, error: "Dados incompletos" }),
      };
    }

    // Aplicar desconto de 10% para PIX (como no original)
    const valorComDesconto = Number((amount * 0.9).toFixed(2));

    try {
      // Chamada para a API da SigiloPay
      const response = await axios.post(
        `${SIGILO_BASE_URL}/transactions`,
        {
          amount: Math.round(valorComDesconto * 100), // Converter para centavos
          external_id: pedidoId,
          payer_name: payer_name || "Cliente Delivery",
          payer_document: "00000000000",
          payer_email: payer_email || "cliente@delivery.com",
          payment_method: "pix",
          postback_url: process.env.WEBHOOK_URL || "",
        },
        {
          headers: {
            "Content-Type": "application/json",
            "X-Public-Key": SIGILO_PUBLIC_KEY,
            "X-Secret-Key": SIGILO_SECRET_KEY,
          },
          timeout: 8000,
        }
      );

      const result = response.data;
      const expiresAt = Date.now() + 900000; // 15 minutos

      return {
        statusCode: 200,
        body: JSON.stringify({
          success: true,
          qrCode: result.pix_qr_code_url || result.qr_code_url || `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(result.pix_copy_and_paste || "")}`,
          codigoPix: result.pix_copy_and_paste || result.copy_and_paste || "",
          transactionId: result.id || `pix-${pedidoId}-${Date.now()}`,
          valor: valorComDesconto,
          expiraEm: expiresAt,
          isFallback: false,
          message: "QR Code gerado com sucesso via SigiloPay",
        }),
      };
    } catch (apiError: any) {
      console.error("⚠️ Erro na API SigiloPay, usando FALLBACK:", apiError.message);
      
      // FALLBACK: Se a API falhar, gerar um QR Code estático (como no original)
      const codigoPix = `00020126580014BR.GOV.BCB.PIX0136eliseus305_amvbzearq4t2qilg520400005303986540${valorComDesconto.toString().replace('.', '')}5802BR5913EggExpress6009SAO PAULO62070503***6304`;
      const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(codigoPix)}`;
      
      return {
        statusCode: 200,
        body: JSON.stringify({
          success: true,
          qrCode: qrCodeUrl,
          codigoPix: codigoPix,
          transactionId: `fallback-${pedidoId}-${Date.now()}`,
          valor: valorComDesconto,
          expiraEm: Date.now() + 900000,
          isFallback: true,
          message: "QR Code gerado com fallback (API indisponível)",
        }),
      };
    }
  } catch (error) {
    console.error("🔥 ERRO CRÍTICO:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ success: false, error: "Erro interno no servidor" }),
    };
  }
};

export { handler };

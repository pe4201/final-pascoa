import type { VercelRequest, VercelResponse } from '@vercel/node';
import axios from "axios";

// Configuração SigiloPay (usando as chaves reais do usuário)
const SIGILO_PUBLIC_KEY = "eliseus305_84psk4d0fz4lmgc8";
const SIGILO_SECRET_KEY = "6s50ca49npuoidqmfk32ssdq9f2mdu0l84qq2pyliuylmdcszerwbq2yuwqcrckt";
const SIGILO_BASE_URL = "https://app.sigilopay.com.br/api/v1";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Apenas permitir GET
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const transactionId = req.query.transactionId as string;

  if (!transactionId) {
    return res.status(400).json({ success: false, error: "ID da transação não fornecido" });
  }

  // Se for fallback, não temos como consultar na API real
  if (transactionId.startsWith("fallback-")) {
    return res.status(200).json({
      success: true,
      status: "pending", // Fallback sempre pendente até confirmação manual
      isFallback: true,
    });
  }

  try {
    // Consultar status na API da SigiloPay
    const response = await axios.get(
      `${SIGILO_BASE_URL}/transactions/${transactionId}`,
      {
        headers: {
          "X-Public-Key": SIGILO_PUBLIC_KEY,
          "X-Secret-Key": SIGILO_SECRET_KEY,
        },
      }
    );

    const result = response.data;
    let status = "pending";
    if (result.status === "paid" || result.status === "completed" || result.status === "COMPLETED") {
      status = "paid";
    }

    return res.status(200).json({
      success: true,
      status: status,
      amount: result.amount / 100,
    });
  } catch (error: any) {
    console.error("❌ Erro ao consultar transação:", error.response?.data || error.message);
    return res.status(200).json({
      success: true,
      status: "pending", // Em caso de erro na API, mantém como pendente
      error: "Erro ao consultar API",
    });
  }
}

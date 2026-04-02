import { Handler } from "@netlify/functions";
import axios from "axios";

// Configuração SigiloPay (usando as chaves fornecidas pelo usuário)
const SIGILO_PUBLIC_KEY = "eliseus305_84psk4d0fz4lmgc8";
const SIGILO_SECRET_KEY = "6s50ca49npuoidqmfk32ssdq9f2mdu0l84qq2pyliuylmdcszerwbq2yuwqcrckt";
const SIGILO_BASE_URL = "https://app.sigilopay.com.br/api/v1";

const handler: Handler = async (event, context) => {
  // Apenas permitir GET
  if (event.httpMethod !== "GET") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  const transactionId = event.queryStringParameters?.transactionId;

  if (!transactionId) {
    return {
      statusCode: 400,
      body: JSON.stringify({ success: false, error: "ID da transação não fornecido" }),
    };
  }

  // Se for fallback, não temos como consultar na API real
  if (transactionId.startsWith("fallback-")) {
    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        status: "pending", // Fallback sempre pendente até confirmação manual
        isFallback: true,
      }),
    };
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

    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        status: status,
        amount: result.amount / 100,
      }),
    };
  } catch (error: any) {
    console.error("❌ Erro ao consultar transação:", error.response?.data || error.message);
    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        status: "pending", // Em caso de erro na API, mantém como pendente
        error: "Erro ao consultar API",
      }),
    };
  }
};

export { handler };

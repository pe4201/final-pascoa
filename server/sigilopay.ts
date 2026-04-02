import axios from "axios";

export interface SigiloPayConfig {
  publicKey: string;
  secretKey: string;
}

export class SigiloPay {
  private publicKey: string;
  private secretKey: string;
  private baseUrl = "https://app.sigilopay.com.br/api/v1";

  constructor(config: SigiloPayConfig) {
    this.publicKey = config.publicKey;
    this.secretKey = config.secretKey;
  }

  /**
   * Gerar um QR Code Pix
   */
  async generatePix(data: {
    amount: number;
    external_id: string;
    payer_name?: string;
    payer_document?: string;
    payer_email?: string;
  }) {
    try {
      const response = await axios.post(
        `${this.baseUrl}/transactions`,
        {
          amount: Math.round(data.amount * 100), // Converter para centavos
          external_id: data.external_id,
          payer_name: data.payer_name || "Cliente Delivery",
          payer_document: data.payer_document || "00000000000",
          payer_email: data.payer_email || "cliente@delivery.com",
          payment_method: "pix",
          postback_url: process.env.WEBHOOK_URL || "",
        },
        {
          headers: {
            "Content-Type": "application/json",
            "X-Public-Key": this.publicKey,
            "X-Secret-Key": this.secretKey,
          },
          timeout: 8000, // Timeout de 8 segundos para evitar travamento
        }
      );

      return response.data;
    } catch (error: any) {
      console.error("❌ Erro SigiloPay API:", error.response?.data || error.message);
      throw error;
    }
  }

  /**
   * Consultar status de uma transação
   */
  async getTransaction(transactionId: string) {
    try {
      const response = await axios.get(
        `${this.baseUrl}/transactions/${transactionId}`,
        {
          headers: {
            "X-Public-Key": this.publicKey,
            "X-Secret-Key": this.secretKey,
          },
        }
      );

      return response.data;
    } catch (error: any) {
      console.error("❌ Erro ao consultar transação:", error.response?.data || error.message);
      throw error;
    }
  }
}

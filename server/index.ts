import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";
import { SigiloPay } from "./sigilopay.js"; // Usar .js por causa do ESM

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuração SigiloPay (usando as chaves fornecidas pelo usuário)
const sigiloPay = new SigiloPay({
  publicKey: "eliseus305_t6qa98klx96ga2zf",
  secretKey: "49pqxfjkrmqmu9t99t6g1sbbrbuo116fnny1jcvspi3ihmy5bwuclzkzysfzj1jm",
});

// Armazenamento em memória de transações
const transactions: Record<string, any> = {};

async function startServer() {
  const app = express();
  const server = createServer(app);

  // Middleware
  app.use(express.json());

  // CORS
  app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "POST, GET, OPTIONS");
    res.header("Access-Control-Allow-Headers", "Content-Type");
    next();
  });

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // ROTA PRINCIPAL: Gerar QR Code Pix REAL via SigiloPay
  app.post("/api/gerar-pix", async (req, res) => {
    try {
      const { pedidoId, valor, cliente } = req.body;

      console.log("📦 Gerando PIX REAL para pedido:", pedidoId);
      console.log("💰 Valor:", valor);

      if (!valor || valor <= 0) {
        return res.status(400).json({
          success: false,
          error: "Valor inválido",
        });
      }

      // Aplicar 5% desconto Pix
      const valorComDesconto = parseFloat((valor * 0.95).toFixed(2));
      const externalId = `pedido-${pedidoId}-${Date.now()}`;

      try {
        // Chamar API real da SigiloPay
        const result = await sigiloPay.generatePix({
          amount: valorComDesconto,
          external_id: externalId,
          payer_name: cliente?.nome || "Cliente Delivery",
          payer_email: cliente?.email || "cliente@delivery.com",
        });

        const transactionId = result.id || externalId;
        const expiresAt = Date.now() + 900000; // 15 minutos

        // Armazenar transação
        transactions[transactionId] = {
          id: transactionId,
          amount: valorComDesconto,
          status: "pending",
          createdAt: Date.now(),
          expiresAt: expiresAt,
          isFallback: false,
        };

        console.log("✅ QR Code REAL gerado com sucesso via SigiloPay!");

        return res.json({
          success: true,
          qrCode: result.pix_qr_code_url || result.qr_code_url || `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(result.pix_copy_and_paste || "")}`,
          codigoPix: result.pix_copy_and_paste || result.copy_and_paste || "",
          transactionId: transactionId,
          valor: valorComDesconto,
          expiraEm: expiresAt,
          isFallback: false,
          message: "QR Code gerado com sucesso via SigiloPay",
        });
      } catch (apiError: any) {
        console.error("⚠️ Erro na API SigiloPay, usando FALLBACK:", apiError.message);
        
        // FALLBACK: Se a API falhar, gerar um QR Code estático para não perder a venda
        const codigoPix = `00020126580014BR.GOV.BCB.PIX0136eliseus305_amvbzearq4t2qilg520400005303986540${valorComDesconto.toString().replace('.', '')}5802BR5913EggExpress6009SAO PAULO62070503***6304`;
        const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(codigoPix)}`;
        const fallbackId = `fallback-${pedidoId}-${Date.now()}`;

        transactions[fallbackId] = {
          id: fallbackId,
          amount: valorComDesconto,
          status: "pending",
          createdAt: Date.now(),
          expiresAt: Date.now() + 900000,
          isFallback: true,
        };

        return res.json({
          success: true,
          qrCode: qrCodeUrl,
          codigoPix: codigoPix,
          transactionId: fallbackId,
          valor: valorComDesconto,
          expiraEm: Date.now() + 900000,
          isFallback: true,
          message: "QR Code gerado com fallback (API indisponível)",
        });
      }
    } catch (error) {
      console.error("🔥 ERRO CRÍTICO:", error);
      return res.status(500).json({ success: false, error: "Erro interno no servidor" });
    }
  });

  // Verificar status de pagamento
  app.get("/api/verificar-pix/:transactionId", async (req, res) => {
    const { transactionId } = req.params;
    const transaction = transactions[transactionId];

    if (!transaction) {
      return res.status(404).json({
        success: false,
        error: "Transação não encontrada",
      });
    }

    // Se não for fallback, tentar consultar na API real
    if (!transaction.isFallback && transaction.status === "pending") {
      try {
        const result = await sigiloPay.getTransaction(transactionId);
        if (result.status === "paid" || result.status === "completed") {
          transaction.status = "paid";
        }
      } catch (e) {
        console.warn("⚠️ Erro ao consultar status na API:", transactionId);
      }
    }

    // Verificar se expirou
    if (transaction.status === "pending" && Date.now() > transaction.expiresAt) {
      transaction.status = "expired";
    }

    res.json({
      success: true,
      status: transaction.status,
      amount: transaction.amount,
    });
  });

  // Webhook para receber confirmações de pagamento da SigiloPay
  app.post("/webhook/sigilopay", (req, res) => {
    const { id, status, external_id } = req.body;

    console.log("🔔 Webhook recebido da SigiloPay:", { id, status, external_id });

    // Tentar achar pelo ID da transação ou ID externo
    const targetId = id || external_id;
    
    if (targetId && transactions[targetId]) {
      if (status === "paid" || status === "completed" || status === "COMPLETED") {
        transactions[targetId].status = "paid";
        console.log("✅ Pedido pago com sucesso:", targetId);
      }
    } else {
        // Procurar em todas as transações se o ID bater
        for (const tid in transactions) {
            if (tid === id || tid === external_id) {
                if (status === "paid" || status === "completed" || status === "COMPLETED") {
                    transactions[tid].status = "paid";
                    console.log("✅ Pedido pago com sucesso (busca profunda):", tid);
                }
                break;
            }
        }
    }

    res.json({ success: true });
  });

  // Servir arquivos estáticos
  const staticPath =
    process.env.NODE_ENV === "production"
      ? path.resolve(__dirname, "public")
      : path.resolve(__dirname, "..", "dist", "public");

  app.use(express.static(staticPath));

  // Handle client-side routing
  app.get("*", (_req, res) => {
    res.sendFile(path.join(staticPath, "index.html"));
  });

  const port = process.env.PORT || 3000;

  server.listen(port, () => {
    console.log(`🚀 Server running on http://localhost:${port}/`);
  });
}

startServer().catch(console.error);

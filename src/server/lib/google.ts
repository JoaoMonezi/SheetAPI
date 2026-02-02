import { google } from "googleapis";
import { db } from "~/server/db";
import { accounts } from "~/server/db/schema";
import { eq, and } from "drizzle-orm"; // Correção: eq e and vem do drizzle-orm, não do pg-core
export const driveService = {
  // Função Mágica: Pega o cliente do Google autenticado
  async getAuthedClient(userId: string) {
    // 1. Busca as credenciais desse usuário no banco
    const account = await db.query.accounts.findFirst({
      where: and(
        eq(accounts.userId, userId),
        eq(accounts.provider, "google")
      ),
    });
    if (!account || !account.refresh_token) {
      throw new Error("Usuário não conectou o Google Drive ainda!");
    }
    // 2. Configura a biblioteca do Google com nossas chaves secretas
    const oauth2Client = new google.auth.OAuth2(
      process.env.AUTH_GOOGLE_ID,
      process.env.AUTH_GOOGLE_SECRET
    );
    // 3. Coloca os tokens que pegamos do banco
    oauth2Client.setCredentials({
      access_token: account.access_token,
      refresh_token: account.refresh_token,
      // O Google usa milisegundos, às vezes o banco salva em segundos.
      // Se tiver expiry_date (Google) ou expires_at (NextAuth), usamos.
      expiry_date: account.expires_at ? account.expires_at * 1000 : undefined,
    });
    // 4. O Pulo do Gato: A biblioteca faz refresh automático se precisar!
    // Mas se o refresh acontecer, seria bom salvar o novo token no banco (opcional avançado)
    return google.drive({ version: "v3", auth: oauth2Client });
  },
  // Função Prática: Lista só as pastas
  async listFolders(userId: string) {
    const drive = await this.getAuthedClient(userId);
    const response = await drive.files.list({
      // Query language do Google Drive: "mimeType é pasta e não está na lixeira"
      q: "mimeType = 'application/vnd.google-apps.folder' and trashed = false",
      fields: "files(id, name)",
      pageSize: 50, // Limite para não explodir
    });
    return response.data.files || [];
  },
};
import { writeFile, unlink } from "fs/promises";
import { join } from "path";
import { existsSync, mkdirSync } from "fs";

/**
 * Salva um arquivo de áudio temporariamente
 * Em produção, você deve usar Cloudflare R2 ou outro serviço de storage
 */
export async function saveAudioFile(
  buffer: Buffer,
  filename: string
): Promise<string> {
  const uploadsDir = join(process.cwd(), "uploads", "audio");
  
  // Criar diretório se não existir
  if (!existsSync(uploadsDir)) {
    mkdirSync(uploadsDir, { recursive: true });
  }

  const filePath = join(uploadsDir, filename);
  await writeFile(filePath, buffer);

  // Retornar URL pública (em produção, isso seria a URL do Cloudflare R2)
  const baseUrl = process.env.PUBLIC_URL || "http://localhost:3001";
  return `${baseUrl}/uploads/audio/${filename}`;
}

/**
 * Remove um arquivo de áudio
 */
export async function deleteAudioFile(filename: string): Promise<void> {
  const filePath = join(process.cwd(), "uploads", "audio", filename);
  
  try {
    await unlink(filePath);
  } catch (error) {
    console.error("Erro ao deletar arquivo:", error);
  }
}


"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { AudioPlayer } from "@/components/AudioPlayer";
import { Loader2 } from "lucide-react";
import api from "@/lib/api";

export default function GeneratePage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [prompt, setPrompt] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [trackId, setTrackId] = useState<string | null>(null);

  const generateMutation = useMutation({
    mutationFn: async (text: string) => {
      const response = await api.post("/api/generate", { prompt: text });
      return response.data;
    },
    onSuccess: (data) => {
      setPreviewUrl(data.previewUrl);
      setTrackId(data.trackId);
    },
  });

  const handleGenerate = () => {
    if (!prompt.trim() || !session) {
      if (!session) {
        router.push("/api/auth/signin");
      }
      return;
    }
    generateMutation.mutate(prompt);
  };

  if (!session) {
    router.push("/api/auth/signin");
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-12 max-w-4xl">
        <Card>
          <CardHeader>
            <CardTitle>Gerar Nova Música</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <label className="text-sm font-medium mb-2 block">
                Descreva o tipo de música que você deseja
              </label>
              <Textarea
                placeholder="Ex: Uma música eletrônica animada para festa, com batidas fortes e melodia cativante..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={6}
                className="resize-none"
              />
            </div>
            <Button
              onClick={handleGenerate}
              disabled={generateMutation.isPending || !prompt.trim()}
              className="w-full"
            >
              {generateMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Gerando...
                </>
              ) : (
                "Gerar Música"
              )}
            </Button>

            {generateMutation.error && (
              <div className="p-4 bg-destructive/10 text-destructive rounded-md">
                Erro ao gerar música. Tente novamente.
              </div>
            )}

            {previewUrl && (
              <div className="space-y-4 pt-6 border-t">
                <h3 className="font-semibold">Prévia da Música</h3>
                <AudioPlayer src={previewUrl} />
                {trackId && (
                  <div className="flex gap-4">
                    <Button
                      variant="outline"
                      onClick={async () => {
                        try {
                          // Redirecionar para página de pagamento
                          const response = await api.post("/api/payment", {
                            trackId,
                          });
                          if (response.data.url) {
                            window.location.href = response.data.url;
                          }
                        } catch (error) {
                          console.error("Erro ao processar pagamento:", error);
                        }
                      }}
                    >
                      Comprar e Baixar
                    </Button>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
}


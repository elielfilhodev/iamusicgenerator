"use client";

import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AudioPlayer } from "@/components/AudioPlayer";
import { Button } from "@/components/ui/button";
import { Loader2, Download } from "lucide-react";
import api from "@/lib/api";

export default function LibraryPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const success = searchParams.get("success");
    const canceled = searchParams.get("canceled");
    
    if (success) {
      // Recarregar dados após pagamento bem-sucedido
      window.location.search = "";
    }
  }, [searchParams]);

  const { data: tracks, isLoading, refetch } = useQuery({
    queryKey: ["tracks"],
    queryFn: async () => {
      const response = await api.get("/api/tracks");
      return response.data;
    },
    enabled: !!session,
  });

  useEffect(() => {
    if (searchParams.get("success")) {
      refetch();
    }
  }, [searchParams, refetch]);

  if (!session) {
    router.push("/api/auth/signin");
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-8">Minha Biblioteca</h1>
        {isLoading ? (
          <div className="flex justify-center items-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : tracks && tracks.length > 0 ? (
          <div className="grid gap-6">
            {tracks.map((track: any) => (
              <Card key={track.id}>
                <CardHeader>
                  <CardTitle>{track.title}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {new Date(track.createdAt).toLocaleDateString("pt-BR")}
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <AudioPlayer src={track.audioUrl} />
                  {track.paymentStatus === "paid" ? (
                    <Button
                      variant="outline"
                      onClick={() => {
                        window.open(track.audioUrl, "_blank");
                      }}
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Baixar
                    </Button>
                  ) : (
                    <Button
                      onClick={async () => {
                        try {
                          const response = await api.post("/api/payment", {
                            trackId: track.id,
                          });
                          if (response.data.url) {
                            window.location.href = response.data.url;
                          }
                        } catch (error) {
                          console.error("Erro ao processar pagamento:", error);
                        }
                      }}
                    >
                      Comprar para Baixar
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">
                Você ainda não gerou nenhuma música. Comece criando uma!
              </p>
            </CardContent>
          </Card>
        )}
      </main>
      <Footer />
    </div>
  );
}

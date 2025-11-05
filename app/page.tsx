import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Music, Sparkles, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Crie Músicas com
            <br />
            <span className="text-primary">Inteligência Artificial</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            Descreva o tipo de música que você deseja e nossa IA criará uma
            composição única e personalizada para você.
          </p>
          <Link href="/generate">
            <Button size="lg" className="text-lg px-8 py-6">
              Gerar Música
            </Button>
          </Link>
        </section>

        <section className="container mx-auto px-4 py-20">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Sparkles className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">IA Avançada</h3>
              <p className="text-muted-foreground">
                Utilize o poder da inteligência artificial para criar músicas
                profissionais
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Zap className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Geração Rápida</h3>
              <p className="text-muted-foreground">
                Receba sua música em minutos, não em horas ou dias
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Music className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Qualidade Premium</h3>
              <p className="text-muted-foreground">
                Músicas de alta qualidade prontas para uso comercial
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}


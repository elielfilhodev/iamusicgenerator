"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Music } from "lucide-react";

export function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="border-b">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <Music className="h-6 w-6" />
            Gerador de Músicas
          </Link>
          <div className="flex items-center gap-4">
            {session ? (
              <>
                <Link href="/library">
                  <Button variant="ghost">Biblioteca</Button>
                </Link>
                <Link href="/profile">
                  <Button variant="ghost">Perfil</Button>
                </Link>
                <Button variant="outline" onClick={() => signOut()}>
                  Sair
                </Button>
              </>
            ) : (
              <>
                <Link href="/api/auth/signin">
                  <Button variant="ghost">Entrar</Button>
                </Link>
                <Link href="/api/auth/signin">
                  <Button>Começar</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}


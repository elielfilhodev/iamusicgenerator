"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TestConnectionPage() {
    const [result, setResult] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    const testConnection = async () => {
        setLoading(true);
        setResult(null);

        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

            // Teste 1: Health check
            const healthResponse = await fetch(`${apiUrl}/health`);
            const healthData = await healthResponse.json();

            // Teste 2: Login mock
            const loginResponse = await fetch(`${apiUrl}/api/auth/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email: "teste@teste.com",
                    password: "123456",
                }),
            });

            const loginData = await loginResponse.json();

            setResult({
                success: true,
                apiUrl,
                health: {
                    status: healthResponse.status,
                    data: healthData,
                },
                login: {
                    status: loginResponse.status,
                    data: loginData,
                },
            });
        } catch (error: any) {
            setResult({
                success: false,
                error: error.message,
                code: error.code,
                apiUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <Card className="w-full max-w-2xl">
                <CardHeader>
                    <CardTitle>Teste de Conexão com Backend</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <p className="text-sm text-muted-foreground mb-4">
                            Esta página testa a conexão entre o frontend e o backend.
                        </p>
                        <Button onClick={testConnection} disabled={loading}>
                            {loading ? "Testando..." : "Testar Conexão"}
                        </Button>
                    </div>

                    {result && (
                        <div className="mt-6 space-y-4">
                            <div className="p-4 rounded-md bg-muted">
                                <h3 className="font-semibold mb-2">
                                    {result.success ? "✅ Sucesso" : "❌ Erro"}
                                </h3>
                                <pre className="text-xs overflow-auto">
                                    {JSON.stringify(result, null, 2)}
                                </pre>
                            </div>

                            {!result.success && (
                                <div className="p-4 rounded-md bg-destructive/10 text-destructive">
                                    <h4 className="font-semibold mb-2">Possíveis Soluções:</h4>
                                    <ul className="list-disc list-inside space-y-1 text-sm">
                                        <li>Verifique se o backend está rodando na porta 3001</li>
                                        <li>Verifique se a variável NEXT_PUBLIC_API_URL está configurada</li>
                                        <li>Verifique se MOCK_MODE=true está no server/.env</li>
                                        <li>Verifique o console do backend para erros</li>
                                    </ul>
                                </div>
                            )}
                        </div>
                    )}

                    <div className="mt-6 p-4 rounded-md bg-blue-50 dark:bg-blue-950">
                        <h4 className="font-semibold mb-2">Variáveis de Ambiente:</h4>
                        <pre className="text-xs">
                            {`NEXT_PUBLIC_API_URL: ${process.env.NEXT_PUBLIC_API_URL || "Não definido (usando http://localhost:3001)"}`}
                        </pre>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}


import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import axios from "axios";

const handler = NextAuth({
  secret: process.env.NEXTAUTH_SECRET || "fallback-secret-key-change-in-production",
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        try {
          const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

          console.log("🔐 Tentando fazer login...");
          console.log("   URL:", `${apiUrl}/api/auth/login`);
          console.log("   Email:", credentials.email);

          const response = await axios.post(
            `${apiUrl}/api/auth/login`,
            {
              email: credentials.email,
              password: credentials.password,
            },
            {
              timeout: 10000,
              validateStatus: (status) => status < 500, // Aceita 4xx mas não 5xx
              headers: {
                "Content-Type": "application/json",
              },
            }
          );

          console.log("✅ Resposta recebida:", {
            status: response.status,
            hasData: !!response.data,
            hasUser: !!(response.data && response.data.user),
          });

          // Verifica se a resposta tem dados válidos
          if (response.data && response.data.user) {
            console.log("✅ Login bem-sucedido!");
            return {
              id: response.data.user.id,
              email: response.data.user.email,
              name: response.data.user.name,
            };
          }

          console.error("❌ Resposta inválida do backend:", response.data);
          return null;
        } catch (error: any) {
          // Log detalhado do erro
          const errorDetails = {
            message: error.message,
            code: error.code,
            response: error.response?.data,
            status: error.response?.status,
            apiUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001",
          };

          console.error("❌ Erro ao fazer login:", errorDetails);

          // Se o backend não estiver disponível
          if (error.code === "ECONNREFUSED" || error.code === "ETIMEDOUT") {
            console.error("⚠️ Backend não está disponível!");
            console.error("   URL tentada:", errorDetails.apiUrl);
            console.error("   Verifique se o servidor está rodando: cd server && npm run dev");
          }

          // Se a resposta não for JSON válido
          if (error.response && typeof error.response.data === "string") {
            console.error("⚠️ Resposta não é JSON válido:", error.response.data);
          }

          // Retorna null para que o NextAuth mostre erro de credenciais
          return null;
        }
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/api/auth/signin",
    error: "/api/auth/signin",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
      }
      return session;
    },
  },
});

export { handler as GET, handler as POST };


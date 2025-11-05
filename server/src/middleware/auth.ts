import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface AuthRequest extends Request {
  userId?: string;
}

export const authenticateToken = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: "Token não fornecido" });
  }

  try {
    // Se o token for um JWT válido, decodifica
    // Se não for JWT (ex: userId direto), tenta usar como userId
    let userId: string;
    
    try {
      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET || "your-secret-key"
      ) as { userId: string };
      userId = decoded.userId;
    } catch {
      // Se não for JWT válido, pode ser userId direto (para desenvolvimento)
      // Em produção, sempre use JWT
      userId = token;
    }
    
    req.userId = userId;
    next();
  } catch (error) {
    return res.status(403).json({ error: "Token inválido" });
  }
};


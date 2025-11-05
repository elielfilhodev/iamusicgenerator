import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import authRoutes from "./routes/auth";
import generateRoutes from "./routes/generate";
import tracksRoutes from "./routes/tracks";
import paymentRoutes from "./routes/payment";
import userRoutes from "./routes/user";
import voiceRoutes from "./routes/voices";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Servir arquivos de áudio estáticos
app.use(
  "/uploads/audio",
  express.static(path.join(process.cwd(), "uploads", "audio"))
);

app.use("/api/auth", authRoutes);
app.use("/api/generate", generateRoutes);
app.use("/api/tracks", tracksRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/user", userRoutes);
app.use("/api/voices", voiceRoutes);

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


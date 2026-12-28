import express from "express";
import cors from "cors";
import helmet from "helmet";
import { z } from "zod";

const app = express();
const port = Number(process.env.PORT ?? 4000);
const allowedOrigin = process.env.WEB_ORIGIN ?? "http://localhost:3000";

app.use(helmet());
app.use(cors({ origin: allowedOrigin }));
app.use(express.json({ limit: "1mb" }));

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "chatpro-api", version: "0.1.0", timestamp: new Date().toISOString() });
});

app.get("/api/v1", (_req, res) => {
  res.json({ name: "ChatPro API", version: "v1", status: "scaffold-ready" });
});

const taskSchema = z.object({
  title: z.string().trim().min(1).max(160),
  description: z.string().trim().max(2000).optional()
});

app.post("/api/v1/tasks/validate", (req, res) => {
  const parsed = taskSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_task", details: parsed.error.flatten() });
    return;
  }
  res.status(202).json({ accepted: true, task: parsed.data, note: "Validación inicial; la ejecución se implementará con el motor de tareas y permisos." });
});

app.use((_req, res) => res.status(404).json({ error: "not_found" }));

app.listen(port, () => {
  console.log(`ChatPro API listening on :${port}`);
});

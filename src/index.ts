import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { investorsRouter } from "./routes/investors.js";

dotenv.config();

const app = express();
const port = Number(process.env.PORT ?? 3001);
const corsOrigin = process.env.CORS_ORIGIN ?? "http://localhost:5173";

app.use(
  cors({
    origin: corsOrigin,
    methods: ["GET", "POST"],
  })
);
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/investors", investorsRouter);

app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});

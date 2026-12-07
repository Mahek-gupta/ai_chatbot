import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { fileURLToPath } from "node:url";
import mongoose from "mongoose";
import chatRouter from "./routes/chat.js";
import pagesRouter from "./routes/pages.js";
import submissionsRouter from "./routes/submissions.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import { seedPages } from "./data/seed.js";

dotenv.config({ path: fileURLToPath(new URL("../.env", import.meta.url)) });

const app = express();
const port = Number(process.env.PORT) || 5000;

app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json({ limit: "20kb" }));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", database: mongoose.connection.readyState === 1 ? "connected" : "disconnected" });
});
// app.use("/api/pages", pagesRouter);
app.use(["/api/pages", "/pages"], pagesRouter);
app.use("/api/chat", chatRouter);
app.use("/api", submissionsRouter);
app.use(notFoundHandler);
app.use(errorHandler);

async function start() {
  if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is required.");
  await mongoose.connect(process.env.MONGODB_URI);
  await seedPages();
  await new Promise((resolve, reject) => {
    const server = app.listen(port, () => {
      console.log(`API listening at http://localhost:${port}`);
      resolve();
    });
    server.once("error", reject);
  });
}

start().catch((error) => {
  if (error.code === "EADDRINUSE") {
    console.error(`Port ${port} is already in use. Stop the other API process or set a different PORT in backend/.env.`);
    process.exitCode = 1;
    return;
  }
  console.error("Could not start the API:", error);
  process.exitCode = 1;
});

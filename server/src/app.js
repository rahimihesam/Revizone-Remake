import express from "express";
import cors from "cors";

import apiRoutes from "#api/index.js";
import { notFound } from "#middlewares/notFound.middleware.js";
import { errorHandler } from "#middlewares/errorHandler.middleware.js";

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json());

app.use("/api", apiRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;

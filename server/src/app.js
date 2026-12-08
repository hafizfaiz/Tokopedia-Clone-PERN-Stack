import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import testRoutes from "./routes/test.routes.js";

dotenv.config();

const app = express();

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL,
  })
);

app.use(express.json());

// Routes
app.get("/", (req, res) => {
  res.json({
    message: "Tokopedia Clone API is running",
  });
});

app.use("/api/test", testRoutes);

export default app;
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import equipmentRoutes from "./routes/equipment.routes.js";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(express.json());

// API routes
app.use("/api/equipment", equipmentRoutes);

// Serve React build
app.use(express.static(path.join(__dirname, "public")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(5000, () => {
  console.log("App running on http://localhost:5000");
});

import express from "express"
import cors from "cors"
import "dotenv/config"
import { healthRoutes } from "./routes/health.routes.js";
import { clipboardRoutes } from "./routes/clipboard.routes.js";

const app = express();
const PORT = process.env.SERVER_PORT || 3000;

app.use(express.json());
app.use(cors());

app.use("/api", healthRoutes)
app.use("/api", clipboardRoutes)

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on port ${PORT}`);
});
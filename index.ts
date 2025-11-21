import express from "express";
import cors from "cors";
import { db } from "./config/firebase.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("FitControl API v2 funcionando ✔️");
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`🚀 API escuchando en puerto ${PORT}`));

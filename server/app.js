import express from "express";
import cors from "cors";

import "./config/db.js";

import preguntasRoutes from "./routes/preguntas.routes.js";
import entrevistasRoutes from "./routes/entrevistas.routes.js";
import usuariosRoutes from "./routes/usuarios.routes.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();

app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {

    res.send("API de New Laboral funcionando");

});

app.use("/api/entrevistas", entrevistasRoutes);

app.use("/api/usuarios", usuariosRoutes);

app.use("/api/auth", authRoutes);

app.use("/api/preguntas", preguntasRoutes);

export default app;
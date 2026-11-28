import { Router } from "express";

import {
    login,
    perfilProtegido
} from "../controllers/authController.js";

import { verificarToken } from "../middleware/authMiddleware.js";
import { verificarRol } from "../middleware/rolMiddleware.js";

const router = Router();

router.post("/login", login);

router.get(
    "/perfil",
    verificarToken,
    perfilProtegido
);

router.get(
    "/admin",
    verificarToken,
    verificarRol("admin"),
    perfilProtegido
);

export default router;
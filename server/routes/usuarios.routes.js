import { Router } from "express";

import {
    obtenerUsuarios,
    registrarUsuario
} from "../controllers/usuarios.controller.js";

import {
    verificarToken
} from "../middleware/authMiddleware.js";

import {
    verificarRol
} from "../middleware/rolMiddleware.js";


const router = Router();


// =====================================
// Obtener todos los usuarios (solo administrador)
// =====================================
router.get(
    "/",
    verificarToken,
    verificarRol("admin"),
    obtenerUsuarios
);


// =====================================
// Registrar usuario
// =====================================
router.post(
    "/",
    registrarUsuario
);


export default router;
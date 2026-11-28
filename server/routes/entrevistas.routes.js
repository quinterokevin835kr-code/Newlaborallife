import { Router } from "express";

import {
    obtenerEntrevistas,
    obtenerMisEntrevistas,
    obtenerMiEntrevista,
    registrarEntrevista,
    generarEntrevista,
    finalizarEntrevista,
    actualizarPuntaje,
    evaluarEntrevistaController
} from "../controllers/entrevistas.controller.js";

import {
    verificarToken
} from "../middleware/authMiddleware.js";

import {
    verificarPropiedadEntrevista
} from "../middleware/propiedadEntrevistaMiddleware.js";

import {
    verificarRol
} from "../middleware/rolMiddleware.js";


const router = Router();


// =====================================
// Obtener todas las entrevistas
// =====================================

router.get(
    "/",
    verificarToken,
    verificarRol("admin"),
    obtenerEntrevistas
);


// =====================================
// Obtener entrevistas del usuario
// =====================================

router.get(
    "/mis-entrevistas",
    verificarToken,
    obtenerMisEntrevistas
);


// =====================================
// Generar entrevista con IA
// =====================================

router.post(
    "/generar",
    verificarToken,
    generarEntrevista
);


// =====================================
// Obtener una entrevista propia
// =====================================

router.get(
    "/:entrevistaId/mia",
    verificarToken,
    verificarPropiedadEntrevista,
    obtenerMiEntrevista
);


// =====================================
// Registrar una entrevista
// =====================================

router.post(
    "/",
    verificarToken,
    verificarRol("admin"),
    registrarEntrevista
);


// =====================================
// Finalizar una entrevista
// =====================================

router.put(
    "/:entrevistaId/finalizar",
    verificarToken,
    verificarPropiedadEntrevista,
    finalizarEntrevista
);


// =====================================
// Actualizar puntaje
// =====================================

router.put(
    "/:entrevistaId/puntaje",
    verificarToken,
    verificarPropiedadEntrevista,
    actualizarPuntaje
);


// =====================================
// Evaluar entrevista
// =====================================

router.put(
    "/:entrevistaId/evaluar",
    verificarToken,
    verificarPropiedadEntrevista,
    evaluarEntrevistaController
);


export default router;
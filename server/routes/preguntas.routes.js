import { Router } from "express";

import {
    listarPreguntasPorEntrevista,
    registrarPregunta,
    responderPregunta,
    siguientePregunta,
    listarRespuestasDeEntrevista,
    validarEntrevista
} from "../controllers/preguntas.controller.js";

import {
    verificarToken
} from "../middleware/authMiddleware.js";

import {
    verificarPropiedadEntrevista
} from "../middleware/propiedadEntrevistaMiddleware.js";

import {
    verificarPropiedadPregunta
} from "../middleware/propiedadPreguntaMiddleware.js";

import {
    verificarRol
} from "../middleware/rolMiddleware.js";


const router = Router();


router.get(
    "/:entrevistaId",
    verificarToken,
    verificarPropiedadEntrevista,
    listarPreguntasPorEntrevista
);


router.post(
    "/",
    verificarToken,
    verificarRol("admin"),
    registrarPregunta
);


router.put(
    "/:preguntaId/respuesta",
    verificarToken,
    verificarPropiedadPregunta,
    responderPregunta
);


router.get(
    "/:entrevistaId/siguiente",
    verificarToken,
    verificarPropiedadEntrevista,
    siguientePregunta
);


router.get(
    "/:entrevistaId/respuestas",
    verificarToken,
    verificarPropiedadEntrevista,
    listarRespuestasDeEntrevista
);


router.get(
    "/:entrevistaId/validar",
    verificarToken,
    verificarPropiedadEntrevista,
    validarEntrevista
);


export default router;
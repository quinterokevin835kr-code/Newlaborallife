import {
    obtenerPreguntaPorId
} from "../models/preguntas.model.js";

import {
    obtenerEntrevistaUsuario
} from "../services/entrevistas.service.js";

export const verificarPropiedadPregunta = async (
    req,
    res,
    next
) => {
    try {
        if (!req.usuario) {
            return res.status(401).json({
                mensaje:
                    "Usuario no autenticado."
            });
        }

        const { preguntaId } =
            req.params;

        const pregunta =
            await obtenerPreguntaPorId(
                preguntaId
            );

        if (!pregunta) {
            return res.status(404).json({
                mensaje:
                    "No se encontró la pregunta."
            });
        }

        const correo =
            req.usuario.correo;

        await obtenerEntrevistaUsuario(
            pregunta.entrevista_id,
            correo
        );

        next();

    } catch (error) {
        return res.status(
            error.statusCode || 500
        ).json({
            mensaje:
                error.message
        });
    }
};
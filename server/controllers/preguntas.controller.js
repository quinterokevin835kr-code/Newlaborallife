import {
    obtenerPreguntas,
    crearPregunta,
    responderPregunta as responderPreguntaService,
    obtenerSiguientePreguntaService,
    obtenerRespuestasDeEntrevista,
    validarEntrevistaCompleta
} from "../services/preguntas.service.js";


// =====================================
// Obtener preguntas por entrevista
// =====================================
export const listarPreguntasPorEntrevista = async (req, res) => {

    try {

        const { entrevistaId } = req.params;

        const preguntas =
            await obtenerPreguntas(entrevistaId);

        res.status(200).json({
            total: preguntas.length,
            datos: preguntas
        });

    } catch (error) {

        res.status(500).json({
            mensaje: error.message
        });

    }
};


// =====================================
// Registrar una pregunta
// =====================================
export const registrarPregunta = async (req, res) => {

    try {

        const pregunta =
            await crearPregunta(req.body);

        res.status(201).json({
            mensaje: "Pregunta registrada correctamente",
            pregunta
        });

    } catch (error) {

        res.status(500).json({
            mensaje: error.message
        });

    }
};


// =====================================
// Responder una pregunta
// =====================================
export const responderPregunta = async (req, res) => {

    try {

        const { preguntaId } = req.params;

        const { respuesta } = req.body;

        const resultado =
            await responderPreguntaService(
                preguntaId,
                respuesta
            );

        res.status(200).json({
            mensaje: "Respuesta registrada correctamente",
            resultado
        });

    } catch (error) {

        res.status(500).json({
            mensaje: error.message
        });

    }
};


// =====================================
// Obtener siguiente pregunta pendiente
// =====================================
export const siguientePregunta = async (req, res) => {

    try {

        const { entrevistaId } = req.params;

        const pregunta =
            await obtenerSiguientePreguntaService(entrevistaId);

        if (!pregunta) {

            return res.status(404).json({
                mensaje: "No hay preguntas pendientes para esta entrevista."
            });

        }

        res.status(200).json({
            pregunta
        });

    } catch (error) {

        res.status(500).json({
            mensaje: error.message
        });

    }
};


// =====================================
// Obtener respuestas de una entrevista
// =====================================
export const listarRespuestasDeEntrevista = async (req, res) => {

    try {

        const { entrevistaId } = req.params;

        const respuestas =
            await obtenerRespuestasDeEntrevista(entrevistaId);

        res.status(200).json({
            total: respuestas.length,
            datos: respuestas
        });

    } catch (error) {

        res.status(500).json({
            mensaje: error.message
        });

    }
};


// =====================================
// Validar entrevista completa
// =====================================
export const validarEntrevista = async (req, res) => {

    try {

        const { entrevistaId } = req.params;

        const resultado =
            await validarEntrevistaCompleta(entrevistaId);

        res.status(200).json({
            mensaje: resultado.completa
                ? "La entrevista está completa."
                : "La entrevista todavía no está completa.",
            completa: resultado.completa,
            totalRespuestas: resultado.totalRespuestas
        });

    } catch (error) {

        res.status(500).json({
            mensaje: error.message
        });

    }
};
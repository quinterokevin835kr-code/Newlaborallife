import {
    obtenerPreguntasPorEntrevista,
    insertarPregunta,
    actualizarRespuesta,
    actualizarPuntajePregunta,
    obtenerSiguientePregunta,
    obtenerPreguntasRespondidas,
    obtenerPreguntasParaEvaluacion as obtenerPreguntasParaEvaluacionModel
} from "../models/preguntas.model.js";


// =====================================
// Obtener preguntas por entrevista
// =====================================
export const obtenerPreguntas = async (entrevistaId) => {

    const preguntas =
        await obtenerPreguntasPorEntrevista(
            entrevistaId
        );

    return preguntas;
};


// =====================================
// Crear una pregunta
// =====================================
export const crearPregunta = async (datos) => {

    const pregunta =
        await insertarPregunta(datos);

    return pregunta;
};


// =====================================
// Responder una pregunta
// =====================================
export const responderPregunta = async (
    preguntaId,
    respuesta
) => {

    const resultado =
        await actualizarRespuesta(
            preguntaId,
            respuesta
        );

    return resultado;
};


// =====================================
// Guardar puntaje de una pregunta
// =====================================
export const guardarPuntajePregunta = async (
    preguntaId,
    puntaje
) => {

    const resultado =
        await actualizarPuntajePregunta(
            preguntaId,
            puntaje
        );

    return resultado;
};


// =====================================
// Obtener siguiente pregunta pendiente
// =====================================
export const obtenerSiguientePreguntaService = async (
    entrevistaId
) => {

    const pregunta =
        await obtenerSiguientePregunta(
            entrevistaId
        );

    return pregunta;
};


// =====================================
// Obtener preguntas respondidas
// =====================================
export const obtenerRespuestasDeEntrevista = async (
    entrevistaId
) => {

    const preguntas =
        await obtenerPreguntasRespondidas(
            entrevistaId
        );

    return preguntas;
};


// =====================================
// Validar entrevista completa
// =====================================
export const validarEntrevistaCompleta = async (
    entrevistaId
) => {

    const respuestas =
        await obtenerPreguntasRespondidas(
            entrevistaId
        );

    const totalRespuestas =
        respuestas.length;

    if (totalRespuestas < 10) {

        return {
            completa: false,
            totalRespuestas
        };
    }

    return {
        completa: true,
        totalRespuestas
    };
};


// =====================================
// Obtener preguntas para evaluación
// =====================================
export const obtenerPreguntasParaEvaluacion = async (
    entrevistaId
) => {

    const preguntas =
        await obtenerPreguntasParaEvaluacionModel(
            entrevistaId
        );

    return preguntas;
};
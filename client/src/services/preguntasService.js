import api from "./api.js";


// =====================================
// Obtener todas las preguntas
// =====================================
export const obtenerPreguntas = async (
    entrevistaId
) => {

    const respuesta = await api.get(
        `/preguntas/${entrevistaId}`
    );

    return respuesta.data;
};


// =====================================
// Registrar pregunta
// =====================================
export const registrarPregunta = async (
    datos
) => {

    const respuesta = await api.post(
        "/preguntas",
        datos
    );

    return respuesta.data;
};


// =====================================
// Responder pregunta
// =====================================
export const responderPregunta = async (
    preguntaId,
    respuesta
) => {

    const resultado = await api.put(
        `/preguntas/${preguntaId}/respuesta`,
        {
            respuesta
        }
    );

    return resultado.data;
};


// =====================================
// Obtener siguiente pregunta
// =====================================
export const obtenerSiguientePregunta = async (
    entrevistaId
) => {

    const respuesta = await api.get(
        `/preguntas/${entrevistaId}/siguiente`
    );

    return respuesta.data;
};


// =====================================
// Obtener respuestas
// =====================================
export const obtenerRespuestas = async (
    entrevistaId
) => {

    const respuesta = await api.get(
        `/preguntas/${entrevistaId}/respuestas`
    );

    return respuesta.data;
};


// =====================================
// Validar entrevista
// =====================================
export const validarEntrevista = async (
    entrevistaId
) => {

    const respuesta = await api.get(
        `/preguntas/${entrevistaId}/validar`
    );

    return respuesta.data;
};
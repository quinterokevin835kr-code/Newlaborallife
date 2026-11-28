import api from "./api.js";


// =====================================
// Obtener todas las entrevistas
// =====================================
export const obtenerEntrevistas = async () => {

    const respuesta = await api.get(
        "/entrevistas"
    );

    return respuesta.data;
};


// =====================================
// Registrar una entrevista
// =====================================
export const registrarEntrevista = async (datos) => {

    const respuesta = await api.post(
        "/entrevistas",
        datos
    );

    return respuesta.data;
};


// =====================================
// Finalizar una entrevista
// =====================================
export const finalizarEntrevista = async (entrevistaId) => {

    const respuesta = await api.put(
        `/entrevistas/${entrevistaId}/finalizar`
    );

    return respuesta.data;
};


// =====================================
// Actualizar puntaje
// =====================================
export const actualizarPuntaje = async (
    entrevistaId,
    puntaje
) => {

    const respuesta = await api.put(
        `/entrevistas/${entrevistaId}/puntaje`,
        {
            puntaje
        }
    );

    return respuesta.data;
};


// =====================================
// Evaluar entrevista con IA
// =====================================
export const evaluarEntrevista = async (
    entrevistaId
) => {

    const respuesta = await api.put(
        `/entrevistas/${entrevistaId}/evaluar`
    );

    return respuesta.data;
};


// =====================================
// Obtener mis entrevistas
// =====================================
export const obtenerMisEntrevistas = async () => {

    const respuesta =
        await api.get(
            "/entrevistas/mis-entrevistas"
        );

    return respuesta.data;
};


// =====================================
// Generar entrevista con IA
// =====================================
export const generarEntrevista = async (
    tema
) => {

    const respuesta = await api.post(
        "/entrevistas/generar",
        {
            tema
        }
    );

    return respuesta.data;
};
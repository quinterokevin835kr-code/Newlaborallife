import {
    obtenerTodasLasEntrevistas,
    obtenerEntrevistasPorCorreo,
    obtenerEntrevistaPorIdYCorreo,
    insertarEntrevista,
    finalizarEntrevista,
    actualizarPuntaje
} from "../models/entrevistas.model.js";

import {
    insertarPregunta
} from "../models/preguntas.model.js";

import {
    generarPreguntasConIA
} from "./openai.service.js";


// =====================================
// Obtener todas las entrevistas
// =====================================

export const listarEntrevistas = async () => {

    const entrevistas =
        await obtenerTodasLasEntrevistas();

    return entrevistas;
};


// =====================================
// Obtener entrevistas del usuario
// =====================================

export const listarEntrevistasPorCorreo = async (
    correo
) => {

    if (!correo) {

        throw new Error(
            "El correo del usuario es obligatorio."
        );
    }

    const entrevistas =
        await obtenerEntrevistasPorCorreo(
            correo
        );

    return entrevistas;
};


// =====================================
// Obtener una entrevista del usuario
// =====================================

export const obtenerEntrevistaUsuario = async (
    entrevistaId,
    correo
) => {

    if (!entrevistaId) {

        const error = new Error(
            "El ID de la entrevista es obligatorio."
        );

        error.statusCode = 400;

        throw error;
    }


    if (!correo) {

        const error = new Error(
            "El correo del usuario es obligatorio."
        );

        error.statusCode = 401;

        throw error;
    }


    const entrevista =
        await obtenerEntrevistaPorIdYCorreo(
            entrevistaId,
            correo
        );


    if (!entrevista) {

        const error = new Error(
            "No tienes permiso para acceder a esta entrevista."
        );

        error.statusCode = 403;

        throw error;
    }


    return entrevista;
};


// =====================================
// Crear una entrevista
// =====================================

export const crearEntrevista = async (
    datosEntrevista
) => {

    const {
        candidato,
        correo,
        tema
    } = datosEntrevista;


    if (!candidato || !correo || !tema) {

        throw new Error(
            "Candidato, correo y tema son obligatorios."
        );
    }


    const entrevista =
        await insertarEntrevista({

            candidato,
            correo,
            tema

        });


    return entrevista;
};


// =====================================
// Generar entrevista con IA
// =====================================

export const generarEntrevistaConIA = async (
    usuario,
    tema
) => {

    // =====================================
    // Validar usuario
    // =====================================

    if (!usuario) {

        const error = new Error(
            "Usuario no autenticado."
        );

        error.statusCode = 401;

        throw error;
    }


    // =====================================
    // Validar tema
    // =====================================

    if (
        !tema ||
        typeof tema !== "string" ||
        !tema.trim()
    ) {

        const error = new Error(
            "El tema de la entrevista es obligatorio."
        );

        error.statusCode = 400;

        throw error;
    }


    const temaLimpio =
        tema.trim();


    // =====================================
    // Generar preguntas con IA
    // =====================================

    const preguntas =
        await generarPreguntasConIA(
            temaLimpio
        );


    // =====================================
    // Crear entrevista
    // =====================================

    const entrevista =
        await insertarEntrevista({

            candidato:
                `${usuario.nombre} ${usuario.apellido}`,

            correo:
                usuario.correo,

            tema:
                temaLimpio

        });


    // =====================================
    // Guardar las 10 preguntas
    // =====================================

    for (
        const pregunta of preguntas
    ) {

        await insertarPregunta({

            entrevista_id:
                entrevista.id,

            numero:
                pregunta.numero,

            pregunta:
                pregunta.pregunta

        });

    }


    // =====================================
    // Resultado
    // =====================================

    return {

        entrevista,

        preguntas

    };

};


// =====================================
// Finalizar una entrevista
// =====================================

export const finalizarEntrevistaService = async (
    entrevistaId
) => {

    if (!entrevistaId) {

        throw new Error(
            "El ID de la entrevista es obligatorio."
        );
    }


    const resultado =
        await finalizarEntrevista(
            entrevistaId
        );


    if (resultado.affectedRows === 0) {

        throw new Error(
            "No se encontró la entrevista."
        );
    }


    return resultado;
};


// =====================================
// Actualizar puntaje
// =====================================

export const guardarPuntaje = async (
    entrevistaId,
    puntaje
) => {

    if (!entrevistaId) {

        throw new Error(
            "El ID de la entrevista es obligatorio."
        );
    }


    if (
        puntaje === undefined ||
        puntaje === null
    ) {

        throw new Error(
            "El puntaje es obligatorio."
        );
    }


    const puntajeNumero =
        Number(puntaje);


    if (Number.isNaN(puntajeNumero)) {

        throw new Error(
            "El puntaje debe ser un número."
        );
    }


    if (
        puntajeNumero < 0 ||
        puntajeNumero > 10
    ) {

        throw new Error(
            "El puntaje debe estar entre 0 y 10."
        );
    }


    const resultado =
        await actualizarPuntaje(
            entrevistaId,
            puntajeNumero
        );


    if (resultado.affectedRows === 0) {

        throw new Error(
            "No se encontró la entrevista."
        );
    }


    return resultado;
};
import {
    obtenerPreguntasParaEvaluacion,
    actualizarEvaluacionIA
} from "../models/preguntas.model.js";

import {
    evaluarRespuestaConIA
} from "./openai.service.js";


// =====================================
// Evaluador tradicional de respaldo
// =====================================

const evaluarRespuestaTradicional = (respuesta) => {

    if (!respuesta || !respuesta.trim()) {
        return 0;
    }


    const texto =
        respuesta.trim();

    const textoMinuscula =
        texto.toLowerCase();

    const palabras =
        texto.split(/\s+/).length;


    let puntaje = 0;


    // =====================================
    // Cantidad mínima de información
    // =====================================

    if (palabras >= 5) {
        puntaje += 1;
    }

    if (palabras >= 15) {
        puntaje += 1;
    }

    if (palabras >= 30) {
        puntaje += 1;
    }


    // =====================================
    // Claridad y estructura
    // =====================================

    if (/[.!?]/.test(texto)) {
        puntaje += 1;
    }


    // =====================================
    // Uso de conectores
    // =====================================

    const conectores = [
        "porque",
        "además",
        "también",
        "por eso",
        "sin embargo",
        "aunque",
        "entonces",
        "por ejemplo",
        "primero",
        "después",
        "finalmente"
    ];


    const tieneConector =
        conectores.some(
            (conector) =>
                textoMinuscula.includes(conector)
        );


    if (tieneConector) {
        puntaje += 1;
    }


    // =====================================
    // Desarrollo de la respuesta
    // =====================================

    if (palabras >= 50) {
        puntaje += 1;
    }


    // =====================================
    // Respuesta bastante desarrollada
    // =====================================

    if (palabras >= 80) {
        puntaje += 1;
    }


    // =====================================
    // Uso de ejemplos
    // =====================================

    const tieneEjemplo =
        textoMinuscula.includes(
            "por ejemplo"
        ) ||
        textoMinuscula.includes(
            "en mi experiencia"
        ) ||
        textoMinuscula.includes(
            "una situación"
        );


    if (tieneEjemplo) {
        puntaje += 1;
    }


    // =====================================
    // Primera persona / experiencia
    // =====================================

    const referenciasPersonales = [
        "yo",
        "mi",
        "me",
        "trabajé",
        "trabajo",
        "aprendí",
        "aprendo",
        "experiencia"
    ];


    const tieneReferenciaPersonal =
        referenciasPersonales.some(
            (palabra) =>
                textoMinuscula.includes(
                    palabra
                )
        );


    if (tieneReferenciaPersonal) {
        puntaje += 1;
    }


    if (puntaje > 10) {
        puntaje = 10;
    }


    return puntaje;
};


// =====================================
// Evaluar entrevista completa
// =====================================

export const evaluarEntrevista = async (
    entrevistaId
) => {

    // =====================================
    // Validar ID
    // =====================================

    if (!entrevistaId) {

        throw new Error(
            "El ID de la entrevista es obligatorio."
        );
    }


    // =====================================
    // Obtener preguntas y respuestas
    // =====================================

    const preguntas =
        await obtenerPreguntasParaEvaluacion(
            entrevistaId
        );


    // =====================================
    // Validar cantidad de preguntas
    // =====================================

    if (preguntas.length !== 10) {

        throw new Error(
            "La entrevista debe tener exactamente 10 preguntas."
        );
    }


    // =====================================
    // Buscar preguntas sin respuesta
    // =====================================

    const preguntasSinRespuesta =
        preguntas.filter(
            (pregunta) =>
                !pregunta.respuesta ||
                !pregunta.respuesta.trim()
        );


    if (
        preguntasSinRespuesta.length > 0
    ) {

        throw new Error(
            "Todas las preguntas deben tener una respuesta."
        );
    }


    // =====================================
    // Evaluar cada pregunta
    // =====================================

    const resultados = [];


    for (const pregunta of preguntas) {

        let evaluacionIA;


        try {

            // =================================
            // Evaluación principal con IA
            // =================================

            evaluacionIA =
                await evaluarRespuestaConIA(
                    pregunta.pregunta,
                    pregunta.respuesta
                );


        } catch (error) {

            // =================================
            // Respaldo tradicional
            // =================================

            console.error(
                `Error evaluando pregunta ${pregunta.numero} con IA:`,
                error.message
            );


            const puntajeTradicional =
                evaluarRespuestaTradicional(
                    pregunta.respuesta
                );


            evaluacionIA = {

                puntaje:
                    puntajeTradicional,

                correcta:
                    false,

                fortalezas:
                    "La respuesta fue evaluada mediante el sistema de respaldo.",

                debilidades:
                    "No fue posible realizar la evaluación mediante inteligencia artificial.",

                feedback:
                    "La evaluación se realizó mediante el evaluador alternativo.",

                justificacion:
                    "El servicio de inteligencia artificial no estuvo disponible."
            };

        }


        // =================================
        // Validar puntaje
        // =================================

        let puntaje =
            Number(
                evaluacionIA.puntaje
            );


        if (
            Number.isNaN(puntaje)
        ) {

            puntaje = 0;

        }


        if (puntaje < 0) {
            puntaje = 0;
        }


        if (puntaje > 10) {
            puntaje = 10;
        }


        // =================================
        // Preparar evaluación completa
        // =================================

        const evaluacionCompleta = {

            puntaje,

            correcta:
                Boolean(
                    evaluacionIA.correcta
                ),

            fortalezas:
                evaluacionIA.fortalezas || "",

            debilidades:
                evaluacionIA.debilidades || "",

            feedback:
                evaluacionIA.feedback || "",

            justificacion:
                evaluacionIA.justificacion || ""

        };


        // =================================
        // Guardar evaluación completa en MySQL
        // =================================

        await actualizarEvaluacionIA(
            pregunta.id,
            evaluacionCompleta
        );


        // =================================
        // Guardar resultado
        // =================================

        resultados.push({

            preguntaId:
                pregunta.id,

            numero:
                pregunta.numero,

            pregunta:
                pregunta.pregunta,

            puntaje:
                evaluacionCompleta.puntaje,

            correcta:
                evaluacionCompleta.correcta,

            fortalezas:
                evaluacionCompleta.fortalezas,

            debilidades:
                evaluacionCompleta.debilidades,

            feedback:
                evaluacionCompleta.feedback,

            justificacion:
                evaluacionCompleta.justificacion

        });

    }


    // =====================================
    // Calcular suma
    // =====================================

    const suma =
        resultados.reduce(
            (
                total,
                resultado
            ) =>
                total +
                resultado.puntaje,
            0
        );


    // =====================================
    // Calcular promedio
    // =====================================

    const puntajeFinal =
        suma /
        resultados.length;


    // =====================================
    // Resultado final
    // =====================================

    return {

        entrevistaId,

        resultados,

        puntajeFinal:
            Number(
                puntajeFinal.toFixed(2)
            )

    };

};
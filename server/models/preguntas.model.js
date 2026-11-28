import pool from "../config/db.js";


// =====================================
// Obtener todas las preguntas de una entrevista
// =====================================

export const obtenerPreguntasPorEntrevista = async (entrevistaId) => {

    const [rows] = await pool.query(
        `SELECT
            id,
            entrevista_id,
            numero,
            pregunta,
            respuesta,
            puntaje,
            correcta,
            fortalezas,
            debilidades,
            feedback,
            justificacion
        FROM preguntas
        WHERE entrevista_id = ?
        ORDER BY numero`,
        [entrevistaId]
    );

    return rows;
};


// =====================================
// Insertar pregunta
// =====================================

export const insertarPregunta = async (datos) => {

    const {
        entrevista_id,
        numero,
        pregunta
    } = datos;

    const [resultado] = await pool.query(
        `INSERT INTO preguntas
        (entrevista_id, numero, pregunta)
        VALUES (?, ?, ?)`,
        [
            entrevista_id,
            numero,
            pregunta
        ]
    );

    return {
        id: resultado.insertId,
        entrevista_id,
        numero,
        pregunta
    };
};


// =====================================
// Actualizar respuesta
// =====================================

export const actualizarRespuesta = async (
    preguntaId,
    respuesta
) => {

    const [resultado] = await pool.query(
        `UPDATE preguntas
        SET respuesta = ?
        WHERE id = ?`,
        [
            respuesta,
            preguntaId
        ]
    );

    return resultado;
};


// =====================================
// Actualizar puntaje
// =====================================

export const actualizarPuntajePregunta = async (
    preguntaId,
    puntaje
) => {

    const [resultado] = await pool.query(
        `UPDATE preguntas
        SET puntaje = ?
        WHERE id = ?`,
        [
            puntaje,
            preguntaId
        ]
    );

    return resultado;
};


// =====================================
// Guardar evaluación completa de IA
// =====================================

export const actualizarEvaluacionIA = async (
    preguntaId,
    evaluacion
) => {

    const {
        puntaje,
        correcta,
        fortalezas,
        debilidades,
        feedback,
        justificacion
    } = evaluacion;

    const [resultado] = await pool.query(
        `UPDATE preguntas
        SET
            puntaje = ?,
            correcta = ?,
            fortalezas = ?,
            debilidades = ?,
            feedback = ?,
            justificacion = ?
        WHERE id = ?`,
        [
            puntaje,
            correcta,
            fortalezas,
            debilidades,
            feedback,
            justificacion,
            preguntaId
        ]
    );

    return resultado;
};


// =====================================
// Obtener siguiente pregunta
// =====================================

export const obtenerSiguientePregunta = async (
    entrevistaId
) => {

    const [rows] = await pool.query(
        `SELECT
            id,
            entrevista_id,
            numero,
            pregunta,
            respuesta
        FROM preguntas
        WHERE entrevista_id = ?
        AND respuesta IS NULL
        ORDER BY numero
        LIMIT 1`,
        [entrevistaId]
    );

    return rows[0];
};


// =====================================
// Obtener preguntas respondidas
// =====================================

export const obtenerPreguntasRespondidas = async (
    entrevistaId
) => {

    const [rows] = await pool.query(
        `SELECT
            id,
            numero,
            pregunta,
            respuesta,
            puntaje,
            correcta,
            fortalezas,
            debilidades,
            feedback,
            justificacion
        FROM preguntas
        WHERE entrevista_id = ?
        AND respuesta IS NOT NULL
        ORDER BY numero`,
        [entrevistaId]
    );

    return rows;
};


// =====================================
// Obtener preguntas para evaluación
// =====================================

export const obtenerPreguntasParaEvaluacion = async (
    entrevistaId
) => {

    const [rows] = await pool.query(
        `SELECT
            id,
            numero,
            pregunta,
            respuesta
        FROM preguntas
        WHERE entrevista_id = ?
        ORDER BY numero`,
        [entrevistaId]
    );

    return rows;
};


// =====================================
// Obtener pregunta por ID
// =====================================

export const obtenerPreguntaPorId = async (
    preguntaId
) => {

    const [rows] = await pool.query(
        `SELECT
            id,
            entrevista_id,
            numero,
            pregunta,
            respuesta,
            puntaje,
            correcta,
            fortalezas,
            debilidades,
            feedback,
            justificacion
        FROM preguntas
        WHERE id = ?`,
        [preguntaId]
    );

    return rows[0];
};
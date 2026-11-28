import pool from "../config/db.js";


// =====================================
// Obtener todas las entrevistas
// =====================================
export const obtenerTodasLasEntrevistas = async () => {

    const [rows] = await pool.query(
        "SELECT * FROM entrevistas"
    );

    return rows;
};


// =====================================
// Obtener entrevistas por correo
// =====================================
export const obtenerEntrevistasPorCorreo = async (
    correo
) => {

    const [rows] = await pool.query(
        `SELECT *
         FROM entrevistas
         WHERE correo = ?
         ORDER BY fecha_creacion DESC`,
        [correo]
    );

    return rows;
};


// =====================================
// Obtener una entrevista por ID y correo
// =====================================
export const obtenerEntrevistaPorIdYCorreo = async (
    entrevistaId,
    correo
) => {

    const [rows] = await pool.query(
        `SELECT *
         FROM entrevistas
         WHERE id = ?
         AND correo = ?`,
        [
            entrevistaId,
            correo
        ]
    );

    return rows[0];
};


// =====================================
// Insertar una entrevista
// =====================================
export const insertarEntrevista = async (
    datosEntrevista
) => {

    const {
        candidato,
        correo,
        tema
    } = datosEntrevista;


    const [resultado] = await pool.query(
        `INSERT INTO entrevistas
        (candidato, correo, tema)
        VALUES (?, ?, ?)`,
        [
            candidato,
            correo,
            tema
        ]
    );


    return {
        id: resultado.insertId,
        candidato,
        correo,
        tema
    };
};


// =====================================
// Finalizar una entrevista
// =====================================
export const finalizarEntrevista = async (
    entrevistaId
) => {

    const [resultado] = await pool.query(
        `UPDATE entrevistas
         SET estado = 'Finalizada'
         WHERE id = ?`,
        [entrevistaId]
    );


    return resultado;
};


// =====================================
// Actualizar puntaje
// =====================================
export const actualizarPuntaje = async (
    entrevistaId,
    puntaje
) => {

    const [resultado] = await pool.query(
        `UPDATE entrevistas
         SET puntaje = ?
         WHERE id = ?`,
        [
            puntaje,
            entrevistaId
        ]
    );


    return resultado;
};
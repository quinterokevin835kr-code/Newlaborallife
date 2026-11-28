import pool from "../config/db.js";


// =====================================
// Obtener todos los usuarios
// =====================================
export const obtenerTodosLosUsuarios = async () => {

    const [rows] = await pool.query(
        `SELECT
            id,
            nombre,
            apellido,
            correo,
            rol,
            fecha_creacion
         FROM usuarios`
    );

    return rows;
};


// =====================================
// Obtener usuario por correo
// =====================================
export const obtenerUsuarioPorCorreo = async (correo) => {

    const [rows] = await pool.query(
        `SELECT
            id,
            nombre,
            apellido,
            correo,
            password,
            rol,
            fecha_creacion
         FROM usuarios
         WHERE correo = ?`,
        [correo]
    );

    return rows[0];
};


// =====================================
// Insertar un usuario
// =====================================
export const insertarUsuario = async (datosUsuario) => {

    const {
        nombre,
        apellido,
        correo,
        password
    } = datosUsuario;


    const [resultado] = await pool.query(
        `INSERT INTO usuarios
        (nombre, apellido, correo, password)
        VALUES (?, ?, ?, ?)`,
        [
            nombre,
            apellido,
            correo,
            password
        ]
    );


    return {
        id: resultado.insertId,
        nombre,
        apellido,
        correo
    };
};
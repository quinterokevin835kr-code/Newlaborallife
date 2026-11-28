import bcrypt from "bcrypt";

import {
    obtenerTodosLosUsuarios,
    obtenerUsuarioPorCorreo,
    insertarUsuario
} from "../models/usuarios.model.js";


// =====================================
// Obtener todos los usuarios
// =====================================
export const listarUsuarios = async () => {

    const usuarios =
        await obtenerTodosLosUsuarios();

    return usuarios;
};


// =====================================
// Crear un usuario
// =====================================
export const crearUsuario = async (datosUsuario) => {

    const {
        nombre,
        apellido,
        correo,
        password
    } = datosUsuario;


    // =================================
    // Validar datos obligatorios
    // =================================
    if (
        !nombre ||
        !apellido ||
        !correo ||
        !password
    ) {

        const error = new Error(
            "Nombre, apellido, correo y password son obligatorios."
        );

        error.statusCode = 400;

        throw error;
    }


    // =================================
    // Buscar correo existente
    // =================================
    const usuarioExistente =
        await obtenerUsuarioPorCorreo(correo);


    if (usuarioExistente) {

        const error = new Error(
            "El correo ya está registrado."
        );

        error.statusCode = 409;

        throw error;
    }


    // =================================
    // Encriptar contraseña
    // =================================
    const passwordHash =
        await bcrypt.hash(password, 10);


    // =================================
    // Insertar usuario
    // =================================
    const usuario =
        await insertarUsuario({

            nombre,
            apellido,
            correo,
            password: passwordHash

        });


    return usuario;
};
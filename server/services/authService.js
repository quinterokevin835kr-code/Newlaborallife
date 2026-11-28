import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import {
    obtenerUsuarioPorCorreo
} from "../models/usuarios.model.js";

export const iniciarSesion = async (datos) => {

    const usuario = await obtenerUsuarioPorCorreo(datos.correo);

    if (!usuario) {

        const error = new Error("Correo o contraseña incorrectos");
        error.status = 401;

        throw error;
    }

    const passwordCorrecta = await bcrypt.compare(
        datos.password,
        usuario.password
    );

    if (!passwordCorrecta) {

        const error = new Error("Correo o contraseña incorrectos");
        error.status = 401;

        throw error;
    }

    const token = jwt.sign(
        {
            id: usuario.id,
            correo: usuario.correo,
            rol: usuario.rol
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "2h"
        }
    );

    return {
        usuario: {
            id: usuario.id,
            nombre: usuario.nombre,
            apellido: usuario.apellido,
            correo: usuario.correo,
            rol: usuario.rol
        },
        token
    };

};
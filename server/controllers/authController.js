import {
    iniciarSesion
} from "../services/authService.js";

export const login = async (req, res) => {

    try {

        const resultado = await iniciarSesion(req.body);

        res.status(200).json({
            mensaje: "Inicio de sesión exitoso",
            usuario: resultado.usuario,
            token: resultado.token
        });

    } catch (error) {

        res.status(error.status || 500).json({
            mensaje: error.message
        });

    }

};

export const perfilProtegido = (req, res) => {

    res.status(200).json({
        mensaje: "Acceso autorizado",
        usuario: req.usuario
    });

};
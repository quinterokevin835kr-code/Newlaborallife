import {
    obtenerEntrevistaUsuario
} from "../services/entrevistas.service.js";

export const verificarPropiedadEntrevista = async (
    req,
    res,
    next
) => {
    try {
        if (!req.usuario) {
            return res.status(401).json({
                mensaje:
                    "Usuario no autenticado."
            });
        }

        const { entrevistaId } =
            req.params;

        const correo =
            req.usuario.correo;

        await obtenerEntrevistaUsuario(
            entrevistaId,
            correo
        );

        next();

    } catch (error) {
        return res.status(
            error.statusCode || 500
        ).json({
            mensaje:
                error.message
        });
    }
};
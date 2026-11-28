import {
    listarUsuarios,
    crearUsuario
} from "../services/usuarios.service.js";


// =====================================
// Obtener todos los usuarios
// =====================================
export const obtenerUsuarios = async (req, res) => {

    try {

        const usuarios =
            await listarUsuarios();

        res.status(200).json({

            total: usuarios.length,

            datos: usuarios

        });

    } catch (error) {

        res.status(error.statusCode || 500).json({

            mensaje: error.message

        });

    }
};


// =====================================
// Registrar un usuario
// =====================================
export const registrarUsuario = async (req, res) => {

    try {

        const usuario =
            await crearUsuario(req.body);

        res.status(201).json({

            mensaje:
                "Usuario registrado correctamente.",

            usuario

        });

    } catch (error) {

        res.status(error.statusCode || 500).json({

            mensaje: error.message

        });

    }
};
import {
    listarEntrevistas,
    listarEntrevistasPorCorreo,
    obtenerEntrevistaUsuario,
    crearEntrevista,
    generarEntrevistaConIA,
    finalizarEntrevistaService,
    guardarPuntaje
} from "../services/entrevistas.service.js";

import {
    evaluarEntrevista
} from "../services/evaluacion.service.js";


// =====================================
// Obtener todas las entrevistas
// =====================================

export const obtenerEntrevistas = async (
    req,
    res
) => {

    try {

        const entrevistas =
            await listarEntrevistas();


        res.status(200).json({

            total:
                entrevistas.length,

            datos:
                entrevistas

        });


    } catch (error) {

        res.status(500).json({

            mensaje:
                error.message

        });

    }
};


// =====================================
// Obtener entrevistas del usuario
// =====================================

export const obtenerMisEntrevistas = async (
    req,
    res
) => {

    try {

        if (!req.usuario) {

            return res.status(401).json({

                mensaje:
                    "Usuario no autenticado."

            });

        }


        const correo =
            req.usuario.correo;


        const entrevistas =
            await listarEntrevistasPorCorreo(
                correo
            );


        res.status(200).json({

            total:
                entrevistas.length,

            datos:
                entrevistas

        });


    } catch (error) {

        res.status(
            error.statusCode || 500
        ).json({

            mensaje:
                error.message

        });

    }
};


// =====================================
// Obtener una entrevista del usuario
// =====================================

export const obtenerMiEntrevista = async (
    req,
    res
) => {

    try {

        if (!req.usuario) {

            return res.status(401).json({

                mensaje:
                    "Usuario no autenticado."

            });

        }


        const {
            entrevistaId
        } = req.params;


        const correo =
            req.usuario.correo;


        const entrevista =
            await obtenerEntrevistaUsuario(
                entrevistaId,
                correo
            );


        res.status(200).json({

            entrevista

        });


    } catch (error) {

        res.status(
            error.statusCode || 500
        ).json({

            mensaje:
                error.message

        });

    }
};


// =====================================
// Registrar una entrevista
// =====================================

export const registrarEntrevista = async (
    req,
    res
) => {

    try {

        const entrevista =
            await crearEntrevista(
                req.body
            );


        res.status(201).json({

            mensaje:
                "Entrevista registrada correctamente.",

            entrevista

        });


    } catch (error) {

        res.status(500).json({

            mensaje:
                error.message

        });

    }
};


// =====================================
// Generar entrevista con IA
// =====================================

export const generarEntrevista = async (
    req,
    res
) => {

    try {

        if (!req.usuario) {

            return res.status(401).json({

                mensaje:
                    "Usuario no autenticado."

            });

        }


        const {
            tema
        } = req.body;


        const resultado =
            await generarEntrevistaConIA(
                req.usuario,
                tema
            );


        res.status(201).json({

            mensaje:
                "Entrevista generada correctamente.",

            entrevista:
                resultado.entrevista,

            preguntas:
                resultado.preguntas

        });


    } catch (error) {

        console.error(
            "Error al generar entrevista con IA:",
            error
        );


        res.status(
            error.statusCode || 500
        ).json({

            mensaje:
                error.message

        });

    }
};


// =====================================
// Finalizar una entrevista
// =====================================

export const finalizarEntrevista = async (
    req,
    res
) => {

    try {

        const {
            entrevistaId
        } = req.params;


        const resultado =
            await finalizarEntrevistaService(
                entrevistaId
            );


        res.status(200).json({

            mensaje:
                "Entrevista finalizada correctamente.",

            resultado

        });


    } catch (error) {

        res.status(500).json({

            mensaje:
                error.message

        });

    }
};


// =====================================
// Actualizar puntaje
// =====================================

export const actualizarPuntaje = async (
    req,
    res
) => {

    try {

        const {
            entrevistaId
        } = req.params;


        const {
            puntaje
        } = req.body;


        const resultado =
            await guardarPuntaje(
                entrevistaId,
                puntaje
            );


        res.status(200).json({

            mensaje:
                "Puntaje actualizado correctamente.",

            resultado

        });


    } catch (error) {

        res.status(500).json({

            mensaje:
                error.message

        });

    }
};


// =====================================
// Evaluar entrevista
// =====================================

export const evaluarEntrevistaController = async (
    req,
    res
) => {

    try {

        const {
            entrevistaId
        } = req.params;


        // =====================================
        // Evaluar las respuestas
        // =====================================

        const evaluacion =
            await evaluarEntrevista(
                entrevistaId
            );


        // =====================================
        // Guardar puntaje calculado
        // =====================================

        await guardarPuntaje(
            entrevistaId,
            evaluacion.puntajeFinal
        );


        // =====================================
        // Finalizar entrevista
        // =====================================

        await finalizarEntrevistaService(
            entrevistaId
        );


        // =====================================
        // Responder al frontend
        // =====================================

        res.status(200).json({

            mensaje:
                "Entrevista evaluada y finalizada correctamente.",

            entrevistaId,

            puntaje:
                evaluacion.puntajeFinal,

            resultados:
                evaluacion.resultados

        });


    } catch (error) {

        console.error(
            "Error al evaluar entrevista:",
            error
        );


        res.status(500).json({

            mensaje:
                error.message

        });

    }
};
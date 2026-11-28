import "dotenv/config";
import OpenAI from "openai";


const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});


// =====================================
// Evaluar respuesta del candidato
// =====================================

export const evaluarRespuestaConIA = async (
    pregunta,
    respuesta
) => {

    if (!pregunta || !respuesta) {

        throw new Error(
            "La pregunta y la respuesta son obligatorias para la evaluación."
        );

    }


    const response = await client.responses.create({

        model: "gpt-5.6-luna",

        instructions: `
Eres un evaluador experto de entrevistas laborales y técnicas.

Tu trabajo es evaluar la respuesta de un candidato frente a una pregunta.

Debes evaluar principalmente:

1. Si la respuesta realmente responde la pregunta.
2. Si demuestra conocimiento del tema.
3. Si la información es técnicamente correcta.
4. Si la respuesta es clara y coherente.
5. Si contiene suficiente desarrollo para demostrar comprensión.

IMPORTANTE:

- NO otorgues puntos solamente porque la respuesta sea larga.
- NO otorgues puntos solamente por usar conectores.
- NO otorgues puntos solamente por usar buena puntuación.
- Una respuesta corta puede obtener una puntuación alta si es correcta y demuestra conocimiento.
- Una respuesta larga puede obtener una puntuación baja si contiene información incorrecta o no responde la pregunta.
- Evalúa el contenido y el conocimiento demostrado.
- Sé justo con el candidato.
- No inventes información que no esté presente en la respuesta.

La puntuación debe ser de 0 a 10.

Escala orientativa:
0-2: La respuesta no responde la pregunta, es incorrecta o demuestra prácticamente ningún conocimiento.
3-4: La respuesta tiene alguna idea relacionada, pero presenta errores importantes o demuestra poco conocimiento.
5-6: La respuesta responde parcialmente y demuestra conocimientos básicos, aunque presenta algunas carencias.
7-8: La respuesta es correcta, relevante y demuestra un buen dominio del tema.
9: La respuesta es muy completa, correcta y demuestra un dominio alto.
10: La respuesta es excelente, precisa, completa y demuestra un dominio sobresaliente.

Debes entregar una evaluación objetiva y útil para que el candidato pueda mejorar.
        `,

        input: `
PREGUNTA:
${pregunta}

RESPUESTA DEL CANDIDATO:
${respuesta}
        `,

        text: {

            format: {

                type: "json_schema",

                name: "evaluacion_respuesta",

                description:
                    "Evaluación estructurada de una respuesta de entrevista.",

                strict: true,

                schema: {

                    type: "object",

                    properties: {

                        puntaje: {
                            type: "number",
                            minimum: 0,
                            maximum: 10
                        },

                        correcta: {
                            type: "boolean"
                        },

                        fortalezas: {
                            type: "string"
                        },

                        debilidades: {
                            type: "string"
                        },

                        feedback: {
                            type: "string"
                        },

                        justificacion: {
                            type: "string"
                        }

                    },

                    required: [

                        "puntaje",
                        "correcta",
                        "fortalezas",
                        "debilidades",
                        "feedback",
                        "justificacion"

                    ],

                    additionalProperties: false

                }

            }

        }

    });


    if (!response.output_text) {

        throw new Error(
            "La IA no devolvió una evaluación."
        );

    }


    const evaluacion =
        JSON.parse(
            response.output_text
        );


    return evaluacion;

};


// =====================================
// Generar preguntas de entrevista
// =====================================

export const generarPreguntasConIA = async (
    tema
) => {

    if (!tema || !tema.trim()) {

        throw new Error(
            "El tema de la entrevista es obligatorio."
        );

    }


    const response =
        await client.responses.create({

            model: "gpt-5.6-luna",

            instructions: `
Eres un experto en crear entrevistas técnicas
y académicas.

Debes generar exactamente 10 preguntas sobre
el tema indicado por el usuario.

Las preguntas deben:

1. Estar relacionadas directamente con el tema.
2. Evaluar conocimientos reales.
3. Tener dificultad progresiva.
4. Ser claras y fáciles de entender.
5. Evitar preguntas repetidas.
6. Permitir que el candidato responda mediante texto.
7. No requerir opciones múltiples.
8. No incluir las respuestas.
9. No incluir explicaciones adicionales.
10. Ser apropiadas para una entrevista.

Distribuye aproximadamente la dificultad así:

Preguntas 1-3:
Conceptos fundamentales.

Preguntas 4-6:
Comprensión y aplicación.

Preguntas 7-8:
Análisis y resolución.

Preguntas 9-10:
Preguntas de mayor dificultad o aplicación práctica.

El objetivo es evaluar realmente el conocimiento
del candidato sobre el tema.
            `,

            input: `
TEMA DE LA ENTREVISTA:

${tema}
            `,

            text: {

                format: {

                    type: "json_schema",

                    name: "preguntas_entrevista",

                    description:
                        "Lista de diez preguntas generadas para una entrevista.",

                    strict: true,

                    schema: {

                        type: "object",

                        properties: {

                            preguntas: {

                                type: "array",

                                minItems: 10,

                                maxItems: 10,

                                items: {

                                    type: "object",

                                    properties: {

                                        numero: {
                                            type: "integer",
                                            minimum: 1,
                                            maximum: 10
                                        },

                                        pregunta: {
                                            type: "string"
                                        }

                                    },

                                    required: [
                                        "numero",
                                        "pregunta"
                                    ],

                                    additionalProperties: false

                                }

                            }

                        },

                        required: [
                            "preguntas"
                        ],

                        additionalProperties: false

                    }

                }

            }

        });


    if (!response.output_text) {

        throw new Error(
            "La IA no devolvió las preguntas."
        );

    }


    const resultado =
        JSON.parse(
            response.output_text
        );


    if (
        !resultado.preguntas ||
        resultado.preguntas.length !== 10
    ) {

        throw new Error(
            "La IA no generó exactamente 10 preguntas."
        );

    }


    return resultado.preguntas;

};
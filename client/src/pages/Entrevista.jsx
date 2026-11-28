import { useEffect, useState } from "react";

import {
    useNavigate,
    useParams
} from "react-router-dom";

import {
    obtenerSiguientePregunta,
    responderPregunta
} from "../services/preguntasService.js";

import {
    evaluarEntrevista
} from "../services/entrevistasService.js";


const Entrevista = () => {

    const navigate = useNavigate();

    const { entrevistaId } =
        useParams();


    const [pregunta, setPregunta] =
        useState(null);

    const [respuesta, setRespuesta] =
        useState("");

    const [cargando, setCargando] =
        useState(false);

    const [finalizada, setFinalizada] =
        useState(false);

    const [puntaje, setPuntaje] =
        useState(null);

    const [resultados, setResultados] =
        useState([]);


    // =====================================
    // Cargar siguiente pregunta
    // =====================================
    const cargarPregunta = async () => {

        try {

            setCargando(true);

            const resultado =
                await obtenerSiguientePregunta(
                    entrevistaId
                );

            setPregunta(
                resultado.pregunta
            );

            setRespuesta("");

        } catch (error) {

            console.error(
                "No hay más preguntas:",
                error
            );

            setPregunta(null);

        } finally {

            setCargando(false);

        }
    };


    // =====================================
    // Cargar primera pregunta
    // =====================================
    useEffect(() => {

        cargarPregunta();

    }, [entrevistaId]);


    // =====================================
    // Evaluar y finalizar entrevista
    // =====================================
    const terminarEntrevista = async () => {

        try {

            setCargando(true);

            const evaluacion =
                await evaluarEntrevista(
                    entrevistaId
                );

            setPuntaje(
                evaluacion.puntaje
            );

            setResultados(
                evaluacion.resultados
            );

            setFinalizada(true);

        } catch (error) {

            console.error(
                "Error al evaluar entrevista:",
                error
            );

            alert(
                error.response?.data?.mensaje ||
                "No fue posible evaluar la entrevista."
            );

        } finally {

            setCargando(false);

        }
    };


    // =====================================
    // Responder pregunta
    // =====================================
    const manejarSiguiente = async () => {

        try {

            if (!respuesta.trim()) {

                alert(
                    "Debes escribir una respuesta."
                );

                return;
            }

            setCargando(true);

            await responderPregunta(
                pregunta.id,
                respuesta
            );


            // =================================
            // Si es la pregunta 10
            // =================================
            if (
                pregunta.numero === 10
            ) {

                setPregunta(null);

                await terminarEntrevista();

                return;
            }


            // =================================
            // Cargar siguiente pregunta
            // =================================
            await cargarPregunta();

        } catch (error) {

            console.error(
                "Error al responder pregunta:",
                error
            );

            alert(
                error.response?.data?.mensaje ||
                "No fue posible guardar la respuesta."
            );

        } finally {

            setCargando(false);

        }
    };


    // =====================================
    // Volver al inicio
    // =====================================
    const volverAlInicio = () => {

        navigate("/");

    };


    // =====================================
    // Pantalla de resultado
    // =====================================
    if (finalizada) {

        return (

            <div className="interview-page">

                <header className="interview-navbar">

                    <div className="home-logo">

                        <span className="home-logo-icon">
                            NL
                        </span>

                        <span>
                            New Laboral
                        </span>

                    </div>

                </header>


                <main className="interview-container">

                    {/* =================================
                        RESUMEN FINAL
                    ================================= */}

                    <section className="result-hero">

                        <div className="result-icon">
                            ✓
                        </div>

                        <p className="welcome-label">
                            PROCESO COMPLETADO
                        </p>

                        <h1>
                            ¡Entrevista finalizada!
                        </h1>

                        <p>
                            La inteligencia artificial ha
                            evaluado tus respuestas.
                        </p>


                        <div className="final-score">

                            <span>
                                Puntaje final
                            </span>

                            <strong>
                                {puntaje}
                            </strong>

                            <small>
                                / 10
                            </small>

                        </div>

                    </section>


                    {/* =================================
                        EVALUACIÓN DETALLADA
                    ================================= */}

                    <section className="results-section">

                        <div className="section-title">

                            <div>

                                <p className="section-label">
                                    EVALUACIÓN CON IA
                                </p>

                                <h2>
                                    Resultado por pregunta
                                </h2>

                                <p className="results-description">
                                    Revisa el análisis realizado
                                    por la inteligencia artificial
                                    sobre cada una de tus respuestas.
                                </p>

                            </div>

                        </div>


                        <div className="results-grid">

                            {resultados.map(
                                (resultado) => (

                                    <article
                                        className="result-card"
                                        key={
                                            resultado.preguntaId
                                        }
                                    >

                                        {/* =========================
                                            ENCABEZADO
                                        ========================= */}

                                        <div className="result-card-header">

                                            <span>
                                                Pregunta{" "}
                                                {resultado.numero}
                                            </span>

                                            <strong>
                                                {resultado.puntaje}

                                                <small>
                                                    /10
                                                </small>
                                            </strong>

                                        </div>


                                        {/* =========================
                                            PREGUNTA
                                        ========================= */}

                                        <div className="result-question">

                                            <span>
                                                PREGUNTA
                                            </span>

                                            <p>
                                                {resultado.pregunta}
                                            </p>

                                        </div>


                                        {/* =========================
                                            BARRA DE PUNTAJE
                                        ========================= */}

                                        <div className="result-progress">

                                            <div
                                                className="result-progress-fill"
                                                style={{
                                                    width:
                                                        `${resultado.puntaje * 10}%`
                                                }}
                                            ></div>

                                        </div>


                                        {/* =========================
                                            ESTADO DE RESPUESTA
                                        ========================= */}

                                        <div
                                            className={
                                                resultado.correcta
                                                    ? "result-status result-status-correct"
                                                    : "result-status result-status-incorrect"
                                            }
                                        >

                                            <span>
                                                {resultado.correcta
                                                    ? "✓"
                                                    : "!"}
                                            </span>

                                            <strong>
                                                {resultado.correcta
                                                    ? "Respuesta correcta"
                                                    : "Respuesta que necesita mejorar"}
                                            </strong>

                                        </div>


                                        {/* =========================
                                            FORTALEZAS
                                        ========================= */}

                                        <div className="result-analysis result-strengths">

                                            <div className="result-analysis-title">

                                                <span>
                                                    ✓
                                                </span>

                                                <h3>
                                                    Fortalezas
                                                </h3>

                                            </div>

                                            <p>
                                                {resultado.fortalezas ||
                                                    "La IA no registró fortalezas específicas."}
                                            </p>

                                        </div>


                                        {/* =========================
                                            DEBILIDADES
                                        ========================= */}

                                        <div className="result-analysis result-weaknesses">

                                            <div className="result-analysis-title">

                                                <span>
                                                    !
                                                </span>

                                                <h3>
                                                    Aspectos por mejorar
                                                </h3>

                                            </div>

                                            <p>
                                                {resultado.debilidades ||
                                                    "La IA no registró aspectos específicos por mejorar."}
                                            </p>

                                        </div>


                                        {/* =========================
                                            FEEDBACK
                                        ========================= */}

                                        <div className="result-analysis result-feedback">

                                            <div className="result-analysis-title">

                                                <span>
                                                    💬
                                                </span>

                                                <h3>
                                                    Feedback
                                                </h3>

                                            </div>

                                            <p>
                                                {resultado.feedback ||
                                                    "No hay feedback disponible."}
                                            </p>

                                        </div>


                                        {/* =========================
                                            JUSTIFICACIÓN
                                        ========================= */}

                                        <div className="result-analysis result-justification">

                                            <div className="result-analysis-title">

                                                <span>
                                                    🧠
                                                </span>

                                                <h3>
                                                    Justificación de la evaluación
                                                </h3>

                                            </div>

                                            <p>
                                                {resultado.justificacion ||
                                                    "No hay una justificación disponible."}
                                            </p>

                                        </div>

                                    </article>

                                )
                            )}

                        </div>


                        {/* =================================
                            BOTÓN VOLVER
                        ================================= */}

                        <button
                            className="back-home-button"
                            onClick={
                                volverAlInicio
                            }
                        >
                            Volver al inicio
                        </button>

                    </section>

                </main>

            </div>

        );
    }


    // =====================================
    // Pantalla de entrevista
    // =====================================
    return (

        <div className="interview-page">

            <header className="interview-navbar">

                <div className="home-logo">

                    <span className="home-logo-icon">
                        NL
                    </span>

                    <span>
                        New Laboral
                    </span>

                </div>

            </header>


            <main className="interview-container">

                <section className="interview-header">

                    <div>

                        <p className="section-label">
                            ENTREVISTA TÉCNICA
                        </p>

                        <h1>
                            Entrevista
                        </h1>

                    </div>


                    {pregunta && (

                        <div className="question-counter">

                            <span>
                                Pregunta
                            </span>

                            <strong>
                                {pregunta.numero}
                            </strong>

                            <small>
                                / 10
                            </small>

                        </div>

                    )}

                </section>


                {cargando && (

                    <div className="interview-loading">

                        <div className="loading-spinner"></div>

                        <p>
                            Cargando...
                        </p>

                    </div>

                )}


                {pregunta && (

                    <section className="question-card">

                        <div className="progress-container">

                            <div className="progress-bar">

                                <div
                                    className="progress-fill"
                                    style={{
                                        width:
                                            `${pregunta.numero * 10}%`
                                    }}
                                ></div>

                            </div>

                            <span>
                                {pregunta.numero} de 10
                            </span>

                        </div>


                        <div className="question-content">

                            <p className="question-label">
                                PREGUNTA
                            </p>

                            <h2>
                                {pregunta.pregunta}
                            </h2>

                        </div>


                        <div className="answer-section">

                            <label htmlFor="respuesta">
                                Tu respuesta
                            </label>

                            <textarea
                                id="respuesta"
                                value={respuesta}
                                onChange={(evento) =>
                                    setRespuesta(
                                        evento.target.value
                                    )
                                }
                                placeholder="Escribe aquí tu respuesta..."
                                disabled={cargando}
                            />

                            <div className="answer-footer">

                                <span>
                                    Explica tu respuesta
                                    con claridad.
                                </span>

                                <button
                                    className="primary-action answer-button"
                                    onClick={
                                        manejarSiguiente
                                    }
                                    disabled={cargando}
                                >

                                    {cargando
                                        ? "Guardando..."
                                        : pregunta.numero === 10
                                            ? "Finalizar entrevista"
                                            : "Siguiente pregunta →"}

                                </button>

                            </div>

                        </div>

                    </section>

                )}


                {!pregunta &&
                    !cargando &&
                    !finalizada && (

                        <div className="empty-card">

                            <div className="empty-icon">
                                📋
                            </div>

                            <h3>
                                No hay preguntas disponibles
                            </h3>

                            <p>
                                No se encontraron preguntas
                                pendientes para esta entrevista.
                            </p>

                            <button
                                onClick={
                                    volverAlInicio
                                }
                            >
                                Volver al inicio
                            </button>

                        </div>

                    )}

            </main>

        </div>

    );
};


export default Entrevista;
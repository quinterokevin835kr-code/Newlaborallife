import { useEffect, useState } from "react";

import {
    useNavigate,
    useParams
} from "react-router-dom";

import {
    obtenerRespuestas
} from "../services/preguntasService.js";

import {
    obtenerMisEntrevistas
} from "../services/entrevistasService.js";


const ResultadoEntrevista = () => {

    const navigate = useNavigate();

    const { entrevistaId } =
        useParams();


    // =====================================
    // Estados
    // =====================================

    const [entrevista, setEntrevista] =
        useState(null);

    const [preguntas, setPreguntas] =
        useState([]);

    const [cargando, setCargando] =
        useState(true);


    // =====================================
    // Cargar resultado
    // =====================================

    const cargarResultado = async () => {

        try {

            setCargando(true);


            // =================================
            // Obtener entrevista
            // =================================

            const entrevistas =
                await obtenerMisEntrevistas();


            const entrevistaEncontrada =
                entrevistas.datos.find(
                    (item) =>
                        String(item.id) ===
                        String(entrevistaId)
                );


            if (!entrevistaEncontrada) {

                alert(
                    "No se encontró la entrevista."
                );

                navigate("/");

                return;
            }


            setEntrevista(
                entrevistaEncontrada
            );


            // =================================
            // Obtener preguntas y evaluación
            // =================================

            const resultado =
                await obtenerRespuestas(
                    entrevistaId
                );


            setPreguntas(
                resultado.datos
            );


        } catch (error) {

            console.error(
                "Error al cargar el resultado:",
                error
            );

            alert(
                error.response?.data?.mensaje ||
                "No fue posible cargar el resultado."
            );

            navigate("/");

        } finally {

            setCargando(false);

        }
    };


    // =====================================
    // Cargar al entrar
    // =====================================

    useEffect(() => {

        cargarResultado();

    }, [entrevistaId]);


    // =====================================
    // Volver
    // =====================================

    const volverAlInicio = () => {

        navigate("/");

    };


    // =====================================
    // Cargando
    // =====================================

    if (cargando) {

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

                    <div className="interview-loading">

                        <div className="loading-spinner"></div>

                        <p>
                            Cargando resultado...
                        </p>

                    </div>

                </main>

            </div>

        );
    }


    // =====================================
    // Pantalla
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


                <button
                    className="logout-button"
                    onClick={
                        volverAlInicio
                    }
                >
                    Volver al inicio
                </button>

            </header>


            <main className="interview-container">


                {/* =================================
                    RESUMEN
                ================================= */}

                {entrevista && (

                    <section className="result-hero">

                        <div className="result-icon">
                            ✓
                        </div>


                        <p className="welcome-label">
                            ENTREVISTA COMPLETADA
                        </p>


                        <h1>
                            Resultado de tu entrevista
                        </h1>


                        <h2 className="result-topic">
                            {entrevista.tema}
                        </h2>


                        <p>
                            Candidato:{" "}
                            {entrevista.candidato}
                        </p>


                        <div className="final-score">

                            <span>
                                Puntaje final
                            </span>


                            <strong>
                                {Number(
                                    entrevista.puntaje
                                ).toFixed(2)}
                            </strong>


                            <small>
                                / 10
                            </small>

                        </div>

                    </section>

                )}


                {/* =================================
                    EVALUACIÓN
                ================================= */}

                <section className="results-section">

                    <div className="section-title">

                        <div>

                            <p className="section-label">
                                EVALUACIÓN DETALLADA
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


                        <span className="interview-count">
                            {preguntas.length} preguntas
                        </span>

                    </div>


                    <div className="results-grid">

                        {preguntas.map(
                            (pregunta) => (

                                <article
                                    className="result-card"
                                    key={
                                        pregunta.id
                                    }
                                >

                                    {/* =========================
                                        ENCABEZADO
                                    ========================= */}

                                    <div className="result-card-header">

                                        <span>
                                            Pregunta{" "}
                                            {pregunta.numero}
                                        </span>


                                        <strong>

                                            {Number(
                                                pregunta.puntaje
                                            ).toFixed(2)}

                                            <small>
                                                / 10
                                            </small>

                                        </strong>

                                    </div>


                                    {/* =========================
                                        PREGUNTA
                                    ========================= */}

                                    <div className="result-question">

                                        <p className="result-question-label">
                                            PREGUNTA
                                        </p>

                                        <p className="result-question-text">
                                            {pregunta.pregunta}
                                        </p>

                                    </div>


                                    {/* =========================
                                        RESPUESTA
                                    ========================= */}

                                    <div className="result-answer">

                                        <p className="result-question-label">
                                            TU RESPUESTA
                                        </p>

                                        <p className="result-answer-text">
                                            {pregunta.respuesta}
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
                                                    `${Number(
                                                        pregunta.puntaje
                                                    ) * 10}%`
                                            }}
                                        ></div>

                                    </div>


                                    {/* =========================
                                        ESTADO
                                    ========================= */}

                                    <div
                                        className={
                                            pregunta.correcta
                                                ? "result-status result-status-correct"
                                                : "result-status result-status-incorrect"
                                        }
                                    >

                                        <span>
                                            {pregunta.correcta
                                                ? "✓"
                                                : "!"
                                            }
                                        </span>

                                        <strong>
                                            {pregunta.correcta
                                                ? "Respuesta correcta"
                                                : "Respuesta que necesita mejorar"
                                            }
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
                                            {pregunta.fortalezas ||
                                                "La IA no registró fortalezas específicas."
                                            }
                                        </p>

                                    </div>


                                    {/* =========================
                                        ASPECTOS POR MEJORAR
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
                                            {pregunta.debilidades ||
                                                "La IA no registró aspectos específicos por mejorar."
                                            }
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
                                            {pregunta.feedback ||
                                                "No hay feedback disponible."
                                            }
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
                                            {pregunta.justificacion ||
                                                "No hay una justificación disponible."
                                            }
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

};


export default ResultadoEntrevista;
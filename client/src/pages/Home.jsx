import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext.jsx";

import {
    obtenerMisEntrevistas,
    generarEntrevista
} from "../services/entrevistasService.js";


const Home = () => {

    const navigate = useNavigate();

    const {
        usuario,
        token,
        logout
    } = useAuth();


    // =================================
    // Estados
    // =================================

    const [entrevistas, setEntrevistas] =
        useState([]);

    const [cargando, setCargando] =
        useState(true);

    const [temaSeleccionado, setTemaSeleccionado] =
        useState("");

    const [otroTema, setOtroTema] =
        useState("");

    const [generandoEntrevista, setGenerandoEntrevista] =
        useState(false);


    // =================================
    // Temas disponibles
    // =================================

    const temas = [
        {
            id: "algebra-lineal",
            nombre: "Álgebra Lineal",
            icono: "🧮"
        },
        {
            id: "python",
            nombre: "Python",
            icono: "🐍"
        },
        {
            id: "javascript",
            nombre: "JavaScript",
            icono: "🟨"
        },
        {
            id: "bases-datos",
            nombre: "Bases de Datos",
            icono: "🗄️"
        },
        {
            id: "otro",
            nombre: "Otro tema",
            icono: "✏️"
        }
    ];


    // =================================
    // Obtener mis entrevistas
    // =================================

    const cargarEntrevistas = async () => {

        try {

            setCargando(true);

            const resultado =
                await obtenerMisEntrevistas();

            setEntrevistas(
                resultado.datos
            );

        } catch (error) {

            console.error(
                "Error al obtener mis entrevistas:",
                error
            );

        } finally {

            setCargando(false);

        }

    };


    // =================================
    // Cargar cuando exista el token
    // =================================

    useEffect(() => {

        if (token) {
            cargarEntrevistas();
        }

    }, [token]);


    // =================================
    // Cerrar sesión
    // =================================

    const manejarLogout = () => {

        logout();

        navigate("/login");

    };


    // =================================
    // Seleccionar tema
    // =================================

    const seleccionarTema = (tema) => {

        setTemaSeleccionado(tema);

        if (tema !== "otro") {
            setOtroTema("");
        }

    };


    // =================================
    // Obtener nombre del tema
    // =================================

    const obtenerTemaFinal = () => {

        if (temaSeleccionado === "otro") {
            return otroTema.trim();
        }

        const temaEncontrado =
            temas.find(
                (tema) =>
                    tema.id === temaSeleccionado
            );

        return temaEncontrado?.nombre || "";

    };


    // =================================
    // Generar entrevista con IA
    // =================================

    const manejarGenerarEntrevista = async () => {

        const tema = obtenerTemaFinal();

        if (!tema || generandoEntrevista) {
            return;
        }

        try {

            setGenerandoEntrevista(true);

            console.log(
                "Generando entrevista con IA:",
                tema
            );

            const resultado =
                await generarEntrevista(tema);

            console.log(
                "Entrevista generada:",
                resultado
            );

            const entrevistaId =
                resultado?.entrevista?.id;

            if (!entrevistaId) {

                console.error(
                    "No se recibió el ID de la entrevista."
                );

                return;
            }

            navigate(
                `/entrevista/${entrevistaId}`
            );

        } catch (error) {

            console.error(
                "Error al generar la entrevista con IA:",
                error
            );

            alert(
                "No fue posible generar la entrevista. Inténtalo nuevamente."
            );

        } finally {

            setGenerandoEntrevista(false);

        }

    };


    // =================================
    // Iniciar entrevista existente
    // =================================

    const iniciarEntrevista = (
        entrevistaId
    ) => {

        navigate(
            `/entrevista/${entrevistaId}`
        );

    };


    // =================================
    // Ver resultado
    // =================================

    const verResultado = (
        entrevistaId
    ) => {

        navigate(
            `/resultado/${entrevistaId}`
        );

    };


    // =================================
    // Pantalla
    // =================================

    return (

        <div className="home">


            {/* =========================
                Navbar
            ========================= */}

            <header className="home-navbar">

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
                        manejarLogout
                    }
                >
                    Cerrar sesión
                </button>

            </header>


            {/* =========================
                Contenido
            ========================= */}

            <main className="home-container">


                {/* =========================
                    Bienvenida
                ========================= */}

                <section className="welcome-section">

                    <div>

                        <p className="welcome-label">
                            PANEL DE CANDIDATO
                        </p>

                        <h1>
                            Bienvenido,{" "}
                            <span>
                                {usuario?.nombre}
                            </span>
                        </h1>

                        <p className="welcome-description">
                            Practica tus conocimientos,
                            responde entrevistas generadas
                            por inteligencia artificial y
                            consulta tus resultados.
                        </p>

                    </div>


                    <div className="welcome-card">

                        <span>
                            Entrevistas
                        </span>

                        <strong>
                            {entrevistas.length}
                        </strong>

                    </div>

                </section>


                {/* =================================
                    NUEVA ENTREVISTA CON IA
                ================================= */}

                <section className="ai-interview-section">

                    <div className="ai-interview-header">

                        <div>

                            <p className="section-label">
                                ENTREVISTA CON IA
                            </p>

                            <h2>
                                ¿Qué deseas practicar?
                            </h2>

                            <p>
                                Selecciona un tema y la
                                inteligencia artificial
                                preparará una entrevista
                                personalizada para ti.
                            </p>

                        </div>

                    </div>


                    {/* =========================
                        Temas
                    ========================= */}

                    <div className="topic-grid">

                        {temas.map(
                            (tema) => (

                                <button
                                    key={tema.id}
                                    type="button"
                                    className={
                                        temaSeleccionado === tema.id
                                            ? "topic-card topic-card-selected"
                                            : "topic-card"
                                    }
                                    onClick={() =>
                                        seleccionarTema(
                                            tema.id
                                        )
                                    }
                                    disabled={generandoEntrevista}
                                >

                                    <span className="topic-icon">
                                        {tema.icono}
                                    </span>

                                    <span className="topic-name">
                                        {tema.nombre}
                                    </span>

                                </button>

                            )
                        )}

                    </div>


                    {/* =========================
                        Otro tema
                    ========================= */}

                    {temaSeleccionado === "otro" && (

                        <div className="custom-topic-container">

                            <label htmlFor="otroTema">
                                Escribe el tema que deseas practicar
                            </label>

                            <input
                                id="otroTema"
                                type="text"
                                value={otroTema}
                                onChange={(e) =>
                                    setOtroTema(
                                        e.target.value
                                    )
                                }
                                placeholder="Ejemplo: Redes de computadores"
                                disabled={generandoEntrevista}
                            />

                        </div>

                    )}


                    {/* =========================
                        Botón
                    ========================= */}

                    <div className="ai-interview-action">

                        <button
                            type="button"
                            className="ai-start-button"
                            disabled={
                                !obtenerTemaFinal() ||
                                generandoEntrevista
                            }
                            onClick={
                                manejarGenerarEntrevista
                            }
                        >

                            {generandoEntrevista
                                ? "🤖 Generando entrevista..."
                                : "🤖 Generar entrevista con IA"}

                        </button>

                    </div>

                </section>


                {/* =========================
                    Mis entrevistas
                ========================= */}

                <section className="interviews-section">

                    <div className="section-title">

                        <div>

                            <p className="section-label">
                                PROCESO DE SELECCIÓN
                            </p>

                            <h2>
                                Mis entrevistas
                            </h2>

                        </div>


                        {!cargando &&
                            entrevistas.length > 0 && (

                                <span className="interview-count">

                                    {entrevistas.length}{" "}
                                    disponibles

                                </span>

                            )}

                    </div>


                    {/* =====================
                        Cargando
                    ===================== */}

                    {cargando && (

                        <div className="empty-card">

                            <div className="loading-spinner"></div>

                            <p>
                                Cargando tus entrevistas...
                            </p>

                        </div>

                    )}


                    {/* =====================
                        Sin entrevistas
                    ===================== */}

                    {!cargando &&
                        entrevistas.length === 0 && (

                            <div className="empty-card">

                                <div className="empty-icon">
                                    📋
                                </div>

                                <h3>
                                    No tienes entrevistas
                                </h3>

                                <p>
                                    Actualmente no tienes
                                    entrevistas asignadas.
                                </p>

                            </div>

                        )}


                    {/* =====================
                        Entrevistas
                    ===================== */}

                    {!cargando &&
                        entrevistas.length > 0 && (

                            <div className="interviews-grid">

                                {entrevistas.map(
                                    (entrevista) => {

                                        const finalizada =
                                            entrevista.estado ===
                                            "Finalizada";

                                        return (

                                            <article
                                                className="interview-card"
                                                key={
                                                    entrevista.id
                                                }
                                            >

                                                <div className="interview-card-top">

                                                    <div className="interview-icon">
                                                        💼
                                                    </div>

                                                    <span
                                                        className={
                                                            finalizada
                                                                ? "status-badge status-finished"
                                                                : "status-badge status-pending"
                                                        }
                                                    >
                                                        {finalizada
                                                            ? "Finalizada"
                                                            : "Pendiente"}
                                                    </span>

                                                </div>


                                                <div className="interview-card-content">

                                                    <p className="card-label">
                                                        ENTREVISTA
                                                    </p>

                                                    <h3>
                                                        {entrevista.tema}
                                                    </h3>

                                                    <p>
                                                        Candidato:{" "}
                                                        {entrevista.candidato}
                                                    </p>

                                                </div>


                                                <div className="score-box">

                                                    <span>
                                                        Puntaje
                                                    </span>

                                                    <strong>
                                                        {entrevista.puntaje ??
                                                            "—"}
                                                    </strong>

                                                    <small>
                                                        / 10
                                                    </small>

                                                </div>


                                                <div className="interview-card-footer">

                                                    {finalizada ? (

                                                        <button
                                                            className="primary-action"
                                                            onClick={() =>
                                                                verResultado(
                                                                    entrevista.id
                                                                )
                                                            }
                                                        >
                                                            Ver resultado
                                                        </button>

                                                    ) : (

                                                        <button
                                                            className="primary-action"
                                                            onClick={() =>
                                                                iniciarEntrevista(
                                                                    entrevista.id
                                                                )
                                                            }
                                                        >
                                                            Iniciar entrevista
                                                        </button>

                                                    )}

                                                </div>

                                            </article>

                                        );

                                    }
                                )}

                            </div>

                        )}

                </section>

            </main>

        </div>

    );

};


export default Home;
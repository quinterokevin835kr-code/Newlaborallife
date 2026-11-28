import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext.jsx";

import {
    obtenerEntrevistas,
    registrarEntrevista
} from "../services/entrevistasService.js";


// =====================================
// Panel de administrador
// =====================================
const Admin = () => {

    const navigate = useNavigate();

    const {
        usuario,
        logout
    } = useAuth();


    // =================================
    // Estados
    // =================================

    const [entrevistas, setEntrevistas] =
        useState([]);

    const [cargando, setCargando] =
        useState(true);

    const [mostrarFormulario, setMostrarFormulario] =
        useState(false);

    const [candidato, setCandidato] =
        useState("");

    const [correo, setCorreo] =
        useState("");

    const [tema, setTema] =
        useState("");

    const [guardando, setGuardando] =
        useState(false);


    // =================================
    // Cargar entrevistas
    // =================================

    const cargarEntrevistas = async () => {

        try {

            setCargando(true);

            const resultado =
                await obtenerEntrevistas();

            setEntrevistas(
                resultado.datos
            );

        } catch (error) {

            console.error(
                "Error al cargar entrevistas:",
                error
            );

            alert(
                error.response?.data?.mensaje ||
                "No fue posible cargar las entrevistas."
            );

        } finally {

            setCargando(false);

        }
    };


    // =================================
    // Cargar al entrar
    // =================================

    useEffect(() => {

        cargarEntrevistas();

    }, []);


    // =================================
    // Cerrar sesión
    // =================================

    const manejarLogout = () => {

        logout();

        navigate("/login");

    };


    // =================================
    // Crear entrevista
    // =================================

    const manejarCrearEntrevista = async (evento) => {

        evento.preventDefault();

        try {

            setGuardando(true);


            await registrarEntrevista({
                candidato,
                correo,
                tema
            });


            alert(
                "Entrevista creada correctamente."
            );


            setCandidato("");
            setCorreo("");
            setTema("");

            setMostrarFormulario(false);


            await cargarEntrevistas();


        } catch (error) {

            console.error(
                "Error al crear entrevista:",
                error
            );

            alert(
                error.response?.data?.mensaje ||
                "No fue posible crear la entrevista."
            );

        } finally {

            setGuardando(false);

        }
    };


    // =================================
    // Pantalla
    // =================================

    return (

        <div className="admin-page">

            {/* =================================
                Encabezado
            ================================= */}

            <div className="admin-header">

                <div>

                    <span className="admin-label">
                        PANEL ADMINISTRATIVO
                    </span>

                    <h1>
                        Bienvenido, {usuario?.nombre}
                    </h1>

                    <p>
                        Gestiona las entrevistas y prepara
                        los procesos de selección.
                    </p>

                </div>


                <div className="admin-header-actions">

                    <div className="admin-stat">

                        <span>
                            Entrevistas
                        </span>

                        <strong>
                            {entrevistas.length}
                        </strong>

                    </div>


                    <button
                        className="admin-logout-button"
                        onClick={manejarLogout}
                    >
                        Cerrar sesión
                    </button>

                </div>

            </div>


            {/* =================================
                Gestión
            ================================= */}

            <div className="admin-section">

                <div className="admin-section-header">

                    <div>

                        <span className="admin-label">
                            GESTIÓN
                        </span>

                        <h2>
                            Entrevistas
                        </h2>

                    </div>


                    <button
                        className="admin-primary-button"
                        onClick={() =>
                            setMostrarFormulario(
                                !mostrarFormulario
                            )
                        }
                    >

                        {mostrarFormulario
                            ? "Cancelar"
                            : "+ Nueva entrevista"
                        }

                    </button>

                </div>


                {/* =================================
                    Formulario
                ================================= */}

                {mostrarFormulario && (

                    <form
                        className="admin-form"
                        onSubmit={
                            manejarCrearEntrevista
                        }
                    >

                        <h3>
                            Crear nueva entrevista
                        </h3>


                        <div className="admin-form-grid">

                            <div>

                                <label>
                                    Nombre del candidato
                                </label>

                                <input
                                    type="text"
                                    value={candidato}
                                    onChange={(evento) =>
                                        setCandidato(
                                            evento.target.value
                                        )
                                    }
                                    placeholder="Ej: Laura Prueba"
                                    required
                                />

                            </div>


                            <div>

                                <label>
                                    Correo electrónico
                                </label>

                                <input
                                    type="email"
                                    value={correo}
                                    onChange={(evento) =>
                                        setCorreo(
                                            evento.target.value
                                        )
                                    }
                                    placeholder="correo@gmail.com"
                                    required
                                />

                            </div>


                            <div>

                                <label>
                                    Tema de la entrevista
                                </label>

                                <input
                                    type="text"
                                    value={tema}
                                    onChange={(evento) =>
                                        setTema(
                                            evento.target.value
                                        )
                                    }
                                    placeholder="Ej: JavaScript"
                                    required
                                />

                            </div>

                        </div>


                        <button
                            type="submit"
                            className="admin-primary-button"
                            disabled={guardando}
                        >

                            {guardando
                                ? "Creando..."
                                : "Crear entrevista"
                            }

                        </button>

                    </form>

                )}


                {/* =================================
                    Cargando
                ================================= */}

                {cargando && (

                    <div className="admin-empty">

                        <p>
                            Cargando entrevistas...
                        </p>

                    </div>

                )}


                {/* =================================
                    Sin entrevistas
                ================================= */}

                {!cargando &&
                    entrevistas.length === 0 && (

                    <div className="admin-empty">

                        <h3>
                            No hay entrevistas
                        </h3>

                        <p>
                            Crea la primera entrevista
                            para comenzar.
                        </p>

                    </div>

                )}


                {/* =================================
                    Lista
                ================================= */}

                {!cargando &&
                    entrevistas.length > 0 && (

                    <div className="admin-list">

                        {entrevistas.map(
                            (entrevista) => (

                            <div
                                className="admin-interview-card"
                                key={entrevista.id}
                            >

                                <div>

                                    <span className="admin-interview-label">
                                        ENTREVISTA
                                    </span>

                                    <h3>
                                        {entrevista.tema}
                                    </h3>

                                    <p>
                                        Candidato:{" "}
                                        {entrevista.candidato}
                                    </p>

                                    <p>
                                        Correo:{" "}
                                        {entrevista.correo}
                                    </p>

                                </div>


                                <div className="admin-interview-status">

                                    <span>
                                        {entrevista.estado}
                                    </span>

                                    <strong>
                                        {entrevista.puntaje ??
                                            "Pendiente"}
                                    </strong>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>

    );
};


export default Admin;
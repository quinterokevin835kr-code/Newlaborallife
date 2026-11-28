import api from "./api.js";


// =====================================
// Iniciar sesión
// =====================================
export const iniciarSesion = async (datos) => {

    const respuesta = await api.post(
        "/auth/login",
        datos
    );

    return respuesta.data;
};
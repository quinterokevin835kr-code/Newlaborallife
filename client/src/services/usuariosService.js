import api from "./api.js";


// =====================================
// Registrar usuario
// =====================================
export const registrarUsuario = async (datosUsuario) => {

    const respuesta = await api.post(
        "/usuarios",
        datosUsuario
    );

    return respuesta.data;
};
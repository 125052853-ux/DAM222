const KEY = "usuarios";

// Obtener usuarios
export const obtenerUsuarios = async () => {
  const datos = localStorage.getItem(KEY);
  return datos ? JSON.parse(datos) : [];
};

// Guardar usuarios
export const guardarUsuarios = async (usuarios) => {
  localStorage.setItem(KEY, JSON.stringify(usuarios));
};

// Eliminar todos los usuarios
export const limpiarUsuarios = async () => {
  localStorage.removeItem(KEY);
};
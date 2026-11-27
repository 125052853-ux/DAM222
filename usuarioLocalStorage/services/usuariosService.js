import {
  obtenerUsuarios,
  guardarUsuarios
} from "../storage/localStorage";

// Consultar todos los usuarios
export const listarUsuarios = async () => {
  return await obtenerUsuarios();
};

// Agregar usuario
export const agregarUsuario = async (usuario) => {
  const usuarios = await obtenerUsuarios();
  usuarios.push(usuario);
  await guardarUsuarios(usuarios);
  return usuarios;
};

// Actualizar usuario
export const actualizarUsuario = async (usuarioActualizado) => {
  const usuarios = await obtenerUsuarios();

  const nuevosUsuarios = usuarios.map((usuario) =>
    usuario.id === usuarioActualizado.id
      ? usuarioActualizado
      : usuario
  );

  await guardarUsuarios(nuevosUsuarios);
  return nuevosUsuarios;
};

// Eliminar usuario
export const eliminarUsuario = async (id) => {
  const usuarios = await obtenerUsuarios();

  const nuevosUsuarios = usuarios.filter(
    (usuario) => usuario.id !== id
  );

  await guardarUsuarios(nuevosUsuarios);
  return nuevosUsuarios;
};
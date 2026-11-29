export async function agregarUsuario(db, nombre, edad) {
  const resultado = await db.runAsync(
    'INSERT INTO usuarios (nombre, edad) VALUES (?, ?)',
    nombre,
    Number(edad)
  );

  return resultado.lastInsertRowId;
}

// Consultar todos los usuarios
export async function consultarUsuarios(db) {
  return await db.getAllAsync(
    'SELECT * FROM usuarios ORDER BY id DESC'
  );
}

// Consultar un usuario por su ID
export async function obtenerUsuario(db, id) {
  return await db.getFirstAsync(
    'SELECT * FROM usuarios WHERE id = ?',
    Number(id)
  );
}

// Actualizar un usuario
export async function actualizarUsuario(db, id, nombre, edad) {
  return await db.runAsync(
    'UPDATE usuarios SET nombre = ?, edad = ? WHERE id = ?',
    nombre,
    Number(edad),
    Number(id)
  );
}

// Eliminar un usuario
export async function eliminarUsuario(db, id) {
  return await db.runAsync(
    'DELETE FROM usuarios WHERE id = ?',
    Number(id)
  );
}
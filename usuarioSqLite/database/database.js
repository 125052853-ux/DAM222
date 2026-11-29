
import { SQLiteProvider } from 'expo-sqlite';

export async function inicializarBD(db) {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      edad INTEGER NOT NULL
    );
  `);

  console.log('Base de datos SQLite inicializada');
}

export { SQLiteProvider };

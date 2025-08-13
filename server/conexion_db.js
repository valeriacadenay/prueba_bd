import mysql from "mysql2/promise"

//Conection with the database using mysql and the constant pool
export const pool = mysql.createPool({
    host: "localhost",
    database: "pd_valeria_cadena_clan_caiman",
    port: 3306,
    user: "root",
    password: "admin123",
    connectionLimit: 10,        // Máximo número de conexiones activas al mismo tiempo
    waitForConnections: true,   // Si se alcanza el límite, las nuevas peticiones esperan su turno
    queueLimit: 0               // Número máximo de peticiones en espera (0 = sin límite)
})

//This function is to prove if the database is conected sucessfull
async function probarConexionConLaBaseDeDatos() {
    try {
        const connection = await pool.getConnection();
        console.log('✅ Conexión a la base de datos exitosa');
        connection.release();
    } catch (error) {
        console.error('❌ Error al conectar con la base de datos:', error.message);
    }
}

probarConexionConLaBaseDeDatos();
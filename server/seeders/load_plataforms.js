import fs from 'fs';
import path from 'path';
import csv from 'csv-parser';
import { pool } from '../conexion_db.js'

// CREATE A FUNCTION TO PLATAFORMS THE INVOICES TO DATABASE

export async function uploadPlatformsDatabase() {
    const rutaArchivo = path.resolve('server/data/01_plataforms.csv');
    const plataforms = [];
    //IN THIS ARROW FUNCTION ALLOW TO ENTER INTO THE ROUTE OF THE ARCHIVE AND TRADUCE TO INPUT IN THE DATABASE
    return new Promise((resolve, reject) => {
        fs.createReadStream(rutaArchivo)
            .pipe(csv())
            .on("data", (row) => {
                plataforms.push({
                    id_plataform: row.id_plataform,
                    name_plataform: row.name_plataform.trim()
                });
            })
            //WHEN ALL THE ELEMENTS ARE IN THE ARRAY, USE A FOR EACH THAT ARE GOING TO INSERT ALL THE ARRAY INTO THE TABLE

            .on('end', async () => {
                try {
                    for (const plataform of plataforms) {
                        const sql = `
                            INSERT INTO plataforms (name_plataform) 
                            VALUES (?)
                        `;
                        await pool.query(sql, [
                            plataform.name_plataform
                        ]);
                    }
                    //IF ALL THE DATA GET INTO THE TABLE WE SEND TO THE USER A MESSAGE 
                    console.log(`✅ ${plataforms.length} plafatorms were inserted.`);
                    resolve();
                } catch (error) {
                    console.error('❌ Error to insert plataforms:', error.message);
                    reject(error);
                }
            })
            .on('error', (err) => {
                console.error('❌ Error al leer el archivo CSV de plataforms:', err.message);
                reject(err);
            });
    });
}
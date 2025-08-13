import fs from 'fs';
import path from 'path';
import csv from 'csv-parser'; //THIS LIBRARY IS FOR TRADUCE ALL THE OBJECTS THAT ARE IN CSV INTO JSON 
import { pool } from '../conexion_db.js'

// CREATE A FUNCTION TO UPLOAD THE COSTUMERS TO DATABASE
export async function uploadCostumersDatabase() {
    const rutaArchivo = path.resolve('server/data/03_costumers.csv'); 
    const costumers = [];

    //IN THIS ARROW FUNCTION ALLOW TO ENTER INTO THE ROUTE OF THE ARCHIVE AND TRADUCE TO INPUT IN THE DATABASE
    return new Promise((resolve, reject) => {
        fs.createReadStream(rutaArchivo)
            .pipe(csv())
            .on("data", (row) => {
                costumers.push({
                    full_name: row.full_name.trim(),
                    identification: row.identification,
                    address: row.address,
                    phone: row.phone,
                    email:row.email
                });
            })
            //WHEN ALL THE ELEMENTS ARE IN THE ARRAY, USE A FOR EACH THAT ARE GOING TO INSERT ALL THE ARRAY INTO THE TABLE
            .on('end', async () => {
                try {
                    for (const costumer of costumers) {
                        const sql = `
                            INSERT INTO costumers (full_name,identification,address, phone, email) 
                            VALUES (?,?,?,?,?)
                        `;
                        await pool.query(sql, [
                            costumer.full_name,
                            costumer.identification,
                            costumer.address,
                            costumer.phone,
                            costumer.email
                        ]);
                    }
                    //IF ALL THE DATA GET INTO THE TABLE WE SEND TO THE USER A MESSAGE 

                    console.log(`✅ ${costumers.length} costumers were inserted.`);
                    resolve();
                } catch (error) {
                    console.error('❌ Error to insert costumers:', error.message);
                    reject(error);
                }
            })
            .on('error', (err) => {
                console.error('❌ Error al leer el archivo CSV de costumers:', err.message);
                reject(err);
            });
    });
}
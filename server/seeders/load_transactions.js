import fs from 'fs';
import path from 'path';
import csv from 'csv-parser';
import { pool } from '../conexion_db.js'

// CREATE A FUNCTION TO UPLOAD THE TRANSACTIONS TO DATABASE

export async function uploadTransactionsDatabase() {
    const rutaArchivo = path.resolve('server/data/02_transactions.csv');
    const transactions = [];

    //IN THIS ARROW FUNCTION ALLOW TO ENTER INTO THE ROUTE OF THE ARCHIVE AND TRADUCE TO INPUT IN THE DATABASE
    return new Promise((resolve, reject) => {
        fs.createReadStream(rutaArchivo)
            .pipe(csv())
            .on("data", (row) => {
                transactions.push({
                    id_transaction: row.id_transaction,
                    date_time : row.date_time,
                    transaction_amount : row.transaction_amount,
                    invoice_status: row.invoice_status,
                    transaction_type : row.transaction_type
                });
            })
            //WHEN ALL THE ELEMENTS ARE IN THE ARRAY, USE A FOR EACH THAT ARE GOING TO INSERT ALL THE ARRAY INTO THE TABLE

            .on('end', async () => {
                try {
                    for (const transaction of transactions) {
                        const sql = `
                            INSERT INTO transactions (id_transaction, date_time, transaction_amount, invoice_status, transaction_type) 
                            VALUES (?, ?, ?, ?, ?)
                        `;
                        await pool.query(sql, [
                            transaction.id_transaction,
                            transaction.date_time,
                            transaction.transaction_amount,
                            transaction.invoice_status,
                            transaction.transaction_type
                        ]);
                    }
                    //IF ALL THE DATA GET INTO THE TABLE WE SEND TO THE USER A MESSAGE 


                    console.log(`✅ ${transactions.length} transactions were inserted.`);
                    resolve();
                } catch (error) {
                    console.error('❌ Error to insert transactions:', error.message);
                    reject(error);
                }
            })
            .on('error', (err) => {
                console.error('❌ Error al leer el archivo CSV de transactions:', err.message);
                reject(err);
            });
    });
}
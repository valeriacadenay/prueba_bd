import fs from 'fs';
import path from 'path';
import csv from 'csv-parser';
import { pool } from '../conexion_db.js'

// CREATE A FUNCTION TO UPLOAD THE INVOICES TO DATABASE
export async function uploadInvoicesDatabase() {
    const rutaArchivo = path.resolve('server/data/04_invoices.csv');
    const invoices = [];

    //IN THIS ARROW FUNCTION ALLOW TO ENTER INTO THE ROUTE OF THE ARCHIVE AND TRADUCE TO INPUT IN THE DATABASE
    return new Promise((resolve, reject) => {
        fs.createReadStream(rutaArchivo)
            .pipe(csv())
            .on("data", (row) => {
                invoices.push({
                    invoice_number: row.invoice_number,
                    id_transaction : row.id_transaction,
                    id_costumer : row.id_costumer,
                    billing_period: row.billing_period + '-01',
                    id_plataform : row.id_plataform,
                    invoice_amount : row.invoice_amount,
                    amount_paid: row.amount_paid
                });
            })
            //WHEN ALL THE ELEMENTS ARE IN THE ARRAY, USE A FOR EACH THAT ARE GOING TO INSERT ALL THE ARRAY INTO THE TABLE

            .on('end', async () => {
                try {
                    for (const invoice of invoices) {
                        const sql = `
                            INSERT INTO invoices (invoice_number,id_transaction, id_costumer, billing_period, id_plataform,invoice_amount,amount_paid) 
                            VALUES (?, ?, ?, ?, ?, ?, ?)
                        `;
                        await pool.query(sql, [
                            invoice.invoice_number,
                            invoice.id_transaction,
                            invoice.id_costumer,
                            invoice.billing_period,
                            invoice.id_plataform,
                            invoice.invoice_amount,
                            invoice.amount_paid
                        ]);
                    }
                    //IF ALL THE DATA GET INTO THE TABLE WE SEND TO THE USER A MESSAGE 

                    console.log(`✅ ${invoices.length} invoices were inserted.`);
                    resolve();
                } catch (error) {
                    console.error('❌ Error to insert invoices:', error.message);
                    reject(error);
                }
            })
            .on('error', (err) => {
                console.error('❌ Error al leer el archivo CSV de invoices:', err.message);
                reject(err);
            });
    });
}
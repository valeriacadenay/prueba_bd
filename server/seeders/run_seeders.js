
import { uploadCostumersDatabase } from "./load_costumers.js";
import { uploadInvoicesDatabase } from "./load_invoices.js";
import { uploadPlatformsDatabase } from "./load_plataforms.js";
import { uploadTransactionsDatabase } from "./load_transactions.js";

//INITIALIZE ALL THE ROUTES TO CHARGE ALL THE DATA INTO THE DATABASE
(async () => {
    try {
        console.log(' Iniciando seeders...');
        //await uploadPlatformsDatabase();
        //await uploadTransactionsDatabase();
        //await uploadCostumersDatabase();
        await uploadInvoicesDatabase();

        console.log(' Todos los seeders ejecutados correctamente.');
    } catch (error) {
        console.error('Error ejecutando los seeders:', error.message);
    } finally {
        process.exit();
    }
})()
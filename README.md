# Fintech Payment Management System

## Description
This project is a database solution for managing financial transactions from Fintech platforms such as Nequi and Daviplata.
It allows the organization, storage, and retrieval of payment information related to clients, invoices, and platforms.

The database has been designed and normalized (1NF, 2NF, 3NF) to ensure data consistency and integrity.
The project includes advanced SQL queries to meet the client's reporting requirements.

## Database Structure
The relational model contains four main entities:
- **Clients**: Stores customer data.
- **Invoices**: Stores invoice details and payment status.
- **Platforms**: Stores the payment platform names.
- **Transactions**: Stores transaction details linked to invoices and platforms.

## SQL Script
The database creation script (`script_db.sql`) contains:
- Database creation
- Tables creation with primary keys, foreign keys, and constraints
- English naming convention
- ENUM for invoice status ('Pendiente', 'Fallida', 'Completada')

## Advanced Queries
1. **Total paid per client**
```sql
SELECT
            c.id_costumer,
            c.full_name,
            SUM(i.amount_paid) AS total_pagado
            FROM invoices i
            JOIN costumers c ON i.id_costumer = c.id_costumer
            GROUP BY c.id_costumer, c.full_name
            ORDER BY total_pagado DESC;
```

2. **Pending invoices with client and transaction info**
```sql
SELECT
        i.invoice_number,
        c.full_name AS cliente,
        c.identification,
        c.phone,
        c.email,
        t.id_transaction,
        t.date_time,
        t.transaction_amount,
        t.invoice_status
        FROM invoices i
        JOIN costumers c ON i.id_costumer = c.id_costumer
        JOIN transactions t ON i.id_transaction = t.id_transaction
        WHERE t.invoice_status = 'Pendiente'
        ORDER BY t.date_time DESC;
```

3. **Transactions by platform**
```sql
SELECT
        p.name_plataform,
        t.id_transaction,
        t.date_time,
        t.transaction_amount,
        t.invoice_status,
        t.transaction_type
        FROM transactions t
        JOIN invoices i ON t.id_transaction = i.id_transaction
        JOIN plataforms p ON i.id_plataform = p.id_plataform
        ORDER BY p.name_plataform, t.date_time DESC;
```


## 📁 Project Structure

```bash
│
├── index.html
├── docs/
│   └── financial information.postman
│   └── modelo_relaciona.drawio
│   └── script_db.sql
├── src/
│   ├── compents/
│   │   └── nav.js
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   └── api.js
│   │   └── index.js
│   ├── view/
│   │   └── costumers.js
│   ├── router.js
├── server/
│   ├── data/
│   │   └── 01_plataforms.csv
│   │   └── 02_transactions.csv
│   │   └── 03_costumers.csv
│   │   └── 04_invoices.csv
│   ├── seeders/
│   │   └── load_costumers.js
│   │   └── load_invoices.js
│   │   └── load_plataforms.js
│   │   └── load_transactions.js
│   │   └── run_seeders.js
│   ├── conexion_db.js
│   ├── index.js
│  
├── package-lock.json
├── package.json
└── README.md 
```

## ⚙️ How to Run

1. Clone this repository:https://github.com/valeriacadenay/prueba_bd.git
   ```bash
   git clone https://github.com/valeriacadenay/prueba_bd.git
   ```
2. Create the database in MySQL: with the info of script_db.sql

2. Install dependencies and start the local API server:
   ```bash
   npm i -- to install all the librarys

   node seeders/run_seeders to charge all the info into the database

   node server/index.js, here is for run all the back

   npm run dev, here to run all the fronted

   If you want that the project work, the two console have to be woorking, but if you only want to see the endpoints with the node is enough!
   ```
3. Open the local host `http://localhost:3000` in your browser for the database to watch the endpoints.

5. Open the local host `http://localhost:5174/` in your browser to see the database of the Costumer Render.

4. Enter the endpoint /costumers, /invoices, /plataforms, /transactions to see all the data

## ✨ Future Improvements
- The crud for all the endpoints.
- A front well designed.

## 👩‍💻 Author
- Valeria Cadena Yance 
- Clan: Caiman
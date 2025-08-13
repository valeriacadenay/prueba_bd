CREATE DATABASE pd_valeria_cadena_clan_caiman;
use pd_valeria_cadena_clan_caiman;

CREATE TABLE plataforms(
	id_plataform int auto_increment primary key,
    name_plataform varchar(50) not null UNIQUE,
    created_at timestamp default current_timestamp,
    updated_at timestamp default current_timestamp
);

CREATE TABLE transactions(
	id_transaction varchar(50) primary key,
    date_time datetime NOT NULL,
    transaction_amount decimal(12,2),
    invoice_status ENUM ('Pendiente', 'Fallida', 'Completada') NOT NULL,
    transaction_type varchar(100) NOT NULL,
    created_at timestamp default current_timestamp,
    updated_at timestamp default current_timestamp
);

CREATE TABLE costumers(
	id_costumer int auto_increment primary key,
    full_name varchar(100) NOT NULL,
    identification varchar (100) NOT NULL UNIQUE,
    address varchar(100) NOT NULL,
    phone varchar(50) NOT NULL UNIQUE,
    email varchar(100) UNIQUE,
    created_at timestamp default current_timestamp,
    updated_at timestamp default current_timestamp
);

CREATE TABLE invoices(
	invoice_number varchar(50) PRIMARY KEY,
    id_transaction varchar(50),
    id_costumer int,
    billing_period date NOT NULL,
    id_plataform int NOT NULL,
    invoice_amount decimal (12,2) NOT NULL,
    amount_paid decimal(12,2) NOT NULL,
    created_at timestamp default current_timestamp,
    updated_at timestamp default current_timestamp,
    FOREIGN KEY (id_plataform) REFERENCES plataforms(id_plataform),
    foreign key (id_transaction) references transactions(id_transaction),
    foreign key (id_costumer) references costumers(id_costumer)
);

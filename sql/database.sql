-- Base de données utilisée par le TP8 (créée au TP7, exos 4 et 6)
-- Usage : mysql -u root -p < sql/database.sql
CREATE DATABASE IF NOT EXISTS db_persons;
USE db_persons;

CREATE TABLE IF NOT EXISTS person (id INT PRIMARY KEY,
                                   nom VARCHAR(20),
                                   prenom VARCHAR(20),
                                   points FLOAT);

-- Données de départ (celles des captures du TP)
INSERT IGNORE INTO person VALUES (1, "JOHN", "DOE", 18);
INSERT IGNORE INTO person VALUES (2, "BOB", "CARLTON", 9);
INSERT IGNORE INTO person VALUES (3, "RAYANE", "SMITH", 13);

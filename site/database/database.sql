-- ============================================================
-- Phos.dev - Base de données du formulaire de contact
-- Auteure : Phoebe Sara
-- ============================================================
--
-- À quoi sert ce fichier :
--   Il crée la base "portfolio" et la table "messages", qui
--   enregistre les messages envoyés depuis la page Contact.
--
-- Comment l'importer :
--   1. Ouvrir phpMyAdmin.
--   2. Cliquer sur l'onglet "Importer".
--   3. Choisir ce fichier, puis cliquer sur "Importer".
--
-- Ce fichier ne contient AUCUNE donnée : seulement la structure.
-- Aucun mot de passe n'y est enregistré.
--
-- Sur un hébergeur : retirer d'abord les lignes CREATE DATABASE
-- et USE, puis importer dans la base fournie par l'hébergeur.
-- ============================================================

CREATE DATABASE IF NOT EXISTS `portfolio` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `portfolio`;

CREATE TABLE IF NOT EXISTS `messages` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nom` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `objet` enum('proposition','collaboration','autre') NOT NULL,
  `message` text NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Utilisateur à créer à la main (remplacer le mot de passe) :
-- CREATE USER 'portfolio_user'@'localhost' IDENTIFIED BY 'CHANGE_MOI';
-- GRANT INSERT ON portfolio.messages TO 'portfolio_user'@'localhost';